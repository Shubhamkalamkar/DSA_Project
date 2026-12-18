export type ContentStatus =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'published'
  | 'unpublished'
  | 'archived';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type AccessType = 'free' | 'premium';

export type UserRole =
  | 'student'
  | 'content_editor'
  | 'reviewer'
  | 'content_admin'
  | 'super_admin';

export type TimestampISO = string;
