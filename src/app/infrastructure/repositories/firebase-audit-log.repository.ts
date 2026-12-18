import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  addDoc,
  collection,
  collectionData,
  limit,
  orderBy,
  query,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { AuditLog } from '../../core/models';
import { AuditLogRepository, CreateAuditLogInput } from '../../core/repositories';
import { stripUndefined, toIsoTimestamp } from './firestore-utils';

@Injectable()
export class FirebaseAuditLogRepository extends AuditLogRepository {
  private readonly firestore = inject(Firestore);
  private readonly collectionRef = collection(this.firestore, 'auditLogs');

  listRecent(limitCount = 50): Observable<AuditLog[]> {
    const q = query(this.collectionRef, orderBy('timestamp', 'desc'), limit(limitCount));
    return collectionData(q, { idField: 'id' }).pipe(
      map((items) =>
        items.map((item) => ({
          ...(item as unknown as AuditLog),
          timestamp: toIsoTimestamp((item as Record<string, unknown>)['timestamp']),
        })),
      ),
    );
  }

  async append(entry: CreateAuditLogInput): Promise<AuditLog> {
    const timestamp = new Date().toISOString();
    const payload = stripUndefined({
      actorId: entry.actorId,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      timestamp,
      metadata: entry.metadata,
    });
    const docRef = await addDoc(this.collectionRef, payload);
    return {
      id: docRef.id,
      actorId: entry.actorId,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId,
      timestamp,
      ...(entry.metadata ? { metadata: entry.metadata } : {}),
    };
  }
}
