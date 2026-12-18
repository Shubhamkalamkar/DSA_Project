import { Injectable } from '@angular/core';
import {
  Category,
  ContentBlockType,
  Course,
  Lesson,
  Visualization,
  VisualizationRendererType,
} from '../models';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

const SUPPORTED_BLOCK_TYPES = new Set<ContentBlockType>([
  'heading',
  'paragraph',
  'richText',
  'code',
  'image',
  'video',
  'diagram',
  'architectureDiagram',
  'visualization',
  'quiz',
  'flashcards',
  'keyTakeaways',
  'interviewQuestions',
  'practiceProblem',
  'externalResource',
  'callout',
  'comparisonTable',
  'stepByStep',
]);

const SUPPORTED_RENDERER_TYPES = new Set<VisualizationRendererType>([
  'array',
  'linked-list',
  'stack',
  'queue',
  'tree',
  'graph',
  'sorting',
  'recursion',
  'dp-table',
  'architecture-diagram',
  'request-flow',
  'load-balancer',
  'cache',
  'database',
  'message-queue',
]);

@Injectable({ providedIn: 'root' })
export class ContentValidatorService {
  validateCategory(category: Partial<Category>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!category.id?.trim()) errors.push('Category ID is required.');
    if (!category.name?.trim()) errors.push('Category name is required.');
    if (!category.slug?.trim()) errors.push('Category slug is required.');
    if (!category.description?.trim()) warnings.push('Category description is recommended.');

    return { valid: errors.length === 0, errors, warnings };
  }

  validateCourse(
    course: Partial<Course>,
    context: { knownCategoryIds?: Set<string>; existingSlugs?: Set<string> } = {},
  ): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!course.id?.trim()) errors.push('Course ID is required.');
    if (!course.title?.trim()) errors.push('Course title is required.');
    if (!course.slug?.trim()) errors.push('Course slug is required.');
    if (!course.categoryId?.trim()) errors.push('Course categoryId is required.');

    if (
      context.knownCategoryIds &&
      course.categoryId &&
      !context.knownCategoryIds.has(course.categoryId)
    ) {
      errors.push(`Referenced category "${course.categoryId}" does not exist.`);
    }

    if (
      context.existingSlugs &&
      course.slug &&
      context.existingSlugs.has(course.slug)
    ) {
      errors.push(`Duplicate course slug "${course.slug}".`);
    }

    if (typeof course.estimatedMinutes !== 'number' || course.estimatedMinutes <= 0) {
      warnings.push('Estimated duration should be greater than 0 minutes.');
    }

    if (!course.learningOutcomes || course.learningOutcomes.length === 0) {
      warnings.push('Adding learning outcomes is recommended before publishing.');
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateLesson(lesson: Partial<Lesson>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!lesson.id?.trim()) errors.push('Lesson ID is required.');
    if (!lesson.courseId?.trim()) errors.push('Lesson courseId is required.');
    if (!lesson.moduleId?.trim()) errors.push('Lesson moduleId is required.');
    if (!lesson.topicId?.trim()) errors.push('Lesson topicId is required.');
    if (!lesson.title?.trim()) errors.push('Lesson title is required.');
    if (!lesson.slug?.trim()) errors.push('Lesson slug is required.');

    const blocks = lesson.contentBlocks ?? [];
    if (blocks.length === 0) {
      warnings.push('Lesson has no content blocks yet.');
    }

    for (const block of blocks) {
      if (!block.id?.trim()) {
        errors.push('Every content block must have a stable id.');
      }
      if (!SUPPORTED_BLOCK_TYPES.has(block.type as ContentBlockType)) {
        errors.push(`Unsupported content block type "${block.type}".`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateVisualization(visualization: Partial<Visualization>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!visualization.id?.trim()) errors.push('Visualization ID is required.');
    if (!visualization.title?.trim()) errors.push('Visualization title is required.');
    if (visualization.schemaVersion !== 1) {
      errors.push(`Unsupported visualization schemaVersion "${String(visualization.schemaVersion)}". Expected 1.`);
    }
    if (
      !visualization.rendererType ||
      !SUPPORTED_RENDERER_TYPES.has(visualization.rendererType)
    ) {
      errors.push(`Unsupported rendererType "${String(visualization.rendererType)}".`);
    }
    if (!visualization.initialState || typeof visualization.initialState !== 'object') {
      errors.push('Visualization initialState object is required.');
    }
    if (!Array.isArray(visualization.events) || visualization.events.length === 0) {
      errors.push('Visualization must define at least one step event.');
    } else {
      for (const evt of visualization.events) {
        if (!evt.id?.trim() || !evt.type?.trim() || !evt.explanation?.trim()) {
          errors.push('Every visualization event requires id, type, and explanation.');
          break;
        }
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
