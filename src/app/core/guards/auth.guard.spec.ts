import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { AuthService, AuthUser } from '../auth';
import { authGuard, guestOnlyGuard } from './auth.guard';

describe('authGuard & guestOnlyGuard', () => {
  let currentUser: AuthUser | null;
  let router: Router;

  beforeEach(() => {
    currentUser = null;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            waitForAuthReady: async () => currentUser,
          },
        },
      ],
    });
    router = TestBed.inject(Router);
  });

  it('redirects unauthenticated users to /auth/login with redirect param', async () => {
    const result = await TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/profile' } as RouterStateSnapshot),
    );

    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/auth/login?redirect=%2Fprofile');
  });

  it('allows authenticated users through authGuard and redirects them from guestOnlyGuard', async () => {
    currentUser = {
      uid: 'u1',
      email: 'user@algovista.dev',
      displayName: 'User',
      photoURL: null,
      emailVerified: true,
      role: 'student',
    };

    const authResult = await TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/profile' } as RouterStateSnapshot),
    );
    expect(authResult).toBe(true);

    const guestResult = await TestBed.runInInjectionContext(() =>
      guestOnlyGuard({} as ActivatedRouteSnapshot, { url: '/auth/login' } as RouterStateSnapshot),
    );
    expect(guestResult instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(guestResult as UrlTree)).toBe('/');
  });
});
