import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { CourseCatalogService, CourseSyllabus } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

const EMPTY_SYLLABUS: CourseSyllabus = {
  modules: [],
  flatLessons: [],
  totalModules: 0,
  totalLessons: 0,
};

@Component({
  selector: 'av-course-detail-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        @if (loading()) {
          <p class="av-muted">Loading course details...</p>
        } @else if (!course()) {
          <av-empty-state
            icon="library-outline"
            title="Course Not Found"
            message="This course is either unpublished or unavailable."
          >
            <ion-button routerLink="/courses" class="av-mt">Browse Courses</ion-button>
          </av-empty-state>
        } @else {
          <article class="av-course-detail">
            <header class="av-card av-hero">
              <div class="av-badges">
                <span class="av-pill">{{ course()!.difficulty }}</span>
                <span class="av-pill">{{ course()!.estimatedMinutes }} min</span>
                <span class="av-pill">{{ syllabus().totalModules }} modules</span>
                <span class="av-pill">{{ syllabus().totalLessons }} lessons</span>
                <span class="av-pill">{{ course()!.accessType }}</span>
              </div>

              <h1>{{ course()!.title }}</h1>
              <p class="av-desc">{{ course()!.description }}</p>
              @if (course()!.author) {
                <p class="av-muted">Instructor: {{ course()!.author }}</p>
              }

              <div class="av-actions">
                @if (nextLessonId()) {
                  <ion-button (click)="startOrContinue()">
                    {{ completedLessonIds().size > 0 ? 'Continue Learning' : 'Start Learning' }}
                  </ion-button>
                }
                @if (auth.isAuthenticated() && !isEnrolled()) {
                  <ion-button fill="outline" (click)="enroll()">Enroll in Course</ion-button>
                } @else if (isEnrolled()) {
                  <span class="av-enrolled-badge">Enrolled</span>
                }
              </div>

              @if (actionError()) {
                <p class="av-error">{{ actionError() }}</p>
              }
            </header>

            <div class="av-info-grid">
              @if (course()!.learningOutcomes.length > 0) {
                <section class="av-card">
                  <h2>What You Will Learn</h2>
                  <ul>
                    @for (item of course()!.learningOutcomes; track $index) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                </section>
              }

              @if (course()!.prerequisites.length > 0) {
                <section class="av-card">
                  <h2>Prerequisites</h2>
                  <ul>
                    @for (item of course()!.prerequisites; track $index) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                </section>
              }
            </div>

            <section class="av-card av-syllabus">
              <h2>Course Learning Path & Syllabus</h2>
              @if (syllabus().modules.length === 0) {
                <p class="av-muted">No published modules in this course yet.</p>
              } @else {
                @for (modNode of syllabus().modules; track modNode.module.id) {
                  <div class="av-module-block">
                    <h3>{{ modNode.module.title }}</h3>
                    @if (modNode.module.description) {
                      <p class="av-muted">{{ modNode.module.description }}</p>
                    }

                    @for (topicNode of modNode.topics; track topicNode.topic.id) {
                      <div class="av-topic-block">
                        <h4>{{ topicNode.topic.title }}</h4>
                        <ul class="av-lesson-list">
                          @for (lesson of topicNode.lessons; track lesson.id) {
                            <li>
                              <a
                                [routerLink]="['/courses', course()!.slug, 'learn', lesson.id]"
                                class="av-lesson-link"
                              >
                                <span>
                                  @if (completedLessonIds().has(lesson.id)) {
                                    [Done]
                                  }
                                  {{ lesson.title }}
                                </span>
                                <span class="av-muted">{{ lesson.estimatedMinutes }} min</span>
                              </a>
                            </li>
                          }
                        </ul>
                      </div>
                    }
                  </div>
                }
              }
            </section>
          </article>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-course-detail {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .av-hero h1 {
      margin: 0.5rem 0;
      font-size: clamp(1.5rem, 3vw, 2.2rem);
    }

    .av-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .av-pill {
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      padding: 0.25rem 0.6rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
    }

    .av-desc {
      line-height: 1.6;
      max-width: 72ch;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
      margin-top: 1rem;
    }

    .av-enrolled-badge {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--ion-color-success);
    }

    .av-info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
    }

    .av-module-block {
      padding: 1rem 0;
      border-bottom: 1px solid var(--av-border-subtle);
    }

    .av-module-block:last-child {
      border-bottom: none;
    }

    .av-topic-block {
      margin-left: 1rem;
      margin-top: 0.75rem;
    }

    .av-lesson-list {
      list-style: none;
      padding: 0;
      margin: 0.4rem 0 0;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .av-lesson-link {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      color: inherit;
      text-decoration: none;
    }

    .av-lesson-link:hover {
      border-color: var(--ion-color-primary);
    }

    .av-error {
      color: var(--ion-color-danger);
      margin-top: 0.5rem;
    }

    .av-mt {
      margin-top: 1rem;
    }
  `,
})
export class CourseDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalog = inject(CourseCatalogService);
  protected readonly auth = inject(AuthService);

  protected readonly loading = signal(true);
  protected readonly actionError = signal<string | null>(null);

  private readonly data = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('slug') ?? ''),
      switchMap((slug) => {
        this.loading.set(true);
        return this.catalog.getPublishedCourseBySlug(slug).pipe(
          switchMap((course) => {
            if (!course) {
              return of({
                course: null,
                syllabus: EMPTY_SYLLABUS,
                progress: [],
                enrollments: [],
              });
            }
            return combineLatest([
              this.catalog.loadCourseSyllabus(course.id),
              this.catalog.watchMyCourseProgress(course.id),
              this.catalog.watchMyEnrollments(),
            ]).pipe(
              map(([syllabus, progress, enrollments]) => ({
                course,
                syllabus,
                progress,
                enrollments,
              })),
            );
          }),
          tap(() => this.loading.set(false)),
          catchError(() => {
            this.loading.set(false);
            return of({
              course: null,
              syllabus: EMPTY_SYLLABUS,
              progress: [],
              enrollments: [],
            });
          }),
        );
      }),
    ),
    {
      initialValue: {
        course: null,
        syllabus: EMPTY_SYLLABUS,
        progress: [],
        enrollments: [],
      },
    },
  );

  protected readonly course = computed(() => this.data().course);
  protected readonly syllabus = computed(() => this.data().syllabus);

  protected readonly completedLessonIds = computed(
    () =>
      new Set(
        this.data()
          .progress.filter((p) => p.completionStatus === 'completed')
          .map((p) => p.lessonId),
      ),
  );

  protected readonly isEnrolled = computed(() => {
    const cid = this.course()?.id;
    return Boolean(cid && this.data().enrollments.some((e) => e.courseId === cid));
  });

  protected readonly nextLessonId = computed(() => {
    const flat = this.syllabus().flatLessons;
    if (flat.length === 0) return null;
    const completed = this.completedLessonIds();
    const firstIncomplete = flat.find((item) => !completed.has(item.lesson.id));
    return (firstIncomplete ?? flat[0]).lesson.id;
  });

  protected async enroll(): Promise<void> {
    const course = this.course();
    if (!course) return;
    this.actionError.set(null);
    try {
      await this.catalog.enrollInCourse(course.id);
    } catch (error) {
      this.actionError.set(error instanceof Error ? error.message : 'Unable to enroll.');
    }
  }

  protected async startOrContinue(): Promise<void> {
    const course = this.course();
    const lessonId = this.nextLessonId();
    if (!course || !lessonId) return;

    if (this.auth.isAuthenticated() && !this.isEnrolled()) {
      await this.enroll();
    }
    await this.router.navigate(['/courses', course.slug, 'learn', lessonId]);
  }
}
