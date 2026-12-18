import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  QueryConstraint,
  collection,
  collectionData,
  doc,
  docData,
  getDoc,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { ContentStatus, Course } from '../../core/models';
import { CourseQueryOptions, CourseRepository } from '../../core/repositories';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseCourseRepository extends CourseRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'courses');

  listCourses(options: CourseQueryOptions = {}): Observable<Course[]> {
    const constraints: QueryConstraint[] = [];
    if (options.status) {
      constraints.push(where('status', '==', options.status));
    }
    if (options.categoryId) {
      constraints.push(where('categoryId', '==', options.categoryId));
    }
    if (options.featured !== undefined) {
      constraints.push(where('featured', '==', options.featured));
    }
    constraints.push(orderBy('displayOrder', 'asc'));
    if (options.limit) {
      constraints.push(limit(options.limit));
    }

    return collectionData(query(this.collectionRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items.map((item) => this.normalize(item as Record<string, unknown>))),
    );
  }

  getBySlug(slug: string): Observable<Course | null> {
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

  getById(id: string): Observable<Course | null> {
    return docData(doc(this.firestore, `courses/${id}`), { idField: 'id' }).pipe(
      map((item) => (item ? this.normalize(item as Record<string, unknown>) : null)),
    );
  }

  async save(course: Omit<Course, 'createdAt' | 'updatedAt'>): Promise<Course> {
    const ref = doc(this.firestore, `courses/${course.id}`);
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? toIsoTimestamp(existing.data()?.['createdAt'])
      : undefined;

    const record = buildTimestampedRecord(course, createdAt);
    await setDoc(ref, stripUndefined(record), { merge: true });
    return record;
  }

  async updateStatus(id: string, status: ContentStatus): Promise<void> {
    const ref = doc(this.firestore, `courses/${id}`);
    const now = new Date().toISOString();
    await updateDoc(ref, {
      status,
      updatedAt: now,
      ...(status === 'published' ? { publishedAt: now } : {}),
    });
  }

  private normalize(raw: Record<string, unknown>): Course {
    return {
      ...(raw as unknown as Course),
      createdAt: toIsoTimestamp(raw['createdAt']),
      updatedAt: toIsoTimestamp(raw['updatedAt']),
      ...(raw['publishedAt'] ? { publishedAt: toIsoTimestamp(raw['publishedAt']) } : {}),
    };
  }
}
