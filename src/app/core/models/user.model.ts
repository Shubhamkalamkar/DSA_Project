import { TimestampISO } from './content-status.model';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  preferredLanguage?: 'javascript' | 'python' | 'java' | 'cpp';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
  preferences: UserPreferences;
}

export interface UserEnrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: TimestampISO;
  status: 'active' | 'completed' | 'dropped';
}

export interface UserProgress {
  id: string;
  userId: string;
  courseId: string;
  moduleId: string;
  topicId: string;
  lessonId: string;
  completionStatus: 'not_started' | 'in_progress' | 'completed';
  completedAt?: TimestampISO;
  lastAccessedAt: TimestampISO;
}

export interface Bookmark {
  id: string;
  userId: string;
  contentType: 'course' | 'lesson' | 'problem' | 'visualization';
  contentId: string;
  createdAt: TimestampISO;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: TimestampISO;
  metadata?: Record<string, unknown>;
}
