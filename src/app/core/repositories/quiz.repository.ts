import { Observable } from 'rxjs';
import { ContentStatus, Quiz, QuizQuestion } from '../models';

export interface QuizAttemptResult {
  quizId: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  submittedAt: string;
  questionOutcomes: Record<string, boolean>;
}

export abstract class QuizRepository {
  abstract listPublished(): Observable<Quiz[]>;
  abstract listByLesson(lessonId: string, status?: ContentStatus): Observable<Quiz[]>;
  abstract getById(quizId: string): Observable<Quiz | null>;
  abstract listQuestions(quizId: string): Observable<QuizQuestion[]>;
  abstract saveQuiz(quiz: Quiz): Promise<Quiz>;
  abstract saveQuestion(question: QuizQuestion): Promise<QuizQuestion>;
  abstract submitAttempt(
    userId: string,
    quizId: string,
    answers: Record<string, number[]>,
  ): Promise<QuizAttemptResult>;
}
