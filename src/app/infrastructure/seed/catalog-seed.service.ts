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

    for (const cat of bundle.categories) {
      await this.categories.save(cat);
    }
    for (const course of bundle.courses) {
      await this.courses.save(course);
    }
    for (const mod of bundle.modules) {
      await this.modules.save(mod);
    }
    for (const topic of bundle.topics) {
      await this.topics.save(topic);
    }
    for (const lesson of bundle.lessons) {
      await this.lessons.save(lesson);
    }
    for (const vis of bundle.visualizations) {
      await this.visualizations.save(vis);
    }
    for (const quiz of bundle.quizzes) {
      await this.quizzes.saveQuiz(quiz);
    }
    for (const question of bundle.questions) {
      await this.quizzes.saveQuestion(question);
    }
    for (const problem of bundle.problems) {
      await this.problems.save(problem);
    }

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
}
