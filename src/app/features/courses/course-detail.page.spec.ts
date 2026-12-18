import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Course } from '../../core/models';
import { CourseCatalogService, CourseSyllabus } from '../../core/services/course-catalog.service';
import { CourseDetailPage } from './course-detail.page';

describe('CourseDetailPage', () => {
  const mockCourse: Course = {
    id: 'c1',
    title: 'Complete System Design',
    slug: 'complete-system-design',
    description: 'Scalable distributed architectures.',
    categoryId: 'cat-sd',
    difficulty: 'intermediate',
    estimatedMinutes: 900,
    learningOutcomes: ['Design load balanced systems'],
    prerequisites: ['HTTP basics'],
    author: 'AlgoVista Team',
    tags: ['system-design'],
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
    totalLessons: 1,
    modules: [
      {
        module: {
          id: 'm1',
          courseId: 'c1',
          title: 'Load Balancing',
          description: 'Scaling traffic',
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
              title: 'Algorithms',
              description: 'Round robin',
              displayOrder: 1,
              status: 'published',
            },
            lessons: [
              {
                id: 'l1',
                courseId: 'c1',
                moduleId: 'm1',
                topicId: 't1',
                title: 'Understanding Load Balancers',
                slug: 'understanding-load-balancers',
                description: 'LB intro',
                contentBlocks: [],
                estimatedMinutes: 12,
                displayOrder: 1,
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
    flatLessons: [
      {
        orderIndex: 0,
        module: {
          id: 'm1',
          courseId: 'c1',
          title: 'Load Balancing',
          description: 'Scaling traffic',
          displayOrder: 1,
          status: 'published',
          createdAt: '2026-12-18T00:00:00.000Z',
          updatedAt: '2026-12-18T00:00:00.000Z',
        },
        topic: {
          id: 't1',
          courseId: 'c1',
          moduleId: 'm1',
          title: 'Algorithms',
          description: 'Round robin',
          displayOrder: 1,
          status: 'published',
        },
        lesson: {
          id: 'l1',
          courseId: 'c1',
          moduleId: 'm1',
          topicId: 't1',
          title: 'Understanding Load Balancers',
          slug: 'understanding-load-balancers',
          description: 'LB intro',
          contentBlocks: [],
          estimatedMinutes: 12,
          displayOrder: 1,
          status: 'published',
          version: 1,
          createdAt: '2026-12-18T00:00:00.000Z',
          updatedAt: '2026-12-18T00:00:00.000Z',
        },
      },
    ],
  };

  it('renders course metadata, learning outcomes, and syllabus lessons', async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDetailPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ slug: 'complete-system-design' })),
          },
        },
        {
          provide: AuthService,
          useValue: { isAuthenticated: signal(false).asReadonly() },
        },
        {
          provide: CourseCatalogService,
          useValue: {
            getPublishedCourseBySlug: () => of(mockCourse),
            loadCourseSyllabus: () => of(mockSyllabus),
            watchMyCourseProgress: () => of([]),
            watchMyEnrollments: () => of([]),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(CourseDetailPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Complete System Design');
    expect(el.textContent).toContain('Design load balanced systems');
    expect(el.textContent).toContain('Understanding Load Balancers');
    expect(el.textContent).toContain('Start Learning');
  });
});
