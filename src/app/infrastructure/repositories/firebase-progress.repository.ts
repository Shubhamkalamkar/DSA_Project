import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  getDoc,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { UserEnrollment, UserProgress } from '../../core/models';
import { ProgressRepository } from '../../core/repositories';
import { stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseProgressRepository extends ProgressRepository {
  private readonly firestore = inject(Firestore);
  private readonly enrollmentsRef = collection(this.firestore, 'userEnrollments');
  private readonly progressRef = collection(this.firestore, 'userProgress');

  listEnrollments(userId: string): Observable<UserEnrollment[]> {
    const q = query(this.enrollmentsRef, where('userId', '==', userId));
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => ({
          ...(item as unknown as UserEnrollment),
          enrolledAt: toIsoTimestamp((item as Record<string, unknown>)['enrolledAt']),
        })),
      ),
    );
  }

  async enroll(userId: string, courseId: string): Promise<UserEnrollment> {
    const id = `${userId}_${courseId}`;
    const ref = doc(this.firestore, `userEnrollments/${id}`);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      const data = existing.data() as Record<string, unknown>;
      return {
        ...(data as unknown as UserEnrollment),
        id,
        enrolledAt: toIsoTimestamp(data['enrolledAt']),
      };
    }

    const record: UserEnrollment = {
      id,
      userId,
      courseId,
      enrolledAt: new Date().toISOString(),
      status: 'active',
    };
    await setDoc(ref, stripUndefined(record as unknown as Record<string, unknown>));
    return record;
  }

  listCourseProgress(userId: string, courseId: string): Observable<UserProgress[]> {
    const q = query(
      this.progressRef,
      where('userId', '==', userId),
      where('courseId', '==', courseId),
    );
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => {
          const raw = item as Record<string, unknown>;
          return {
            ...(item as unknown as UserProgress),
            lastAccessedAt: toIsoTimestamp(raw['lastAccessedAt']),
            ...(raw['completedAt'] ? { completedAt: toIsoTimestamp(raw['completedAt']) } : {}),
          };
        }),
      ),
    );
  }

  async markLessonProgress(progress: UserProgress): Promise<UserProgress> {
    const id = progress.id || `${progress.userId}_${progress.lessonId}`;
    const ref = doc(this.firestore, `userProgress/${id}`);
    const now = new Date().toISOString();

    const record: UserProgress = {
      ...progress,
      id,
      lastAccessedAt: now,
      ...(progress.completionStatus === 'completed'
        ? { completedAt: progress.completedAt ?? now }
        : {}),
    };

    await setDoc(ref, stripUndefined(record as unknown as Record<string, unknown>), {
      merge: true,
    });
    return record;
  }
}
