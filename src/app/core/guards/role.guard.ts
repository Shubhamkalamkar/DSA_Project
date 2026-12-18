import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth';
import { UserRole } from '../models';
import { Permission, hasPermission, hasRole } from '../permissions/permissions';

export function roleGuard(allowedRoles: readonly UserRole[]): CanActivateFn {
  return async (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const user = await auth.waitForAuthReady();
    if (!user) {
      return router.createUrlTree(['/auth/login'], {
        queryParams: { redirect: state.url },
      });
    }

    if (hasRole(user.role, allowedRoles)) {
      return true;
    }

    return router.createUrlTree(['/unauthorized']);
  };
}

export function permissionGuard(requiredPermission: Permission): CanActivateFn {
  return async (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const user = await auth.waitForAuthReady();
    if (!user) {
      return router.createUrlTree(['/auth/login'], {
        queryParams: { redirect: state.url },
      });
    }

    if (hasPermission(user.role, requiredPermission)) {
      return true;
    }

    return router.createUrlTree(['/unauthorized']);
  };
}
