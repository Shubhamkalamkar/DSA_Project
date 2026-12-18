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
  orderBy,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { ContentStatus, CourseModule } from '../../core/models';
import { ModuleRepository } from '../../core/repositories';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseModuleRepository extends ModuleRepository {
  private readonly firestore = inject(Firestore);

  listByCourse(courseId: string, status?: ContentStatus): Observable<CourseModule[]> {
    const ref = collection(this.firestore, `courses/${courseId}/modules`);
    const constraints: QueryConstraint[] = [];
    if (status) {
      constraints.push(where('status', '==', status));
    }
    constraints.push(orderBy('displayOrder', 'asc'));

    return collectionData(query(ref, ...constraints), { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => this.normalize(courseId, item as Record<string, unknown>)),
      ),
    );
  }

  getById(courseId: string, moduleId: string): Observable<CourseModule | null> {
    return docData(doc(this.firestore, `courses/${courseId}/modules/${moduleId}`), {
      idField: 'id',
    }).pipe(
      map((item) => (item ? this.normalize(courseId, item as Record<string, unknown>) : null)),
    );
  }

  async save(module: Omit<CourseModule, 'createdAt' | 'updatedAt'>): Promise<CourseModule> {
    const ref = doc(this.firestore, `courses/${module.courseId}/modules/${module.id}`);
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? toIsoTimestamp(existing.data()?.['createdAt'])
      : undefined;

    const record = buildTimestampedRecord(module, createdAt);
    await setDoc(ref, stripUndefined(record), { merge: true });
    return record;
  }

  async delete(courseId: string, moduleId: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `courses/${courseId}/modules/${moduleId}`));
  }

  private normalize(courseId: string, raw: Record<string, unknown>): CourseModule {
    return {
      ...(raw as unknown as CourseModule),
      courseId,
      createdAt: toIsoTimestamp(raw['createdAt']),
      updatedAt: toIsoTimestamp(raw['updatedAt']),
    };
  }
}
