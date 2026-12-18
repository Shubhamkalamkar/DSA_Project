import { Observable } from 'rxjs';
import { ContentStatus, Course } from '../models';

export interface CourseQueryOptions {
  categoryId?: string;
  featured?: boolean;
  status?: ContentStatus;
  limit?: number;
}

export abstract class CourseRepository {
  abstract listCourses(options?: CourseQueryOptions): Observable<Course[]>;
  abstract getBySlug(slug: string): Observable<Course | null>;
  abstract getById(id: string): Observable<Course | null>;
  abstract save(course: Omit<Course, 'createdAt' | 'updatedAt'>): Promise<Course>;
  abstract updateStatus(id: string, status: ContentStatus): Promise<void>;
}
