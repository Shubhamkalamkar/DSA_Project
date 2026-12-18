import { Observable } from 'rxjs';
import { ContentStatus, Visualization } from '../models';

export abstract class VisualizationRepository {
  abstract listByTopic(topicId: string, status?: ContentStatus): Observable<Visualization[]>;
  abstract getById(id: string): Observable<Visualization | null>;
  abstract save(
    visualization: Omit<Visualization, 'createdAt' | 'updatedAt'>,
  ): Promise<Visualization>;
  abstract delete(id: string): Promise<void>;
}
