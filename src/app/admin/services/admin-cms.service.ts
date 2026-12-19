import { Injectable, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { AuthService } from '../../core/auth';
import {
  AuditLog,
  Category,
  CodingProblem,
  ContentStatus,
  Course,
  CourseModule,
  Lesson,
  Topic,
  Visualization,
} from '../../core/models';
import { Permission } from '../../core/permissions/permissions';
import {
  AuditLogRepository,
  CategoryRepository,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProblemRepository,
  TopicRepository,
  VisualizationRepository,
} from '../../core/repositories';
import {
  ContentValidatorService,
  ValidationResult,
} from '../../core/services/content-validator.service';
import { CatalogSeedService, SeedExecutionReport } from '../../infrastructure/seed/catalog-seed.service';

@Injectable({ providedIn: 'root' })
export class AdminCmsService {
  private readonly categories = inject(CategoryRepository);
  private readonly courses = inject(CourseRepository);
  private readonly modules = inject(ModuleRepository);
  private readonly topics = inject(TopicRepository);
  private readonly lessons = inject(LessonRepository);
  private readonly visualizations = inject(VisualizationRepository);
  private readonly problems = inject(ProblemRepository);
  private readonly auditLogs = inject(AuditLogRepository);
  private readonly validator = inject(ContentValidatorService);
  private readonly seedService = inject(CatalogSeedService);
  private readonly auth = inject(AuthService);

  listAllCategories(): Observable<Category[]> {
    return this.categories.listCategories();
  }

  listAllCourses(): Observable<Course[]> {
    return this.courses.listCourses();
  }

  listAllProblems(): Observable<CodingProblem[]> {
    return this.problems.listProblems();
  }

  getCourseById(courseId: string): Observable<Course | null> {
    return this.courses.getById(courseId);
  }

  listCourseModules(courseId: string): Observable<CourseModule[]> {
    return this.modules.listByCourse(courseId);
  }

  listModuleTopics(moduleId: string): Observable<Topic[]> {
    return this.topics.listByModule(moduleId);
  }

  listTopicLessons(topicId: string): Observable<Lesson[]> {
    return this.lessons.listByTopic(topicId);
  }

  listRecentAuditLogs(limitCount = 50): Observable<AuditLog[]> {
    return this.auditLogs.listRecent(limitCount);
  }

  async saveCategory(category: Omit<Category, 'createdAt' | 'updatedAt'>): Promise<Category> {
    const actorId = this.requirePermission(
      category.status === 'published' ? 'content:publish' : 'content:create_draft',
    );
    const validation = this.validator.validateCategory(category);
    if (!validation.valid) {
      throw new Error(validation.errors.join(' '));
    }

    const saved = await this.categories.save(category);
    await this.auditLogs.append({
      actorId,
      action: 'save_category',
      entityType: 'category',
      entityId: saved.id,
      metadata: { slug: saved.slug, status: saved.status },
    });
    return saved;
  }

  async deleteCategory(categoryId: string): Promise<void> {
    const actorId = this.requirePermission('content:publish');
    await this.categories.delete(categoryId);
    await this.auditLogs.append({
      actorId,
      action: 'delete_category',
      entityType: 'category',
      entityId: categoryId,
    });
  }

  async saveCourseDraft(course: Omit<Course, 'createdAt' | 'updatedAt'>): Promise<Course> {
    const actorId = this.requirePermission('content:edit_draft');
    const draftCourse: Omit<Course, 'createdAt' | 'updatedAt'> = {
      ...course,
      status: course.status === 'published' ? 'draft' : course.status,
      createdBy: course.createdBy || actorId,
    };

    const validation = this.validator.validateCourse(draftCourse);
    if (!validation.valid) {
      throw new Error(validation.errors.join(' '));
    }

    const saved = await this.courses.save(draftCourse);
    await this.auditLogs.append({
      actorId,
      action: 'save_course_draft',
      entityType: 'course',
      entityId: saved.id,
      metadata: { version: saved.version, status: saved.status },
    });
    return saved;
  }

  async createDraftRevision(publishedCourse: Course): Promise<Course> {
    const actorId = this.requirePermission('content:edit_draft');
    const revision: Omit<Course, 'createdAt' | 'updatedAt'> = {
      ...publishedCourse,
      status: 'draft',
      version: publishedCourse.version + 1,
    };

    const saved = await this.courses.save(revision);
    await this.auditLogs.append({
      actorId,
      action: 'create_course_revision',
      entityType: 'course',
      entityId: saved.id,
      metadata: { previousVersion: publishedCourse.version, newVersion: saved.version },
    });
    return saved;
  }

  async transitionCourseStatus(course: Course, targetStatus: ContentStatus): Promise<ValidationResult> {
    const requiredPerm = this.permissionForStatus(targetStatus);
    const actorId = this.requirePermission(requiredPerm);

    if (targetStatus === 'published') {
      const validation = await this.validateCourseForPublication(course);
      if (!validation.valid) {
        return validation;
      }
    }

    await this.courses.updateStatus(course.id, targetStatus);
    await this.auditLogs.append({
      actorId,
      action: `course_status_${targetStatus}`,
      entityType: 'course',
      entityId: course.id,
      metadata: { from: course.status, to: targetStatus, version: course.version },
    });

    return { valid: true, errors: [], warnings: [] };
  }

  async validateCourseForPublication(course: Course): Promise<ValidationResult> {
    const allCategories = await firstValueFrom(this.categories.listCategories());
    const allCourses = await firstValueFrom(this.courses.listCourses());

    const knownCategoryIds = new Set(allCategories.map((c) => c.id));
    const existingSlugs = new Set(
      allCourses.filter((c) => c.id !== course.id).map((c) => c.slug),
    );

    const courseCheck = this.validator.validateCourse(course, {
      knownCategoryIds,
      existingSlugs,
    });

    const errors = [...courseCheck.errors];
    const warnings = [...courseCheck.warnings];

    const modules = await firstValueFrom(this.modules.listByCourse(course.id));
    if (modules.length === 0) {
      errors.push('Course must have at least one module before publishing.');
    }

    let lessonCount = 0;
    for (const mod of modules) {
      const topics = await firstValueFrom(this.topics.listByModule(mod.id));
      for (const topic of topics) {
        const lessons = await firstValueFrom(this.lessons.listByTopic(topic.id));
        for (const lesson of lessons) {
          lessonCount += 1;
          const lessonCheck = this.validator.validateLesson(lesson);
          errors.push(...lessonCheck.errors.map((e) => `Lesson "${lesson.title}": ${e}`));
          warnings.push(...lessonCheck.warnings.map((w) => `Lesson "${lesson.title}": ${w}`));
        }
      }
    }

    if (modules.length > 0 && lessonCount === 0) {
      errors.push('Course must contain at least one lesson before publishing.');
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  async saveModule(module: Omit<CourseModule, 'createdAt' | 'updatedAt'>): Promise<CourseModule> {
    const actorId = this.requirePermission('content:edit_draft');
    const saved = await this.modules.save(module);
    await this.auditLogs.append({
      actorId,
      action: 'save_module',
      entityType: 'module',
      entityId: saved.id,
      metadata: { courseId: saved.courseId, status: saved.status },
    });
    return saved;
  }

  async deleteModule(courseId: string, moduleId: string): Promise<void> {
    const actorId = this.requirePermission('content:edit_draft');
    await this.modules.delete(courseId, moduleId);
    await this.auditLogs.append({
      actorId,
      action: 'delete_module',
      entityType: 'module',
      entityId: moduleId,
      metadata: { courseId },
    });
  }

  async saveTopic(topic: Topic): Promise<Topic> {
    const actorId = this.requirePermission('content:edit_draft');
    const saved = await this.topics.save(topic);
    await this.auditLogs.append({
      actorId,
      action: 'save_topic',
      entityType: 'topic',
      entityId: saved.id,
      metadata: { moduleId: saved.moduleId },
    });
    return saved;
  }

  async deleteTopic(moduleId: string, topicId: string): Promise<void> {
    const actorId = this.requirePermission('content:edit_draft');
    await this.topics.delete(moduleId, topicId);
    await this.auditLogs.append({
      actorId,
      action: 'delete_topic',
      entityType: 'topic',
      entityId: topicId,
      metadata: { moduleId },
    });
  }

  async saveLesson(lesson: Omit<Lesson, 'createdAt' | 'updatedAt'>): Promise<Lesson> {
    const actorId = this.requirePermission('content:edit_draft');
    const validation = this.validator.validateLesson(lesson);
    if (!validation.valid) {
      throw new Error(validation.errors.join(' '));
    }

    const saved = await this.lessons.save(lesson);
    await this.auditLogs.append({
      actorId,
      action: 'save_lesson',
      entityType: 'lesson',
      entityId: saved.id,
      metadata: { courseId: saved.courseId, blockCount: saved.contentBlocks.length },
    });
    return saved;
  }

  async deleteLesson(lessonId: string): Promise<void> {
    const actorId = this.requirePermission('content:edit_draft');
    await this.lessons.delete(lessonId);
    await this.auditLogs.append({
      actorId,
      action: 'delete_lesson',
      entityType: 'lesson',
      entityId: lessonId,
    });
  }

  async saveVisualization(
    visualization: Omit<Visualization, 'createdAt' | 'updatedAt'>,
  ): Promise<Visualization> {
    const actorId = this.requirePermission(
      visualization.status === 'published' ? 'content:publish' : 'content:edit_draft',
    );
    const validation = this.validator.validateVisualization(visualization);
    if (!validation.valid) {
      throw new Error(validation.errors.join(' '));
    }
    const saved = await this.visualizations.save(visualization);
    await this.auditLogs.append({
      actorId,
      action: 'save_visualization',
      entityType: 'visualization',
      entityId: saved.id,
      metadata: { rendererType: saved.rendererType, status: saved.status },
    });
    return saved;
  }

  async saveProblem(problem: CodingProblem): Promise<CodingProblem> {
    const actorId = this.requirePermission(
      problem.status === 'published' ? 'content:publish' : 'content:edit_draft',
    );
    if (!problem.title.trim() || !problem.slug.trim() || !problem.description.trim()) {
      throw new Error('Problem title, slug, and description are required.');
    }
    if (!problem.examples || problem.examples.length === 0) {
      throw new Error('Add at least one sample input/output example.');
    }

    const saved = await this.problems.save(problem);
    await this.auditLogs.append({
      actorId,
      action: 'save_problem',
      entityType: 'problem',
      entityId: saved.id,
      metadata: { difficulty: saved.difficulty, status: saved.status },
    });
    return saved;
  }

  async seedInitialCatalog(): Promise<SeedExecutionReport> {
    const actorId = this.requirePermission('content:publish');
    return this.seedService.seedAll(actorId);
  }

  slugify(text: string): string {
    return text
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  createId(prefix: string): string {
    const rand = Math.random().toString(36).slice(2, 8);
    return `${prefix}-${Date.now().toString(36)}-${rand}`;
  }

  private permissionForStatus(status: ContentStatus): Permission {
    switch (status) {
      case 'in_review':
        return 'content:submit_review';
      case 'approved':
        return 'content:review';
      case 'published':
      case 'unpublished':
      case 'archived':
        return 'content:publish';
      case 'draft':
      default:
        return 'content:edit_draft';
    }
  }

  private requirePermission(permission: Permission): string {
    const user = this.auth.currentUser();
    if (!user || !this.auth.hasPermission(permission)) {
      throw new Error(`Missing required permission: ${permission}`);
    }
    return user.uid;
  }
}
