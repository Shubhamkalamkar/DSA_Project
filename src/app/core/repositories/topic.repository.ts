import { Observable } from 'rxjs';
import { ContentStatus, Topic } from '../models';

export abstract class TopicRepository {
  abstract listByModule(moduleId: string, status?: ContentStatus): Observable<Topic[]>;
  abstract getById(moduleId: string, topicId: string): Observable<Topic | null>;
  abstract save(topic: Topic): Promise<Topic>;
  abstract delete(moduleId: string, topicId: string): Promise<void>;
}
