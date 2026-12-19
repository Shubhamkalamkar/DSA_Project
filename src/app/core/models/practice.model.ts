import { ContentStatus, DifficultyLevel } from './content-status.model';

export type SupportedLanguage = 'javascript' | 'python' | 'java' | 'cpp';
export type PracticePlatform = 'leetcode' | 'hackerrank' | 'custom';

export interface Quiz {
  id: string;
  courseId: string;
  topicId: string;
  lessonId?: string;
  title: string;
  description: string;
  questionCount: number;
  status: ContentStatus;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  type: 'single_choice' | 'multiple_choice' | 'true_false';
  question: string;
  options: string[];
  explanation?: string;
  difficulty: DifficultyLevel;
  displayOrder: number;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: DifficultyLevel;
  tags: string[];
  constraints: string[];
  examples: ProblemExample[];
  supportedLanguages: SupportedLanguage[];
  starterCode?: Partial<Record<SupportedLanguage, string>>;
  visualizationIds: string[];
  platform?: PracticePlatform;
  status: ContentStatus;
}
