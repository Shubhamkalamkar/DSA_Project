import { Observable } from 'rxjs';
import { ContentStatus, CourseModule } from '../models';

export abstract class ModuleRepository {
  abstract listByCourse(courseId: string, status?: ContentStatus): Observable<CourseModule[]>;
  abstract getById(courseId: string, moduleId: string): Observable<CourseModule | null>;
  abstract save(module: Omit<CourseModule, 'createdAt' | 'updatedAt'>): Promise<CourseModule>;
  abstract delete(courseId: string, moduleId: string): Promise<void>;
}
