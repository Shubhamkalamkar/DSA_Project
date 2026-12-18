import {
  AccessType,
  ContentStatus,
  DifficultyLevel,
  TimestampISO,
} from './content-status.model';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  thumbnail?: string;
  displayOrder: number;
  status: ContentStatus;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  categoryId: string;
  thumbnail?: string;
  banner?: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  language?: string;
  learningOutcomes: string[];
  prerequisites: string[];
  author?: string;
  tags: string[];
  displayOrder: number;
  featured: boolean;
  accessType: AccessType;
  status: ContentStatus;
  version: number;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
  createdBy: string;
  publishedAt?: TimestampISO;
}

export interface CourseModule {
  id: string;
  courseId: string;
  title: string;
  description: string;
  displayOrder: number;
  status: ContentStatus;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface Topic {
  id: string;
  courseId: string;
  moduleId: string;
  title: string;
  description: string;
  displayOrder: number;
  status: ContentStatus;
}
