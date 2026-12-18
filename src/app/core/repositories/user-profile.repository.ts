import { Observable } from 'rxjs';
import { UserPreferences, UserProfile } from '../models';

export interface UpdateUserProfilePayload {
  displayName?: string;
  photoURL?: string;
  preferences?: Partial<UserPreferences>;
}

export abstract class UserProfileRepository {
  abstract watchProfile(uid: string): Observable<UserProfile | null>;
  abstract getProfile(uid: string): Promise<UserProfile | null>;
  abstract ensureProfile(uid: string, defaults: { displayName: string; photoURL?: string }): Promise<UserProfile>;
  abstract updateProfile(uid: string, patch: UpdateUserProfilePayload): Promise<UserProfile>;
}
