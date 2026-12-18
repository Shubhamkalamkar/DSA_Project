import { ContentStatus, TimestampISO } from './content-status.model';

export type ContentBlockType =
  | 'heading'
  | 'paragraph'
  | 'richText'
  | 'code'
  | 'image'
  | 'video'
  | 'diagram'
  | 'architectureDiagram'
  | 'visualization'
  | 'quiz'
  | 'flashcards'
  | 'keyTakeaways'
  | 'interviewQuestions'
  | 'practiceProblem'
  | 'externalResource'
  | 'callout'
  | 'comparisonTable'
  | 'stepByStep';

export interface ContentBlock<TData = Record<string, unknown>> {
  id: string;
  type: ContentBlockType | string;
  order: number;
  data: TData;
}

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  topicId: string;
  title: string;
  slug: string;
  description: string;
  contentBlocks: ContentBlock[];
  estimatedMinutes: number;
  displayOrder: number;
  status: ContentStatus;
  version: number;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
