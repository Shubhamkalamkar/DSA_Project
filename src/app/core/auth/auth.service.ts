import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { UserProfile } from '../models';
import {
  ADMIN_PANEL_ROLES,
  Permission,
  hasPermission,
  hasRole,
} from '../permissions/permissions';
import { UpdateUserProfilePayload, UserProfileRepository } from '../repositories';
import { AuthUser, LoginCredentials, RegisterPayload } from './auth.model';
import { AuthRepository } from './auth.repository';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authRepository = inject(AuthRepository);
  private readonly profileRepository = inject(UserProfileRepository);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _currentUser = signal<AuthUser | null>(null);
  private readonly _profile = signal<UserProfile | null>(null);
  private readonly _initialized = signal<boolean>(false);
  private readonly _busy = signal<boolean>(false);

  readonly currentUser = this._currentUser.asReadonly();
  readonly profile = this._profile.asReadonly();
  readonly initialized = this._initialized.asReadonly();
  readonly busy = this._busy.asReadonly();

  readonly isAuthenticated = computed(() => this._currentUser() !== null);
  readonly role = computed(() => this._currentUser()?.role ?? null);
  readonly canAccessAdmin = computed(() => hasRole(this.role(), ADMIN_PANEL_ROLES));

  constructor() {
    this.authRepository.user$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((user) => {
        this._currentUser.set(user);
        this._initialized.set(true);
        if (user) {
          void this.syncProfile(user);
        } else {
          this._profile.set(null);
        }
      });
  }

  hasPermission(permission: Permission): boolean {
    return hasPermission(this.role(), permission);
  }

  async waitForAuthReady(): Promise<AuthUser | null> {
    if (this._initialized()) {
      return this._currentUser();
    }
    const user = await firstValueFrom(this.authRepository.user$);
    this._currentUser.set(user);
    this._initialized.set(true);
    return user;
  }

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    this._busy.set(true);
    try {
      const user = await this.authRepository.login(credentials);
      this._currentUser.set(user);
      this._initialized.set(true);
      await this.syncProfile(user);
      return user;
    } finally {
      this._busy.set(false);
    }
  }

  async register(payload: RegisterPayload): Promise<AuthUser> {
    this._busy.set(true);
    try {
      const user = await this.authRepository.register(payload);
      this._currentUser.set(user);
      this._initialized.set(true);
      const profile = await this.profileRepository.ensureProfile(user.uid, {
        displayName: payload.displayName,
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
      });
      this._profile.set(profile);
      return user;
    } finally {
      this._busy.set(false);
    }
  }

  async sendPasswordReset(email: string): Promise<void> {
    this._busy.set(true);
    try {
      await this.authRepository.sendPasswordReset(email);
    } finally {
      this._busy.set(false);
    }
  }

  async updateProfile(patch: UpdateUserProfilePayload): Promise<UserProfile> {
    const user = this._currentUser();
    if (!user) {
      throw new Error('Cannot update profile while signed out.');
    }
    this._busy.set(true);
    try {
      const updated = await this.profileRepository.updateProfile(user.uid, patch);
      this._profile.set(updated);
      return updated;
    } finally {
      this._busy.set(false);
    }
  }

  async logout(): Promise<void> {
    this._busy.set(true);
    try {
      await this.authRepository.logout();
      this._currentUser.set(null);
      this._profile.set(null);
    } finally {
      this._busy.set(false);
    }
  }

  private async syncProfile(user: AuthUser): Promise<void> {
    try {
      const profile = await this.profileRepository.ensureProfile(user.uid, {
        displayName: user.displayName || user.email?.split('@')[0] || 'AlgoVista Learner',
        ...(user.photoURL ? { photoURL: user.photoURL } : {}),
      });
      this._profile.set(profile);
    } catch {
      // Non-fatal if Firestore profile doc cannot be synced offline
    }
  }
}
