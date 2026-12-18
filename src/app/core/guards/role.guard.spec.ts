import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { AuthService, AuthUser } from '../auth';
import { ADMIN_PANEL_ROLES } from '../permissions/permissions';
import { permissionGuard, roleGuard } from './role.guard';

describe('roleGuard & permissionGuard', () => {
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

  it('redirects students attempting to access admin routes to /unauthorized', async () => {
    currentUser = {
      uid: 'u1',
      email: 'student@algovista.dev',
      displayName: 'Student',
      photoURL: null,
      emailVerified: true,
      role: 'student',
    };

    const guard = roleGuard(ADMIN_PANEL_ROLES);
    const result = await TestBed.runInInjectionContext(() =>
      guard({} as ActivatedRouteSnapshot, { url: '/admin' } as RouterStateSnapshot),
    );

    expect(result instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(result as UrlTree)).toBe('/unauthorized');
  });

  it('allows authorized roles and checks granular permissions', async () => {
    currentUser = {
      uid: 'u2',
      email: 'editor@algovista.dev',
      displayName: 'Editor',
      photoURL: null,
      emailVerified: true,
      role: 'content_editor',
    };

    const adminResult = await TestBed.runInInjectionContext(() =>
      roleGuard(ADMIN_PANEL_ROLES)(
        {} as ActivatedRouteSnapshot,
        { url: '/admin' } as RouterStateSnapshot,
      ),
    );
    expect(adminResult).toBe(true);

    const publishResult = await TestBed.runInInjectionContext(() =>
      permissionGuard('content:publish')(
        {} as ActivatedRouteSnapshot,
        { url: '/admin/publish' } as RouterStateSnapshot,
      ),
    );
    expect(publishResult instanceof UrlTree).toBe(true);
    expect(router.serializeUrl(publishResult as UrlTree)).toBe('/unauthorized');
  });
});
