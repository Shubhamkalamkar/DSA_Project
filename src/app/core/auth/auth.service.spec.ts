import { TestBed } from '@angular/core/testing';
import { BehaviorSubject } from 'rxjs';
import { UserProfile } from '../models';
import { UpdateUserProfilePayload, UserProfileRepository } from '../repositories';
import { AuthUser, LoginCredentials, RegisterPayload } from './auth.model';
import { AuthRepository } from './auth.repository';
import { AuthService } from './auth.service';

class MockAuthRepository extends AuthRepository {
  readonly subject = new BehaviorSubject<AuthUser | null>(null);
  readonly user$ = this.subject.asObservable();

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const user: AuthUser = {
      uid: 'u1',
      email: credentials.email,
      displayName: 'Test User',
      photoURL: null,
      emailVerified: true,
      role: 'student',
    };
    this.subject.next(user);
    return user;
  }

  async register(payload: RegisterPayload): Promise<AuthUser> {
    const user: AuthUser = {
      uid: 'u2',
      email: payload.email,
      displayName: payload.displayName,
      photoURL: null,
      emailVerified: false,
      role: 'student',
    };
    this.subject.next(user);
    return user;
  }

  async sendPasswordReset(): Promise<void> {}

  async logout(): Promise<void> {
    this.subject.next(null);
  }

  async refreshCurrentUser(): Promise<AuthUser | null> {
    return this.subject.value;
  }
}

class MockUserProfileRepository extends UserProfileRepository {
  storedProfile: UserProfile | null = null;

  watchProfile() {
    return new BehaviorSubject<UserProfile | null>(this.storedProfile).asObservable();
  }

  async getProfile(): Promise<UserProfile | null> {
    return this.storedProfile;
  }

  async ensureProfile(
    uid: string,
    defaults: { displayName: string; photoURL?: string },
  ): Promise<UserProfile> {
    if (!this.storedProfile) {
      const now = '2026-12-18T00:00:00.000Z';
      this.storedProfile = {
        uid,
        displayName: defaults.displayName,
        ...(defaults.photoURL ? { photoURL: defaults.photoURL } : {}),
        createdAt: now,
        updatedAt: now,
        preferences: { theme: 'system' },
      };
    }
    return this.storedProfile;
  }

  async updateProfile(uid: string, patch: UpdateUserProfilePayload): Promise<UserProfile> {
    const base = await this.ensureProfile(uid, { displayName: 'Learner' });
    this.storedProfile = {
      ...base,
      ...(patch.displayName !== undefined ? { displayName: patch.displayName } : {}),
      ...(patch.photoURL !== undefined ? { photoURL: patch.photoURL } : {}),
      preferences: {
        ...base.preferences,
        ...(patch.preferences ?? {}),
      },
      updatedAt: '2026-12-18T01:00:00.000Z',
    };
    return this.storedProfile;
  }
}

describe('AuthService', () => {
  let service: AuthService;
  let authRepo: MockAuthRepository;
  let profileRepo: MockUserProfileRepository;

  beforeEach(() => {
    authRepo = new MockAuthRepository();
    profileRepo = new MockUserProfileRepository();

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthRepository, useValue: authRepo },
        { provide: UserProfileRepository, useValue: profileRepo },
      ],
    });

    service = TestBed.inject(AuthService);
  });

  it('starts signed out and marks initialized after first emission', () => {
    expect(service.initialized()).toBe(true);
    expect(service.isAuthenticated()).toBe(false);
    expect(service.role()).toBeNull();
    expect(service.canAccessAdmin()).toBe(false);
  });

  it('logs in, syncs profile, and exposes verified role', async () => {
    await service.login({ email: 'student@algovista.dev', password: 'secret' });

    expect(service.isAuthenticated()).toBe(true);
    expect(service.role()).toBe('student');
    expect(service.canAccessAdmin()).toBe(false);
    expect(service.profile()?.displayName).toBe('Test User');
  });

  it('grants admin access only for verified admin/editor/reviewer roles', () => {
    authRepo.subject.next({
      uid: 'admin-1',
      email: 'admin@algovista.dev',
      displayName: 'Admin',
      photoURL: null,
      emailVerified: true,
      role: 'content_admin',
    });

    expect(service.canAccessAdmin()).toBe(true);
    expect(service.hasPermission('content:publish')).toBe(true);
    expect(service.hasPermission('users:manage')).toBe(false);
  });

  it('creates a profile on registration and clears state on logout', async () => {
    await service.register({
      displayName: 'Shubham',
      email: 'shubham@algovista.dev',
      password: 'Password123!',
    });

    expect(service.profile()?.displayName).toBe('Shubham');

    await service.updateProfile({ preferences: { theme: 'dark' } });
    expect(service.profile()?.preferences.theme).toBe('dark');

    await service.logout();
    expect(service.isAuthenticated()).toBe(false);
    expect(service.profile()).toBeNull();
  });
});
