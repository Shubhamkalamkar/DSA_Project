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
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { ContentStatus, Visualization } from '../../core/models';
import { VisualizationRepository } from '../../core/repositories';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseVisualizationRepository extends VisualizationRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'visualizations');

  listByTopic(topicId: string, status?: ContentStatus): Observable<Visualization[]> {
    const constraints: QueryConstraint[] = [where('topicId', '==', topicId)];
    if (status) {
      constraints.push(where('status', '==', status));
    }

    return collectionData(query(this.collectionRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items.map((item) => this.normalize(item as Record<string, unknown>))),
    );
  }

  getById(id: string): Observable<Visualization | null> {
    return docData(doc(this.firestore, `visualizations/${id}`), { idField: 'id' }).pipe(
      map((item) => (item ? this.normalize(item as Record<string, unknown>) : null)),
    );
  }

  async save(
    visualization: Omit<Visualization, 'createdAt' | 'updatedAt'>,
  ): Promise<Visualization> {
    const ref = doc(this.firestore, `visualizations/${visualization.id}`);
    const existing = await getDoc(ref);
    const createdAt = existing.exists()
      ? toIsoTimestamp(existing.data()?.['createdAt'])
      : undefined;

    const record = buildTimestampedRecord(visualization, createdAt);
    await setDoc(ref, stripUndefined(record), { merge: true });
    return record;
  }

  async delete(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `visualizations/${id}`));
  }

  private normalize(raw: Record<string, unknown>): Visualization {
    return {
      ...(raw as unknown as Visualization),
      events: Array.isArray(raw['events']) ? raw['events'] : [],
      createdAt: toIsoTimestamp(raw['createdAt']),
      updatedAt: toIsoTimestamp(raw['updatedAt']),
    };
  }
}
