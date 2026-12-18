import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  QueryConstraint,
  collection,
  collectionData,
  doc,
  docData,
  limit,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { CodingProblem, ContentStatus } from '../../core/models';
import { ProblemRepository } from '../../core/repositories';
import { stripUndefined } from './firestore-utils';

@Injectable()
export class FirebaseProblemRepository extends ProblemRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'problems');

  listProblems(status?: ContentStatus): Observable<CodingProblem[]> {
    const constraints: QueryConstraint[] = [];
    if (status) {
      constraints.push(where('status', '==', status));
    }

    return collectionData(query(this.collectionRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items as unknown as CodingProblem[]),
    );
  }

  getBySlug(slug: string): Observable<CodingProblem | null> {
    const q = query(
      this.collectionRef,
      where('slug', '==', slug),
      where('status', '==', 'published'),
      limit(1),
    );
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) => (items[0] ? (items[0] as unknown as CodingProblem) : null)),
    );
  }

  getById(id: string): Observable<CodingProblem | null> {
    return docData(doc(this.firestore, `problems/${id}`), { idField: 'id' }).pipe(
      map((item) => (item ? (item as unknown as CodingProblem) : null)),
    );
  }

  async save(problem: CodingProblem): Promise<CodingProblem> {
    const ref = doc(this.firestore, `problems/${problem.id}`);
    await setDoc(ref, stripUndefined(problem as unknown as Record<string, unknown>), {
      merge: true,
    });
    return problem;
  }
}
