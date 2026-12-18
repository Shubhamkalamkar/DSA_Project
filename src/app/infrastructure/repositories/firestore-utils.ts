import { Timestamp } from '@angular/fire/firestore';

export function toIsoTimestamp(value: unknown, fallback = new Date().toISOString()): string {
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return fallback;
}

export function stripUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const cleaned: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (val !== undefined) {
      cleaned[key] = val;
    }
  }
  return cleaned as Partial<T>;
}

export function buildTimestampedRecord<T extends { id: string }>(
  entity: T,
  existingCreatedAt?: string,
): T & { createdAt: string; updatedAt: string } {
  const now = new Date().toISOString();
  return {
    ...entity,
    createdAt: existingCreatedAt ?? now,
    updatedAt: now,
  };
}
