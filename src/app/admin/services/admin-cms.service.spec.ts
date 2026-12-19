import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AuthService, AuthUser } from '../../core/auth';
import { Course, UserRole } from '../../core/models';
import { hasPermission, Permission } from '../../core/permissions/permissions';
import {
  AuditLogRepository,
  BookmarkRepository,
  CategoryRepository,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProblemRepository,
  ProgressRepository,
  QuizRepository,
  TopicRepository,
  VisualizationRepository,
} from '../../core/repositories';
import { AdminCmsService } from './admin-cms.service';

describe('AdminCmsService', () => {
  let service: AdminCmsService;
  const currentUserSig = signal<AuthUser | null>({
    uid: 'admin-1',
    email: 'admin@algovista.dev',
    displayName: 'Content Admin',
    photoURL: null,
    emailVerified: true,
    role: 'content_admin',
  });

  const updateStatusSpy = vi.fn().mockResolvedValue(undefined);
  const saveCourseSpy = vi.fn(async (c) => ({
    ...c,
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
  }));
  const appendAuditSpy = vi.fn(async (entry) => ({
    id: 'log-1',
    timestamp: '2026-12-18T00:00:00.000Z',
    ...entry,
  }));

  let modulesList: unknown[] = [];

  const sampleCourse: Course = {
    id: 'course-1',
    title: 'Microservices with NestJS',
    slug: 'microservices-nestjs',
    description: 'Build distributed services.',
    categoryId: 'cat-backend',
    difficulty: 'intermediate',
    estimatedMinutes: 300,
    learningOutcomes: ['Design microservices'],
    prerequisites: ['TypeScript'],
    tags: ['nestjs'],
    displayOrder: 1,
    featured: false,
    accessType: 'free',
    status: 'draft',
    version: 1,
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    createdBy: 'admin-1',
  };

  beforeEach(() => {
    updateStatusSpy.mockClear();
    saveCourseSpy.mockClear();
    appendAuditSpy.mockClear();
    modulesList = [];
    currentUserSig.set({
      uid: 'admin-1',
      email: 'admin@algovista.dev',
      displayName: 'Content Admin',
      photoURL: null,
      emailVerified: true,
      role: 'content_admin',
    });

    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthService,
          useValue: {
            currentUser: currentUserSig.asReadonly(),
            hasPermission: (perm: Permission) =>
              hasPermission(currentUserSig()?.role as UserRole, perm),
          },
        },
        {
          provide: CategoryRepository,
          useValue: {
            listCategories: () =>
              of([
                {
                  id: 'cat-backend',
                  name: 'Backend',
                  slug: 'backend',
                  description: 'Backend',
                  displayOrder: 1,
                  status: 'published',
                  createdAt: '2026-12-18T00:00:00.000Z',
                  updatedAt: '2026-12-18T00:00:00.000Z',
                },
              ]),
            save: async (c: unknown) => c,
            delete: async () => undefined,
          },
        },
        {
          provide: CourseRepository,
          useValue: {
            listCourses: () => of([sampleCourse]),
            getById: () => of(sampleCourse),
            save: saveCourseSpy,
            updateStatus: updateStatusSpy,
          },
        },
        {
          provide: ModuleRepository,
          useValue: { listByCourse: () => of(modulesList) },
        },
        { provide: TopicRepository, useValue: { listByModule: () => of([]) } },
        { provide: LessonRepository, useValue: { listByTopic: () => of([]) } },
        { provide: VisualizationRepository, useValue: { save: async (v: unknown) => v } },
        { provide: QuizRepository, useValue: { saveQuiz: async (q: unknown) => q } },
        {
          provide: ProblemRepository,
          useValue: { listProblems: () => of([]), save: async (p: unknown) => p },
        },
        { provide: ProgressRepository, useValue: {} },
        { provide: BookmarkRepository, useValue: {} },
        {
          provide: AuditLogRepository,
          useValue: { listRecent: () => of([]), append: appendAuditSpy },
        },
      ],
    });

    service = TestBed.inject(AdminCmsService);
  });

  it('blocks publishing a course that has no modules and prevents unauthorized editors from publishing', async () => {
    const res = await service.transitionCourseStatus(sampleCourse, 'published');
    expect(res.valid).toBe(false);
    expect(res.errors).toContain('Course must have at least one module before publishing.');
    expect(updateStatusSpy).not.toHaveBeenCalled();

    currentUserSig.set({
      uid: 'editor-1',
      email: 'editor@algovista.dev',
      displayName: 'Editor',
      photoURL: null,
      emailVerified: true,
      role: 'content_editor',
    });

    await expect(service.transitionCourseStatus(sampleCourse, 'published')).rejects.toThrow(
      'Missing required permission: content:publish',
    );
  });

  it('creates a new draft revision without overwriting published status and logs audit event', async () => {
    const published: Course = { ...sampleCourse, status: 'published', version: 2 };
    const revision = await service.createDraftRevision(published);

    expect(revision.status).toBe('draft');
    expect(revision.version).toBe(3);
    expect(saveCourseSpy).toHaveBeenCalledTimes(1);
    expect(appendAuditSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        actorId: 'admin-1',
        action: 'create_course_revision',
        entityId: 'course-1',
      }),
    );
  });
});
