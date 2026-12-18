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
import { ContentStatus, Lesson } from '../../core/models';
import { LessonRepository } from '../../core/repositories';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseLessonRepository extends LessonRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'lessons');

  listByTopic(topicId: string, status?: ContentStatus): Observable<Lesson[]> {
    const constraints: QueryConstraint[] = [where('topicId', '==', topicId)];
    if (status) {
      constraints.push(where('status', '==', status));
    }
    constraints.push(orderBy('displayOrder', 'asc'));

    return collectionData(query(this.collectionRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items.map((item) => this.normalize(item as Record<string, unknown>))),
    );
  }

  getById(lessonId: string): Observable<Lesson | null> {
    return docData(doc(this.firestore, `lessons/${lessonId}`), { idField: 'id' }).pipe(
      map((item) => (item ? this.normalize(item as Record<string, unknown>) : null)),
    );
  }

  async save(lesson: Omit<Lesson, 'createdAt' | 'updatedAt'>): Promise<Lesson> {
    const ref = doc(this.firestore, `lessons/${lesson.id}`);
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? toIsoTimestamp(existing.data()?.['createdAt'])
      : undefined;

    const record = buildTimestampedRecord(lesson, createdAt);
    await setDoc(ref, stripUndefined(record), { merge: true });
    return record;
  }

  async delete(lessonId: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `lessons/${lessonId}`));
  }

  private normalize(raw: Record<string, unknown>): Lesson {
    return {
      ...(raw as unknown as Lesson),
      contentBlocks: Array.isArray(raw['contentBlocks']) ? raw['contentBlocks'] : [],
      createdAt: toIsoTimestamp(raw['createdAt']),
      updatedAt: toIsoTimestamp(raw['updatedAt']),
    };
  }
}
