import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { Bookmark } from '../../core/models';
import { BookmarkRepository } from '../../core/repositories';
import { toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseBookmarkRepository extends BookmarkRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'bookmarks');

  listByUser(userId: string): Observable<Bookmark[]> {
    const q = query(this.collectionRef, where('userId', '==', userId));
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => ({
          ...(item as unknown as Bookmark),
          createdAt: toIsoTimestamp((item as Record<string, unknown>)['createdAt']),
        })),
      ),
    );
  }

  async toggle(
    userId: string,
    contentType: Bookmark['contentType'],
    contentId: string,
  ): Promise<boolean> {
    const id = `${userId}_${contentType}_${contentId}`;
    const ref = doc(this.firestore, `bookmarks/${id}`);
    const snaps = await getDocs(query(this.collectionRef, where('userId', '==', userId)));

    if (snaps.docs.some((d) => d.id === id)) {
      await deleteDoc(ref);
      return false;
    }

    const record: Bookmark = {
      id,
      userId,
      contentType,
      contentId,
      createdAt: new Date().toISOString(),
    };
    await setDoc(ref, record);
    return true;
  }
}
