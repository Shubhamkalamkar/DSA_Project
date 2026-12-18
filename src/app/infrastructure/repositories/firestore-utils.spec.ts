import { Timestamp } from '@angular/fire/firestore';
import { buildTimestampedRecord, stripUndefined, toIsoTimestamp } from './firestore-utils';

describe('firestore-utils', () => {
  it('normalizes string and Firestore Timestamp values to ISO strings', () => {
    expect(toIsoTimestamp('2026-12-18T10:00:00.000Z')).toBe('2026-12-18T10:00:00.000Z');

    const date = new Date('2026-12-18T12:30:00.000Z');
    const ts = Timestamp.fromDate(date);
    expect(toIsoTimestamp(ts)).toBe('2026-12-18T12:30:00.000Z');

    expect(toIsoTimestamp(null, 'fallback-iso')).toBe('fallback-iso');
  });

  it('strips undefined properties before writing to Firestore', () => {
    const cleaned = stripUndefined({
      title: 'Arrays',
      thumbnail: undefined,
      displayOrder: 1,
    });

    expect(cleaned).toEqual({ title: 'Arrays', displayOrder: 1 });
    expect('thumbnail' in cleaned).toBe(false);
  });

  it('preserves existing createdAt while refreshing updatedAt', () => {
    const record = buildTimestampedRecord(
      { id: 'cat-1', name: 'DSA' },
      '2026-01-01T00:00:00.000Z',
    );
    expect(record.createdAt).toBe('2026-01-01T00:00:00.000Z');
    expect(record.updatedAt).not.toBe('2026-01-01T00:00:00.000Z');
  });
});
