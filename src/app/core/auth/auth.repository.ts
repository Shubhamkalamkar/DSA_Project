import { Observable } from 'rxjs';
import { AuthUser, LoginCredentials, RegisterPayload } from './auth.model';

export abstract class AuthRepository {
  /** Emits the authenticated user with verified claims, or null when signed out. */
  abstract readonly user$: Observable<AuthUser | null>;
  abstract login(credentials: LoginCredentials): Promise<AuthUser>;
  abstract register(payload: RegisterPayload): Promise<AuthUser>;
  abstract sendPasswordReset(email: string): Promise<void>;
  abstract logout(): Promise<void>;
  abstract refreshCurrentUser(): Promise<AuthUser | null>;
}
