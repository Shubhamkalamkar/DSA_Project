import { Injectable } from '@angular/core';

interface CacheEnvelope<T> {
  value: T;
  expiresAt: number;
}

const CACHE_PREFIX = 'av_offline_v1:';
const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

@Injectable({ providedIn: 'root' })
export class OfflineCacheService {
  private readonly memoryFallback = new Map<string, string>();

  set<T>(key: string, value: T, ttlMs = DEFAULT_TTL_MS): void {
    const envelope: CacheEnvelope<T> = {
      value,
      expiresAt: Date.now() + ttlMs,
    };
    const serialized = JSON.stringify(envelope);
    const storageKey = CACHE_PREFIX + key;

    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, serialized);
        return;
      }
    } catch {
      // Fall back to in-memory cache if quota exceeded or storage disabled
    }
    this.memoryFallback.set(storageKey, serialized);
  }

  get<T>(key: string): T | null {
    const storageKey = CACHE_PREFIX + key;
    let raw: string | null = null;

    try {
      if (typeof localStorage !== 'undefined') {
        raw = localStorage.getItem(storageKey);
      }
    } catch {
      raw = null;
    }

    if (raw === null) {
      raw = this.memoryFallback.get(storageKey) ?? null;
    }
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as CacheEnvelope<T>;
      if (typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
        this.remove(key);
        return null;
      }
      return parsed.value;
    } catch {
      this.remove(key);
      return null;
    }
  }

  remove(key: string): void {
    const storageKey = CACHE_PREFIX + key;
    this.memoryFallback.delete(storageKey);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(storageKey);
      }
    } catch {
      // Ignore storage access errors
    }
  }
}
