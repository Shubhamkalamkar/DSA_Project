import { Observable } from 'rxjs';
import { Bookmark } from '../models';

export abstract class BookmarkRepository {
  abstract listByUser(userId: string): Observable<Bookmark[]>;
  abstract toggle(
    userId: string,
    contentType: Bookmark['contentType'],
    contentId: string,
  ): Promise<boolean>;
}
