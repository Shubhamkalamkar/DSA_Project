import { Observable } from 'rxjs';
import { AuditLog } from '../models';

export interface CreateAuditLogInput {
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}

export abstract class AuditLogRepository {
  abstract listRecent(limitCount?: number): Observable<AuditLog[]>;
  abstract append(entry: CreateAuditLogInput): Promise<AuditLog>;
}
