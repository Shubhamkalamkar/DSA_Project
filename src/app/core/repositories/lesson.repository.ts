import { Observable } from 'rxjs';
import { ContentStatus, Lesson } from '../models';

export abstract class LessonRepository {
  abstract listByTopic(topicId: string, status?: ContentStatus): Observable<Lesson[]>;
  abstract getById(lessonId: string): Observable<Lesson | null>;
  abstract save(lesson: Omit<Lesson, 'createdAt' | 'updatedAt'>): Promise<Lesson>;
  abstract delete(lessonId: string): Promise<void>;
}
