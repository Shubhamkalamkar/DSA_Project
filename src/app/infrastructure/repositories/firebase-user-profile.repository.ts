import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  doc,
  docData,
  getDoc,
  setDoc,
} from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { UserProfile } from '../../core/models';
import { UpdateUserProfilePayload, UserProfileRepository } from '../../core/repositories';

@Injectable()
export class FirebaseUserProfileRepository extends UserProfileRepository {
  private readonly firestore = inject(Firestore);

  watchProfile(uid: string): Observable<UserProfile | null> {
    const ref = doc(this.firestore, `userProfiles/${uid}`);
    return docData(ref).pipe(
      map((data) => (data ? this.normalizeProfile(uid, data as Record<string, unknown>) : null)),
    );
  }

  async getProfile(uid: string): Promise<UserProfile | null> {
    const ref = doc(this.firestore, `userProfiles/${uid}`);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return null;
    }
    return this.normalizeProfile(uid, snap.data() as Record<string, unknown>);
  }

  async ensureProfile(
    uid: string,
    defaults: { displayName: string; photoURL?: string },
  ): Promise<UserProfile> {
    const existing = await this.getProfile(uid);
    if (existing) {
      return existing;
    }

    const now = new Date().toISOString();
    const profile: UserProfile = {
      uid,
      displayName: defaults.displayName,
      ...(defaults.photoURL ? { photoURL: defaults.photoURL } : {}),
      createdAt: now,
      updatedAt: now,
      preferences: {
        theme: 'system',
      },
    };

    const ref = doc(this.firestore, `userProfiles/${uid}`);
    await setDoc(ref, {
      displayName: profile.displayName,
      ...(profile.photoURL ? { photoURL: profile.photoURL } : {}),
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
      preferences: profile.preferences,
    });

    return profile;
  }

  async updateProfile(uid: string, patch: UpdateUserProfilePayload): Promise<UserProfile> {
    const current = await this.ensureProfile(uid, {
      displayName: patch.displayName?.trim() || 'AlgoVista Learner',
    });

    const updated: UserProfile = {
      ...current,
      ...(patch.displayName !== undefined ? { displayName: patch.displayName.trim() } : {}),
      ...(patch.photoURL !== undefined ? { photoURL: patch.photoURL.trim() } : {}),
      preferences: {
        ...current.preferences,
        ...(patch.preferences ?? {}),
      },
      updatedAt: new Date().toISOString(),
    };

    const ref = doc(this.firestore, `userProfiles/${uid}`);
    await setDoc(
      ref,
      {
        displayName: updated.displayName,
        ...(updated.photoURL ? { photoURL: updated.photoURL } : {}),
        updatedAt: updated.updatedAt,
        preferences: updated.preferences,
      },
      { merge: true },
    );

    return updated;
  }

  private normalizeProfile(uid: string, raw: Record<string, unknown>): UserProfile {
    const rawPrefs = (raw['preferences'] as Record<string, unknown> | undefined) ?? {};
    const theme = rawPrefs['theme'];
    const preferredLanguage = rawPrefs['preferredLanguage'];

    return {
      uid,
      displayName: typeof raw['displayName'] === 'string' ? raw['displayName'] : 'AlgoVista Learner',
      ...(typeof raw['photoURL'] === 'string' ? { photoURL: raw['photoURL'] } : {}),
      createdAt: typeof raw['createdAt'] === 'string' ? raw['createdAt'] : new Date().toISOString(),
      updatedAt: typeof raw['updatedAt'] === 'string' ? raw['updatedAt'] : new Date().toISOString(),
      preferences: {
        theme: theme === 'light' || theme === 'dark' || theme === 'system' ? theme : 'system',
        ...(preferredLanguage === 'javascript' ||
        preferredLanguage === 'python' ||
        preferredLanguage === 'java' ||
        preferredLanguage === 'cpp'
          ? { preferredLanguage }
          : {}),
      },
    };
  }
}
