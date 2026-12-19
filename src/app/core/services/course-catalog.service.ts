import { Injectable, inject } from '@angular/core';
import { Observable, catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../auth';
import { OfflineCacheService } from './offline-cache.service';
import {
  Bookmark,
  Category,
  Course,
  CourseModule,
  Lesson,
  Topic,
  UserEnrollment,
  UserProgress,
} from '../models';
import {
  BookmarkRepository,
  CategoryRepository,
  CourseQueryOptions,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProgressRepository,
  TopicRepository,
} from '../repositories';

export interface SyllabusTopicNode {
  topic: Topic;
  lessons: Lesson[];
}

export interface SyllabusModuleNode {
  module: CourseModule;
  topics: SyllabusTopicNode[];
}

export interface FlatSyllabusLesson {
  lesson: Lesson;
  module: CourseModule;
  topic: Topic;
  orderIndex: number;
}

export interface CourseSyllabus {
  modules: SyllabusModuleNode[];
  flatLessons: FlatSyllabusLesson[];
  totalModules: number;
  totalLessons: number;
}

export interface PopulatedCourse {
  course: Course;
  moduleCount: number;
  lessonCount: number;
}

export interface PopulatedCategory {
  category: Category;
  courseCount: number;
}

@Injectable({ providedIn: 'root' })
export class CourseCatalogService {
  private readonly categories = inject(CategoryRepository);
  private readonly courses = inject(CourseRepository);
  private readonly modules = inject(ModuleRepository);
  private readonly topics = inject(TopicRepository);
  private readonly lessons = inject(LessonRepository);
  private readonly progress = inject(ProgressRepository);
  private readonly bookmarks = inject(BookmarkRepository);
  private readonly auth = inject(AuthService);
  private readonly offlineCache = inject(OfflineCacheService);

  listPublishedCategories(): Observable<Category[]> {
    return this.categories.listCategories('published');
  }

  listPublishedCourses(options: Omit<CourseQueryOptions, 'status'> = {}): Observable<Course[]> {
    return this.courses.listCourses({ ...options, status: 'published' });
  }

  /** Returns only published courses that contain at least one published lesson. */
  listPopulatedCourses(
    options: Omit<CourseQueryOptions, 'status'> = {},
  ): Observable<PopulatedCourse[]> {
    return this.listPublishedCourses(options).pipe(
      switchMap((courses) => {
        if (courses.length === 0) {
          return of([]);
        }
        const checks = courses.map((course) =>
          this.loadCourseSyllabus(course.id).pipe(
            map(
              (syllabus): PopulatedCourse => ({
                course,
                moduleCount: syllabus.totalModules,
                lessonCount: syllabus.totalLessons,
              }),
            ),
            catchError(() => of(null)),
          ),
        );
        return combineLatest(checks).pipe(
          map((items) =>
            items.filter(
              (item): item is PopulatedCourse => item !== null && item.lessonCount > 0,
            ),
          ),
        );
      }),
    );
  }

  /** Returns only published categories that contain at least one populated course. */
  listPopulatedCategories(): Observable<PopulatedCategory[]> {
    return combineLatest([this.listPublishedCategories(), this.listPopulatedCourses()]).pipe(
      map(([categories, populatedCourses]) => {
        const countsByCategory = new Map<string, number>();
        for (const item of populatedCourses) {
          const cid = item.course.categoryId;
          countsByCategory.set(cid, (countsByCategory.get(cid) ?? 0) + 1);
        }
        return categories
          .map((category) => ({
            category,
            courseCount: countsByCategory.get(category.id) ?? 0,
          }))
          .filter((entry) => entry.courseCount > 0);
      }),
    );
  }

  getPublishedCourseBySlug(slug: string): Observable<Course | null> {
    return this.courses.getBySlug(slug);
  }

  loadCourseSyllabus(courseId: string): Observable<CourseSyllabus> {
    return this.modules.listByCourse(courseId, 'published').pipe(
      switchMap((modules) => {
        if (modules.length === 0) {
          return of({
            modules: [],
            flatLessons: [],
            totalModules: 0,
            totalLessons: 0,
          });
        }

        const moduleStreams = modules.map((mod) =>
          this.topics.listByModule(mod.id, 'published').pipe(
            switchMap((topics) => {
              if (topics.length === 0) {
                return of({ module: mod, topics: [] as SyllabusTopicNode[] });
              }
              const topicStreams = topics.map((topic) =>
                this.lessons.listByTopic(topic.id, 'published').pipe(
                  map((lessons) => ({ topic, lessons })),
                ),
              );
              return combineLatest(topicStreams).pipe(
                map((topicNodes) => ({ module: mod, topics: topicNodes })),
              );
            }),
          ),
        );

        return combineLatest(moduleStreams).pipe(
          map((moduleNodes) => {
            const flatLessons: FlatSyllabusLesson[] = [];
            for (const modNode of moduleNodes) {
              for (const topicNode of modNode.topics) {
                for (const lesson of topicNode.lessons) {
                  flatLessons.push({
                    lesson,
                    module: modNode.module,
                    topic: topicNode.topic,
                    orderIndex: flatLessons.length,
                  });
                }
              }
            }
            return {
              modules: moduleNodes,
              flatLessons,
              totalModules: moduleNodes.length,
              totalLessons: flatLessons.length,
            };
          }),
          tap((syllabus) => {
            if (syllabus.totalLessons > 0) {
              this.offlineCache.set(`syllabus:${courseId}`, syllabus);
            }
          }),
        );
      }),
    );
  }

  getCachedSyllabus(courseId: string): CourseSyllabus | null {
    return this.offlineCache.get<CourseSyllabus>(`syllabus:${courseId}`);
  }

  watchMyEnrollments(): Observable<UserEnrollment[]> {
    const user = this.auth.currentUser();
    if (!user) {
      return of([]);
    }
    return this.progress.listEnrollments(user.uid);
  }

  watchMyCourseProgress(courseId: string): Observable<UserProgress[]> {
    const user = this.auth.currentUser();
    if (!user) {
      return of([]);
    }
    return this.progress.listCourseProgress(user.uid, courseId);
  }

  watchMyBookmarks(): Observable<Bookmark[]> {
    const user = this.auth.currentUser();
    if (!user) {
      return of([]);
    }
    return this.bookmarks.listByUser(user.uid);
  }

  async enrollInCourse(courseId: string): Promise<UserEnrollment> {
    const user = this.auth.currentUser();
    if (!user) {
      throw new Error('Sign in to enroll in this course.');
    }
    return this.progress.enroll(user.uid, courseId);
  }

  async markLessonCompleted(lesson: Lesson): Promise<UserProgress> {
    const user = this.auth.currentUser();
    if (!user) {
      throw new Error('Sign in to save lesson progress.');
    }
    return this.progress.markLessonProgress({
      id: `${user.uid}_${lesson.id}`,
      userId: user.uid,
      courseId: lesson.courseId,
      moduleId: lesson.moduleId,
      topicId: lesson.topicId,
      lessonId: lesson.id,
      completionStatus: 'completed',
      lastAccessedAt: new Date().toISOString(),
    });
  }

  async toggleLessonBookmark(lessonId: string): Promise<boolean> {
    const user = this.auth.currentUser();
    if (!user) {
      throw new Error('Sign in to bookmark lessons.');
    }
    return this.bookmarks.toggle(user.uid, 'lesson', lessonId);
  }
}
