import { TestBed } from '@angular/core/testing';
import { OfflineCacheService } from './offline-cache.service';

describe('OfflineCacheService', () => {
  let cache: OfflineCacheService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    cache = TestBed.inject(OfflineCacheService);
    cache.remove('syllabus-c1');
  });

  it('stores and retrieves typed values within TTL', () => {
    cache.set('syllabus-c1', { title: 'DSA Roadmap', lessons: 12 }, 60_000);
    expect(cache.get<{ title: string; lessons: number }>('syllabus-c1')).toEqual({
      title: 'DSA Roadmap',
      lessons: 12,
    });
  });

  it('evicts expired entries cleanly', () => {
    cache.set('syllabus-c1', { title: 'Expired' }, -1000);
    expect(cache.get('syllabus-c1')).toBeNull();
  });
});
