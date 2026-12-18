import { UserRole } from '../models';

export type Permission =
  | 'content:read_published'
  | 'content:create_draft'
  | 'content:edit_draft'
  | 'content:submit_review'
  | 'content:review'
  | 'content:publish'
  | 'admin:access'
  | 'users:manage'
  | 'audit:read';

export const ADMIN_PANEL_ROLES: readonly UserRole[] = [
  'super_admin',
  'content_admin',
  'content_editor',
  'reviewer',
];

const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  student: ['content:read_published'],
  content_editor: [
    'content:read_published',
    'content:create_draft',
    'content:edit_draft',
    'content:submit_review',
    'admin:access',
  ],
  reviewer: [
    'content:read_published',
    'content:review',
    'admin:access',
  ],
  content_admin: [
    'content:read_published',
    'content:create_draft',
    'content:edit_draft',
    'content:submit_review',
    'content:review',
    'content:publish',
    'admin:access',
    'audit:read',
  ],
  super_admin: [
    'content:read_published',
    'content:create_draft',
    'content:edit_draft',
    'content:submit_review',
    'content:review',
    'content:publish',
    'admin:access',
    'users:manage',
    'audit:read',
  ],
};

const VALID_ROLES = new Set<UserRole>([
  'student',
  'content_editor',
  'reviewer',
  'content_admin',
  'super_admin',
]);

export function parseUserRole(rawRole: unknown): UserRole {
  if (typeof rawRole === 'string' && VALID_ROLES.has(rawRole as UserRole)) {
    return rawRole as UserRole;
  }
  return 'student';
}

export function hasRole(role: UserRole | null | undefined, allowedRoles: readonly UserRole[]): boolean {
  if (!role) {
    return false;
  }
  return allowedRoles.includes(role);
}

export function hasPermission(role: UserRole | null | undefined, permission: Permission): boolean {
  if (!role) {
    return false;
  }
  return ROLE_PERMISSIONS[role].includes(permission);
}
