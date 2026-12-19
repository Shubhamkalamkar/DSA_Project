import {
  CourseModule,
  Lesson,
  Topic,
  Visualization,
} from '../../core/models';
import {
  DSA_FOUNDATIONS_LESSONS,
  DSA_FOUNDATIONS_MODULES,
  DSA_FOUNDATIONS_TOPICS,
  DSA_FOUNDATIONS_VISUALIZATIONS,
} from './dsa/dsa-foundations.data';
import {
  DSA_ALGORITHMS_LESSONS,
  DSA_ALGORITHMS_MODULES,
  DSA_ALGORITHMS_TOPICS,
  DSA_ALGORITHMS_VISUALIZATIONS,
} from './dsa/dsa-algorithms.data';
import {
  DSA_NONLINEAR_LESSONS,
  DSA_NONLINEAR_MODULES,
  DSA_NONLINEAR_TOPICS,
  DSA_NONLINEAR_VISUALIZATIONS,
} from './dsa/dsa-nonlinear.data';

export { DSA_SEED_PROBLEMS } from './dsa/dsa-problems.data';

export const DSA_SEED_MODULES: Omit<CourseModule, 'createdAt' | 'updatedAt'>[] = [
  ...DSA_FOUNDATIONS_MODULES,
  ...DSA_ALGORITHMS_MODULES,
  ...DSA_NONLINEAR_MODULES,
];

export const DSA_SEED_TOPICS: Topic[] = [
  ...DSA_FOUNDATIONS_TOPICS,
  ...DSA_ALGORITHMS_TOPICS,
  ...DSA_NONLINEAR_TOPICS,
];

export const DSA_SEED_LESSONS: Omit<Lesson, 'createdAt' | 'updatedAt'>[] = [
  ...DSA_FOUNDATIONS_LESSONS,
  ...DSA_ALGORITHMS_LESSONS,
  ...DSA_NONLINEAR_LESSONS,
];

export const DSA_SEED_VISUALIZATIONS: Omit<Visualization, 'createdAt' | 'updatedAt'>[] = [
  ...DSA_FOUNDATIONS_VISUALIZATIONS,
  ...DSA_ALGORITHMS_VISUALIZATIONS,
  ...DSA_NONLINEAR_VISUALIZATIONS,
];
