import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';
import { AuthService, AuthUser } from '../auth';
import { Category, Course, CourseModule, Lesson, Topic, UserEnrollment, UserProgress } from '../models';
import {
  BookmarkRepository,
  CategoryRepository,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProgressRepository,
  TopicRepository,
} from '../repositories';
import { CourseCatalogService } from './course-catalog.service';

describe('CourseCatalogService', () => {
  let service: CourseCatalogService;
  const userSig = signal<AuthUser | null>({
    uid: 'u-1',
    email: 'student@algovista.dev',
    displayName: 'Student',
    photoURL: null,
    emailVerified: true,
    role: 'student',
  });

  const markProgressSpy = vi.fn(async (p: UserProgress) => p);
  const enrollSpy = vi.fn(
    async (userId: string, courseId: string): Promise<UserEnrollment> => ({
      id: `${userId}_${courseId}`,
      userId,
      courseId,
      enrolledAt: '2026-12-18T00:00:00.000Z',
      status: 'active',
    }),
  );

  const mockCategories: Category[] = [
    {
      id: 'cat-dsa',
      name: 'DSA',
      slug: 'dsa',
      description: 'Algorithms',
      displayOrder: 1,
      status: 'published',
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
    },
    {
      id: 'cat-empty',
      name: 'Empty Category',
      slug: 'empty',
      description: 'No courses yet',
      displayOrder: 2,
      status: 'published',
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
    },
  ];

  const mockCourses: Course[] = [
    {
      id: 'c1',
      title: 'Populated Course',
      slug: 'populated-course',
      description: 'Has lessons',
      categoryId: 'cat-dsa',
      difficulty: 'beginner',
      estimatedMinutes: 60,
      learningOutcomes: [],
      prerequisites: [],
      tags: [],
      displayOrder: 1,
      featured: true,
      accessType: 'free',
      status: 'published',
      version: 1,
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
      createdBy: 'admin',
    },
    {
      id: 'c-empty',
      title: 'Empty Course',
      slug: 'empty-course',
      description: 'No lessons yet',
      categoryId: 'cat-empty',
      difficulty: 'beginner',
      estimatedMinutes: 30,
      learningOutcomes: [],
      prerequisites: [],
      tags: [],
      displayOrder: 2,
      featured: true,
      accessType: 'free',
      status: 'published',
      version: 1,
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
      createdBy: 'admin',
    },
  ];

  const mockModule: CourseModule = {
    id: 'm1',
    courseId: 'c1',
    title: 'Arrays',
    description: 'Array basics',
    displayOrder: 1,
    status: 'published',
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
  };

  const mockTopic: Topic = {
    id: 't1',
    courseId: 'c1',
    moduleId: 'm1',
    title: 'Two Pointers',
    description: 'Pointer patterns',
    displayOrder: 1,
    status: 'published',
  };

  const mockLessons: Lesson[] = [
    {
      id: 'l1',
      courseId: 'c1',
      moduleId: 'm1',
      topicId: 't1',
      title: 'Lesson 1',
      slug: 'lesson-1',
      description: 'First',
      contentBlocks: [],
      estimatedMinutes: 5,
      displayOrder: 1,
      status: 'published',
      version: 1,
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
    },
    {
      id: 'l2',
      courseId: 'c1',
      moduleId: 'm1',
      topicId: 't1',
      title: 'Lesson 2',
      slug: 'lesson-2',
      description: 'Second',
      contentBlocks: [],
      estimatedMinutes: 7,
      displayOrder: 2,
      status: 'published',
      version: 1,
      createdAt: '2026-12-18T00:00:00.000Z',
      updatedAt: '2026-12-18T00:00:00.000Z',
    },
  ];

  beforeEach(() => {
    markProgressSpy.mockClear();
    enrollSpy.mockClear();

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { currentUser: userSig.asReadonly() } },
        { provide: CategoryRepository, useValue: { listCategories: () => of(mockCategories) } },
        {
          provide: CourseRepository,
          useValue: { listCourses: () => of(mockCourses), getBySlug: () => of(mockCourses[0]) },
        },
        {
          provide: ModuleRepository,
          useValue: {
            listByCourse: (courseId: string) => of(courseId === 'c1' ? [mockModule] : []),
          },
        },
        { provide: TopicRepository, useValue: { listByModule: () => of([mockTopic]) } },
        { provide: LessonRepository, useValue: { listByTopic: () => of(mockLessons) } },
        {
          provide: ProgressRepository,
          useValue: {
            listEnrollments: () => of([]),
            enroll: enrollSpy,
            listCourseProgress: () => of([]),
            markLessonProgress: markProgressSpy,
          },
        },
        {
          provide: BookmarkRepository,
          useValue: { listByUser: () => of([]), toggle: async () => true },
        },
      ],
    });

    service = TestBed.inject(CourseCatalogService);
  });

  it('assembles nested syllabus modules, topics, and flat lesson list', async () => {
    const syllabus = await firstValueFrom(service.loadCourseSyllabus('c1'));

    expect(syllabus.totalModules).toBe(1);
    expect(syllabus.totalLessons).toBe(2);
    expect(syllabus.flatLessons.map((item) => item.lesson.id)).toEqual(['l1', 'l2']);
    expect(syllabus.flatLessons[1].orderIndex).toBe(1);
  });

  it('filters out empty courses and empty categories from student listings', async () => {
    const populatedCourses = await firstValueFrom(service.listPopulatedCourses());
    expect(populatedCourses.map((c) => c.course.id)).toEqual(['c1']);
    expect(populatedCourses[0].lessonCount).toBe(2);

    const populatedCategories = await firstValueFrom(service.listPopulatedCategories());
    expect(populatedCategories.map((c) => c.category.id)).toEqual(['cat-dsa']);
    expect(populatedCategories[0].courseCount).toBe(1);
  });

  it('enrolls and marks lesson completed for authenticated user', async () => {
    const enrollment = await service.enrollInCourse('c1');
    expect(enrollment.id).toBe('u-1_c1');

    const saved = await service.markLessonCompleted(mockLessons[0]);
    expect(saved.completionStatus).toBe('completed');
    expect(markProgressSpy).toHaveBeenCalledTimes(1);
  });
});
