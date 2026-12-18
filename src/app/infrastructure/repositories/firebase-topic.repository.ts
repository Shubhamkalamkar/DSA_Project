import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  QueryConstraint,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  orderBy,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { ContentStatus, Topic } from '../../core/models';
import { TopicRepository } from '../../core/repositories';
import { stripUndefined } from './firestore-utils';

@Injectable()
export class FirebaseTopicRepository extends TopicRepository {
  private readonly firestore = inject(Firestore);

  listByModule(moduleId: string, status?: ContentStatus): Observable<Topic[]> {
    const ref = collection(this.firestore, `modules/${moduleId}/topics`);
    const constraints: QueryConstraint[] = [];
    if (status) {
      constraints.push(where('status', '==', status));
    }
    constraints.push(orderBy('displayOrder', 'asc'));

    return collectionData(query(ref, ...constraints), { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => ({ ...(item as unknown as Topic), moduleId })),
      ),
    );
  }

  getById(moduleId: string, topicId: string): Observable<Topic | null> {
    return docData(doc(this.firestore, `modules/${moduleId}/topics/${topicId}`), {
      idField: 'id',
    }).pipe(map((item) => (item ? { ...(item as unknown as Topic), moduleId } : null)));
  }

  async save(topic: Topic): Promise<Topic> {
    const ref = doc(this.firestore, `modules/${topic.moduleId}/topics/${topic.id}`);
    await setDoc(ref, stripUndefined(topic as unknown as Record<string, unknown>), {
      merge: true,
    });
    return topic;
  }

  async delete(moduleId: string, topicId: string): Promise<void> {
    await deleteDoc(doc(this.firestore, `modules/${moduleId}/topics/${topicId}`));
  }
}
