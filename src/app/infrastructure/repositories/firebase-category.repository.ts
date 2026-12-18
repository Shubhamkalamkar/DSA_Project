import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  QueryConstraint,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  getDoc,
  limit,
  orderBy,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { Category, ContentStatus } from '../../core/models';
import { CategoryRepository } from '../../core/repositories';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseCategoryRepository extends CategoryRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'categories');

  listCategories(status?: ContentStatus): Observable<Category[]> {
    const constraints: QueryConstraint[] = [];
    if (status) {
      constraints.push(where('status', '==', status));
    }
    constraints.push(orderBy('displayOrder', 'asc'));

    return collectionData(query(this.collectionRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items.map((item) => this.normalize(item as Record<string, unknown>))),
    );
  }

  getBySlug(slug: string): Observable<Category | null> {
    const q = query(
      this.collectionRef,
      where('slug', '==', slug),
      where('status', '==', 'published'),
      limit(1),
    );
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) => (items[0] ? this.normalize(items[0] as Record<string, unknown>) : null)),
    );
  }

  getById(id: string): Observable<Category | null> {
    return docData(doc(this.firestore, `categories/${id}`), { idField: 'id' }).pipe(
      map((item) => (item ? this.normalize(item as Record<string, unknown>) : null)),
    );
  }

  async save(category: Omit<Category, 'createdAt' | 'updatedAt'>): Promise<Category> {
    const ref = doc(this.firestore, `categories/${category.id}`);
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? toIsoTimestamp(existing.data()?.['createdAt'])
      : undefined;

    const record = buildTimestampedRecord(category, createdAt);
    await setDoc(ref, stripUndefined(record), { merge: true });
    return record;
  }

  async delete(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `categories/${id}`));
  }

  private normalize(raw: Record<string, unknown>): Category {
    return {
      ...(raw as unknown as Category),
      createdAt: toIsoTimestamp(raw['createdAt']),
      updatedAt: toIsoTimestamp(raw['updatedAt']),
    };
  }
}
