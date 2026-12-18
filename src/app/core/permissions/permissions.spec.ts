import { ADMIN_PANEL_ROLES, hasPermission, hasRole, parseUserRole } from './permissions';

describe('RBAC permissions', () => {
  it('parses valid roles and defaults unknown values safely to student', () => {
    expect(parseUserRole('super_admin')).toBe('super_admin');
    expect(parseUserRole('content_editor')).toBe('content_editor');
    expect(parseUserRole('unknown_admin')).toBe('student');
    expect(parseUserRole(null)).toBe('student');
  });

  it('denies admin access and publishing to students', () => {
    expect(hasRole('student', ADMIN_PANEL_ROLES)).toBe(false);
    expect(hasPermission('student', 'admin:access')).toBe(false);
    expect(hasPermission('student', 'content:publish')).toBe(false);
    expect(hasPermission('student', 'content:read_published')).toBe(true);
  });

  it('grants draft editing to content_editor without publishing or user management', () => {
    expect(hasRole('content_editor', ADMIN_PANEL_ROLES)).toBe(true);
    expect(hasPermission('content_editor', 'content:create_draft')).toBe(true);
    expect(hasPermission('content_editor', 'content:submit_review')).toBe(true);
    expect(hasPermission('content_editor', 'content:publish')).toBe(false);
    expect(hasPermission('content_editor', 'users:manage')).toBe(false);
  });

  it('grants review permission to reviewer without user management', () => {
    expect(hasPermission('reviewer', 'admin:access')).toBe(true);
    expect(hasPermission('reviewer', 'content:review')).toBe(true);
    expect(hasPermission('reviewer', 'content:publish')).toBe(false);
  });

  it('grants publishing and audit access to content_admin and full access to super_admin', () => {
    expect(hasPermission('content_admin', 'content:publish')).toBe(true);
    expect(hasPermission('content_admin', 'audit:read')).toBe(true);
    expect(hasPermission('content_admin', 'users:manage')).toBe(false);

    expect(hasPermission('super_admin', 'users:manage')).toBe(true);
    expect(hasPermission('super_admin', 'content:publish')).toBe(true);
  });
});
