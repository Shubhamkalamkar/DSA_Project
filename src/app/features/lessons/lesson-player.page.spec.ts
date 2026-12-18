import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Course } from '../../core/models';
import { CourseCatalogService, CourseSyllabus } from '../../core/services/course-catalog.service';
import { LessonPlayerPage } from './lesson-player.page';

describe('LessonPlayerPage', () => {
  const markCompletedSpy = vi.fn().mockResolvedValue({});

  const mockCourse: Course = {
    id: 'c1',
    title: 'Complete DSA Roadmap',
    slug: 'complete-dsa-roadmap',
    description: 'DSA',
    categoryId: 'cat-dsa',
    difficulty: 'beginner',
    estimatedMinutes: 1200,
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
  };

  const mockSyllabus: CourseSyllabus = {
    totalModules: 1,
    totalLessons: 2,
    modules: [
      {
        module: {
          id: 'm1',
          courseId: 'c1',
          title: 'Arrays',
          description: '',
          displayOrder: 1,
          status: 'published',
          createdAt: '2026-12-18T00:00:00.000Z',
          updatedAt: '2026-12-18T00:00:00.000Z',
        },
        topics: [
          {
            topic: {
              id: 't1',
              courseId: 'c1',
              moduleId: 'm1',
              title: 'Basics',
              description: '',
              displayOrder: 1,
              status: 'published',
            },
            lessons: [
              {
                id: 'l1',
                courseId: 'c1',
                moduleId: 'm1',
                topicId: 't1',
                title: 'Array Indexing',
                slug: 'array-indexing',
                description: '',
                contentBlocks: [
                  { id: 'b1', type: 'paragraph', order: 1, data: { text: 'Constant-time access.' } },
                ],
                estimatedMinutes: 6,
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
                title: 'Two Pointers',
                slug: 'two-pointers',
                description: '',
                contentBlocks: [],
                estimatedMinutes: 8,
                displayOrder: 2,
                status: 'published',
                version: 1,
                createdAt: '2026-12-18T00:00:00.000Z',
                updatedAt: '2026-12-18T00:00:00.000Z',
              },
            ],
          },
        ],
      },
    ],
    flatLessons: [],
  };

  mockSyllabus.flatLessons = [
    {
      orderIndex: 0,
      module: mockSyllabus.modules[0].module,
      topic: mockSyllabus.modules[0].topics[0].topic,
      lesson: mockSyllabus.modules[0].topics[0].lessons[0],
    },
    {
      orderIndex: 1,
      module: mockSyllabus.modules[0].module,
      topic: mockSyllabus.modules[0].topics[0].topic,
      lesson: mockSyllabus.modules[0].topics[0].lessons[1],
    },
  ];

  it('renders lesson content blocks, next button, and marks lesson completed', async () => {
    markCompletedSpy.mockClear();

    await TestBed.configureTestingModule({
      imports: [LessonPlayerPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ slug: 'complete-dsa-roadmap', lessonId: 'l1' })),
          },
        },
        {
          provide: AuthService,
          useValue: { isAuthenticated: signal(true).asReadonly() },
        },
        {
          provide: CourseCatalogService,
          useValue: {
            getPublishedCourseBySlug: () => of(mockCourse),
            loadCourseSyllabus: () => of(mockSyllabus),
            watchMyCourseProgress: () => of([]),
            watchMyBookmarks: () => of([]),
            markLessonCompleted: markCompletedSpy,
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(LessonPlayerPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Array Indexing');
    expect(el.textContent).toContain('Constant-time access.');
    expect(el.textContent).toContain('Two Pointers →');

    await fixture.componentInstance['markCompleted']();
    expect(markCompletedSpy).toHaveBeenCalledTimes(1);
  });
});
