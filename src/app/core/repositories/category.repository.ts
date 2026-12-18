import { Observable } from 'rxjs';
import { Category, ContentStatus } from '../models';

export abstract class CategoryRepository {
  abstract listCategories(status?: ContentStatus): Observable<Category[]>;
  abstract getBySlug(slug: string): Observable<Category | null>;
  abstract getById(id: string): Observable<Category | null>;
  abstract save(category: Omit<Category, 'createdAt' | 'updatedAt'>): Promise<Category>;
  abstract delete(id: string): Promise<void>;
}
