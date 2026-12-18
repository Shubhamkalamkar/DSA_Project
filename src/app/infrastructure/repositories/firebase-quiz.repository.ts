import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  QueryConstraint,
  addDoc,
  collection,
  collectionData,
  doc,
  docData,
  getDoc,
  orderBy,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { ContentStatus, Quiz, QuizQuestion } from '../../core/models';
import { QuizAttemptResult, QuizRepository } from '../../core/repositories';
import { stripUndefined } from './firestore-utils';

@Injectable()
export class FirebaseQuizRepository extends QuizRepository {
  private readonly firestore = inject(Firestore);
  private readonly quizzesRef = collection(this.firestore, 'quizzes');
  private readonly questionsRef = collection(this.firestore, 'questions');
  private readonly attemptsRef = collection(this.firestore, 'quizAttempts');

  listPublished(): Observable<Quiz[]> {
    const q = query(this.quizzesRef, where('status', '==', 'published'));
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) => items as unknown as Quiz[]),
    );
  }

  listByLesson(lessonId: string, status?: ContentStatus): Observable<Quiz[]> {
    const constraints: QueryConstraint[] = [where('lessonId', '==', lessonId)];
    if (status) {
      constraints.push(where('status', '==', status));
    }
    return collectionData(query(this.quizzesRef, ...constraints), { idField: 'id' }).pipe(
      map((items) => items as unknown as Quiz[]),
    );
  }

  getById(quizId: string): Observable<Quiz | null> {
    return docData(doc(this.firestore, `quizzes/${quizId}`), { idField: 'id' }).pipe(
      map((item) => (item ? (item as unknown as Quiz) : null)),
    );
  }

  listQuestions(quizId: string): Observable<QuizQuestion[]> {
    const q = query(
      this.questionsRef,
      where('quizId', '==', quizId),
      orderBy('displayOrder', 'asc'),
    );
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) => items as unknown as QuizQuestion[]),
    );
  }

  async saveQuiz(quiz: Quiz): Promise<Quiz> {
    const ref = doc(this.firestore, `quizzes/${quiz.id}`);
    await setDoc(ref, stripUndefined(quiz as unknown as Record<string, unknown>), {
      merge: true,
    });
    return quiz;
  }

  async saveQuestion(question: QuizQuestion): Promise<QuizQuestion> {
    const ref = doc(this.firestore, `questions/${question.id}`);
    await setDoc(ref, stripUndefined(question as unknown as Record<string, unknown>), {
      merge: true,
    });
    return question;
  }

  async submitAttempt(
    userId: string,
    quizId: string,
    answers: Record<string, number[]>,
  ): Promise<QuizAttemptResult> {
    const keySnap = await getDoc(doc(this.firestore, `quizAnswerKeys/${quizId}`));
    const keyMap = (keySnap.exists() ? (keySnap.data()?.['keys'] as Record<string, number[]>) : {}) ?? {};

    const questionIds = Object.keys(answers);
    const questionOutcomes: Record<string, boolean> = {};
    let correctCount = 0;

    for (const qId of questionIds) {
      const expected = [...(keyMap[qId] ?? [])].sort((a, b) => a - b);
      const selected = [...(answers[qId] ?? [])].sort((a, b) => a - b);
      const isCorrect =
        expected.length > 0 &&
        expected.length === selected.length &&
        expected.every((val, idx) => val === selected[idx]);
      questionOutcomes[qId] = isCorrect;
      if (isCorrect) {
        correctCount += 1;
      }
    }

    const totalQuestions = questionIds.length;
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const submittedAt = new Date().toISOString();

    const result: QuizAttemptResult = {
      quizId,
      totalQuestions,
      correctCount,
      scorePercent,
      submittedAt,
      questionOutcomes,
    };

    await addDoc(this.attemptsRef, {
      userId,
      ...result,
    });

    return result;
  }
}
