import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Course, Lesson } from '../../core/models';
import { AdminCmsService } from '../services/admin-cms.service';
import { AdminCourseEditorPage } from './admin-course-editor.page';

describe('AdminCourseEditorPage', () => {
  const saveLessonSpy = vi.fn(async (lesson: Lesson) => lesson);

  const mockCourse: Course = {
    id: 'course-1',
    title: 'Complete DSA Roadmap',
    slug: 'complete-dsa-roadmap',
    description: 'DSA course',
    categoryId: 'cat-dsa',
    difficulty: 'beginner',
    estimatedMinutes: 600,
    learningOutcomes: ['Master arrays'],
    prerequisites: [],
    tags: [],
    displayOrder: 1,
    featured: true,
    accessType: 'free',
    status: 'draft',
    version: 1,
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
    createdBy: 'admin-1',
  };

  const mockLesson: Lesson = {
    id: 'l1',
    courseId: 'course-1',
    moduleId: 'm1',
    topicId: 't1',
    title: 'Arrays Intro',
    slug: 'arrays-intro',
    description: '',
    contentBlocks: [],
    estimatedMinutes: 5,
    displayOrder: 1,
    status: 'published',
    version: 1,
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
  };

  beforeEach(async () => {
    saveLessonSpy.mockClear();
    let seq = 0;

    await TestBed.configureTestingModule({
      imports: [AdminCourseEditorPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ courseId: 'course-1' })) },
        },
        {
          provide: AuthService,
          useValue: { hasPermission: () => true },
        },
        {
          provide: AdminCmsService,
          useValue: {
            listAllCategories: () => of([]),
            getCourseById: () => of(mockCourse),
            listCourseModules: () => of([]),
            listModuleTopics: () => of([]),
            listTopicLessons: () => of([]),
            saveLesson: saveLessonSpy,
            createId: (p: string) => `${p}-${++seq}`,
            slugify: (s: string) => s.toLowerCase().replace(/\s+/g, '-'),
          },
        },
      ],
    }).compileComponents();
  });

  it('adds, reorders, and saves lesson content blocks', async () => {
    const fixture = TestBed.createComponent(AdminCourseEditorPage);
    const page = fixture.componentInstance;
    page.selectLesson(mockLesson);

    page.blockForm.setValue({ type: 'heading', title: '', body: 'First Heading' });
    page.addBlock();

    page.blockForm.setValue({ type: 'paragraph', title: '', body: 'Second Paragraph' });
    page.addBlock();

    expect(page['draftBlocks']().map((b) => b.type)).toEqual(['heading', 'paragraph']);

    page.moveBlock(1, -1);
    expect(page['draftBlocks']().map((b) => b.type)).toEqual(['paragraph', 'heading']);
    expect(page['draftBlocks']().map((b) => b.order)).toEqual([1, 2]);

    await page.saveSelectedLesson();
    expect(saveLessonSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'l1',
        contentBlocks: expect.arrayContaining([
          expect.objectContaining({ type: 'paragraph', order: 1 }),
          expect.objectContaining({ type: 'heading', order: 2 }),
        ]),
      }),
    );
  });
});
