import { Injectable, inject } from '@angular/core';
import {
  Auth,
  User,
  authState,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from '@angular/fire/auth';
import { Observable, from, of, switchMap } from 'rxjs';
import { AuthRepository, AuthUser, LoginCredentials, RegisterPayload } from '../../core/auth';
import { parseUserRole } from '../../core/permissions/permissions';

@Injectable()
export class FirebaseAuthRepository extends AuthRepository {
  private readonly auth = inject(Auth);

  readonly user$: Observable<AuthUser | null> = authState(this.auth).pipe(
    switchMap((firebaseUser) =>
      firebaseUser ? from(this.mapUserWithClaims(firebaseUser)) : of(null),
    ),
  );

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const cred = await signInWithEmailAndPassword(
      this.auth,
      credentials.email.trim(),
      credentials.password,
    );
    return this.mapUserWithClaims(cred.user);
  }

  async register(payload: RegisterPayload): Promise<AuthUser> {
    const cred = await createUserWithEmailAndPassword(
      this.auth,
      payload.email.trim(),
      payload.password,
    );

    const displayName = payload.displayName.trim();
    if (displayName) {
      await updateProfile(cred.user, { displayName });
    }

    return this.mapUserWithClaims(cred.user);
  }

  async sendPasswordReset(email: string): Promise<void> {
    await sendPasswordResetEmail(this.auth, email.trim());
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  async refreshCurrentUser(): Promise<AuthUser | null> {
    const current = this.auth.currentUser;
    if (!current) {
      return null;
    }
    return this.mapUserWithClaims(current, true);
  }

  private async mapUserWithClaims(user: User, forceRefresh = false): Promise<AuthUser> {
    const tokenResult = await user.getIdTokenResult(forceRefresh);
    return {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified,
      role: parseUserRole(tokenResult.claims['role']),
    };
  }
}
