import { Injectable, inject } from '@angular/core';
import {
  AuditLogRepository,
  CategoryRepository,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProblemRepository,
  QuizRepository,
  TopicRepository,
  VisualizationRepository,
} from '../../core/repositories';
import { ContentValidatorService } from '../../core/services/content-validator.service';
import { INITIAL_SEED_CATALOG, SeedCatalogBundle } from './seed-catalog.data';

export interface SeedExecutionReport {
  categoriesSaved: number;
  coursesSaved: number;
  modulesSaved: number;
  topicsSaved: number;
  lessonsSaved: number;
  visualizationsSaved: number;
  quizzesSaved: number;
  problemsSaved: number;
}

@Injectable({ providedIn: 'root' })
export class CatalogSeedService {
  private readonly categories = inject(CategoryRepository);
  private readonly courses = inject(CourseRepository);
  private readonly modules = inject(ModuleRepository);
  private readonly topics = inject(TopicRepository);
  private readonly lessons = inject(LessonRepository);
  private readonly visualizations = inject(VisualizationRepository);
  private readonly quizzes = inject(QuizRepository);
  private readonly problems = inject(ProblemRepository);
  private readonly auditLogs = inject(AuditLogRepository);
  private readonly validator = inject(ContentValidatorService);

  validateBundle(bundle: SeedCatalogBundle = INITIAL_SEED_CATALOG): string[] {
    const errors: string[] = [];
    const categoryIds = new Set(bundle.categories.map((c) => c.id));

    for (const cat of bundle.categories) {
      const res = this.validator.validateCategory(cat);
      errors.push(...res.errors.map((e) => `Category ${cat.id}: ${e}`));
    }

    for (const course of bundle.courses) {
      const res = this.validator.validateCourse(course, { knownCategoryIds: categoryIds });
      errors.push(...res.errors.map((e) => `Course ${course.id}: ${e}`));
    }

    for (const lesson of bundle.lessons) {
      const res = this.validator.validateLesson(lesson);
      errors.push(...res.errors.map((e) => `Lesson ${lesson.id}: ${e}`));
    }

    for (const vis of bundle.visualizations) {
      const res = this.validator.validateVisualization(vis);
      errors.push(...res.errors.map((e) => `Visualization ${vis.id}: ${e}`));
    }

    return errors;
  }

  async seedAll(
    actorId: string,
    bundle: SeedCatalogBundle = INITIAL_SEED_CATALOG,
  ): Promise<SeedExecutionReport> {
    const validationErrors = this.validateBundle(bundle);
    if (validationErrors.length > 0) {
      throw new Error(`Seed validation failed:\n${validationErrors.join('\n')}`);
    }

    await this.saveInBatches(bundle.categories, (item) => this.categories.save(item));
    await this.saveInBatches(bundle.courses, (item) => this.courses.save(item));
    await this.saveInBatches(bundle.modules, (item) => this.modules.save(item));
    await this.saveInBatches(bundle.topics, (item) => this.topics.save(item));
    await this.saveInBatches(bundle.lessons, (item) => this.lessons.save(item));
    await this.saveInBatches(bundle.visualizations, (item) => this.visualizations.save(item));
    await this.saveInBatches(bundle.quizzes, (item) => this.quizzes.saveQuiz(item));
    await this.saveInBatches(bundle.questions, (item) => this.quizzes.saveQuestion(item));
    await this.saveInBatches(bundle.problems, (item) => this.problems.save(item));

    await this.auditLogs.append({
      actorId,
      action: 'seed_initial_catalog',
      entityType: 'catalog',
      entityId: 'initial-seed-v1',
      metadata: {
        categories: bundle.categories.length,
        courses: bundle.courses.length,
        lessons: bundle.lessons.length,
      },
    });

    return {
      categoriesSaved: bundle.categories.length,
      coursesSaved: bundle.courses.length,
      modulesSaved: bundle.modules.length,
      topicsSaved: bundle.topics.length,
      lessonsSaved: bundle.lessons.length,
      visualizationsSaved: bundle.visualizations.length,
      quizzesSaved: bundle.quizzes.length,
      problemsSaved: bundle.problems.length,
    };
  }

  private async saveInBatches<T>(
    items: readonly T[],
    writer: (item: T) => Promise<unknown>,
    batchSize = 10,
  ): Promise<void> {
    for (let i = 0; i < items.length; i += batchSize) {
      await Promise.all(items.slice(i, i + batchSize).map((item) => writer(item)));
    }
  }
}
