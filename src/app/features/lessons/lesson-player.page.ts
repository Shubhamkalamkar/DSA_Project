import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { CourseCatalogService, CourseSyllabus } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';
import { ContentBlockRendererComponent } from './content-block-renderer.component';

const EMPTY_SYLLABUS: CourseSyllabus = {
  modules: [],
  flatLessons: [],
  totalModules: 0,
  totalLessons: 0,
};

@Component({
  selector: 'av-lesson-player-page',
  standalone: true,
  imports: [
    RouterLink,
    IonContent,
    IonButton,
    EmptyStateComponent,
    ContentBlockRendererComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        @if (loading()) {
          <p class="av-muted">Loading lesson...</p>
        } @else if (!course() || !activeEntry()) {
          <av-empty-state
            icon="library-outline"
            title="Lesson Unavailable"
            message="This lesson could not be found or is not yet published."
          >
            <ion-button routerLink="/courses" class="av-mt">Back to Courses</ion-button>
          </av-empty-state>
        } @else {
          <div class="av-player-layout">
            <aside
              class="av-sidebar av-card"
              [class.av-sidebar-open]="drawerOpen()"
              aria-label="Course navigation"
            >
              <div class="av-sidebar-header">
                <a [routerLink]="['/courses', course()!.slug]" class="av-course-back">
                  ← {{ course()!.title }}
                </a>
                <button
                  type="button"
                  class="av-drawer-close"
                  (click)="drawerOpen.set(false)"
                >
                  Close
                </button>
              </div>

              <div class="av-progress-summary">
                <span>
                  {{ completedLessonIds().size }} / {{ syllabus().totalLessons }} completed
                </span>
                <div class="av-progress-bar">
                  <div class="av-progress-fill" [style.width.%]="progressPercent()"></div>
                </div>
              </div>

              @for (modNode of syllabus().modules; track modNode.module.id) {
                <div class="av-nav-module">
                  <strong>{{ modNode.module.title }}</strong>
                  @for (topicNode of modNode.topics; track topicNode.topic.id) {
                    <div class="av-nav-topic">
                      <span class="av-nav-topic-title">{{ topicNode.topic.title }}</span>
                      @for (lesson of topicNode.lessons; track lesson.id) {
                        <a
                          [routerLink]="['/courses', course()!.slug, 'learn', lesson.id]"
                          class="av-nav-lesson"
                          [class.av-nav-lesson-active]="lesson.id === activeEntry()!.lesson.id"
                          (click)="drawerOpen.set(false)"
                        >
                          <span>{{ lesson.title }}</span>
                          @if (completedLessonIds().has(lesson.id)) {
                            <span class="av-done-tag">✓</span>
                          }
                        </a>
                      }
                    </div>
                  }
                </div>
              }
            </aside>

            <main class="av-lesson-main">
              <div class="av-mobile-bar">
                <ion-button size="small" fill="outline" (click)="drawerOpen.set(!drawerOpen())">
                  {{ drawerOpen() ? 'Hide Syllabus' : 'Course Syllabus' }}
                </ion-button>
                <span class="av-muted">
                  Lesson {{ activeEntry()!.orderIndex + 1 }} of {{ syllabus().totalLessons }}
                </span>
              </div>

              <header class="av-card av-lesson-header">
                <p class="av-breadcrumb">
                  {{ activeEntry()!.module.title }} · {{ activeEntry()!.topic.title }}
                </p>
                <h1>{{ activeEntry()!.lesson.title }}</h1>
                <p class="av-muted">
                  Estimated reading time: {{ activeEntry()!.lesson.estimatedMinutes }} min
                </p>

                <div class="av-lesson-actions">
                  <ion-button
                    size="small"
                    [color]="isCurrentCompleted() ? 'success' : 'primary'"
                    (click)="markCompleted()"
                  >
                    {{ isCurrentCompleted() ? 'Completed' : 'Mark as Completed' }}
                  </ion-button>

                  <ion-button size="small" fill="outline" (click)="toggleBookmark()">
                    {{ isBookmarked() ? 'Bookmarked' : 'Bookmark' }}
                  </ion-button>
                </div>

                @if (feedbackMessage()) {
                  <p class="av-feedback" role="status">{{ feedbackMessage() }}</p>
                }
              </header>

              <div class="av-blocks">
                @for (block of sortedBlocks(); track block.id) {
                  <av-content-block-renderer [block]="block" />
                }
              </div>

              <nav class="av-prev-next av-card" aria-label="Lesson sequence navigation">
                @if (previousLesson()) {
                  <ion-button
                    fill="outline"
                    [routerLink]="['/courses', course()!.slug, 'learn', previousLesson()!.lesson.id]"
                  >
                    ← {{ previousLesson()!.lesson.title }}
                  </ion-button>
                } @else {
                  <span></span>
                }

                @if (nextLesson()) {
                  <ion-button
                    [routerLink]="['/courses', course()!.slug, 'learn', nextLesson()!.lesson.id]"
                  >
                    {{ nextLesson()!.lesson.title }} →
                  </ion-button>
                }
              </nav>
            </main>
          </div>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-player-layout {
      display: grid;
      grid-template-columns: 290px minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
    }

    .av-sidebar {
      position: sticky;
      top: 1rem;
      max-height: calc(100vh - 96px);
      overflow-y: auto;
    }

    .av-sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .av-course-back {
      font-weight: 700;
      text-decoration: none;
      color: var(--ion-color-primary);
    }

    .av-drawer-close {
      display: none;
      border: 1px solid var(--av-border-subtle);
      background: transparent;
      color: inherit;
      border-radius: 6px;
      padding: 0.2rem 0.5rem;
    }

    .av-progress-summary {
      margin-bottom: 1rem;
      font-size: 0.85rem;
      color: var(--av-text-secondary);
    }

    .av-progress-bar {
      height: 6px;
      margin-top: 0.35rem;
      border-radius: 999px;
      background: var(--av-border-subtle);
      overflow: hidden;
    }

    .av-progress-fill {
      height: 100%;
      background: var(--ion-color-primary);
    }

    .av-nav-module {
      margin-top: 0.85rem;
      font-size: 0.9rem;
    }

    .av-nav-topic {
      margin-top: 0.45rem;
      padding-left: 0.5rem;
    }

    .av-nav-topic-title {
      display: block;
      font-size: 0.8rem;
      color: var(--av-text-secondary);
      margin-bottom: 0.25rem;
    }

    .av-nav-lesson {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.4rem 0.55rem;
      border-radius: 8px;
      text-decoration: none;
      color: inherit;
      font-size: 0.875rem;
    }

    .av-nav-lesson-active {
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary);
      font-weight: 600;
    }

    .av-done-tag {
      color: var(--ion-color-success);
      font-weight: 700;
    }

    .av-lesson-main {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-width: 0;
      max-width: 100%;
    }

    .av-mobile-bar {
      display: none;
      justify-content: space-between;
      align-items: center;
    }

    .av-breadcrumb {
      margin: 0 0 0.35rem;
      font-size: 0.85rem;
      color: var(--ion-color-primary);
      font-weight: 600;
    }

    .av-lesson-header h1 {
      margin: 0 0 0.35rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-lesson-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-top: 0.85rem;
    }

    .av-feedback {
      margin: 0.75rem 0 0;
      font-size: 0.875rem;
      color: var(--ion-color-primary);
    }

    .av-blocks {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-width: 0;
      max-width: 100%;
    }

    .av-prev-next {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .av-mt {
      margin-top: 1rem;
    }

    @media (max-width: 900px) {
      .av-player-layout {
        grid-template-columns: minmax(0, 1fr);
      }

      .av-mobile-bar {
        display: flex;
      }

      .av-sidebar {
        display: none;
        position: static;
        max-height: none;
      }

      .av-sidebar.av-sidebar-open {
        display: block;
      }

      .av-drawer-close {
        display: inline-block;
      }
    }
  `,
})
export class LessonPlayerPage {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CourseCatalogService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly auth = inject(AuthService);

  constructor() {
    const onHardwareBack = (evt: Event): void => {
      if (this.drawerOpen()) {
        this.drawerOpen.set(false);
        evt.preventDefault();
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('av-hardware-back', onHardwareBack);
      this.destroyRef.onDestroy(() => window.removeEventListener('av-hardware-back', onHardwareBack));
    }
  }

  protected readonly loading = signal(true);
  protected readonly drawerOpen = signal(false);
  protected readonly feedbackMessage = signal<string | null>(null);
  private readonly localCompleted = signal<Set<string>>(new Set());
  private readonly localBookmarked = signal<Set<string>>(new Set());

  private readonly state = toSignal(
    this.route.paramMap.pipe(
      map((params) => ({
        slug: params.get('slug') ?? '',
        lessonId: params.get('lessonId'),
      })),
      switchMap(({ slug, lessonId }) => {
        this.loading.set(true);
        this.feedbackMessage.set(null);
        return this.catalog.getPublishedCourseBySlug(slug).pipe(
          switchMap((course) => {
            if (!course) {
              return of({
                course: null,
                syllabus: EMPTY_SYLLABUS,
                lessonId,
                progress: [],
                bookmarks: [],
              });
            }
            return combineLatest([
              this.catalog.loadCourseSyllabus(course.id),
              this.catalog.watchMyCourseProgress(course.id),
              this.catalog.watchMyBookmarks(),
            ]).pipe(
              map(([syllabus, progress, bookmarks]) => ({
                course,
                syllabus,
                lessonId,
                progress,
                bookmarks,
              })),
            );
          }),
          tap(() => this.loading.set(false)),
          catchError(() => {
            this.loading.set(false);
            return of({
              course: null,
              syllabus: EMPTY_SYLLABUS,
              lessonId,
              progress: [],
              bookmarks: [],
            });
          }),
        );
      }),
    ),
    {
      initialValue: {
        course: null,
        syllabus: EMPTY_SYLLABUS,
        lessonId: null as string | null,
        progress: [],
        bookmarks: [],
      },
    },
  );

  protected readonly course = computed(() => this.state().course);
  protected readonly syllabus = computed(() => this.state().syllabus);

  protected readonly activeEntry = computed(() => {
    const flat = this.syllabus().flatLessons;
    if (flat.length === 0) return null;
    const requestedId = this.state().lessonId;
    if (!requestedId) return flat[0];
    return flat.find((item) => item.lesson.id === requestedId) ?? null;
  });

  protected readonly sortedBlocks = computed(() => {
    const entry = this.activeEntry();
    if (!entry) return [];
    return [...entry.lesson.contentBlocks].sort((a, b) => a.order - b.order);
  });

  protected readonly previousLesson = computed(() => {
    const entry = this.activeEntry();
    if (!entry || entry.orderIndex <= 0) return null;
    return this.syllabus().flatLessons[entry.orderIndex - 1] ?? null;
  });

  protected readonly nextLesson = computed(() => {
    const entry = this.activeEntry();
    const flat = this.syllabus().flatLessons;
    if (!entry || entry.orderIndex >= flat.length - 1) return null;
    return flat[entry.orderIndex + 1] ?? null;
  });

  protected readonly completedLessonIds = computed(() => {
    const ids = new Set(
      this.state()
        .progress.filter((p) => p.completionStatus === 'completed')
        .map((p) => p.lessonId),
    );
    for (const id of this.localCompleted()) {
      ids.add(id);
    }
    return ids;
  });

  protected readonly progressPercent = computed(() => {
    const total = this.syllabus().totalLessons;
    if (total === 0) return 0;
    return Math.round((this.completedLessonIds().size / total) * 100);
  });

  protected readonly isCurrentCompleted = computed(() => {
    const entry = this.activeEntry();
    return Boolean(entry && this.completedLessonIds().has(entry.lesson.id));
  });

  protected readonly isBookmarked = computed(() => {
    const entry = this.activeEntry();
    if (!entry) return false;
    return (
      this.localBookmarked().has(entry.lesson.id) ||
      this.state().bookmarks.some(
        (b) => b.contentType === 'lesson' && b.contentId === entry.lesson.id,
      )
    );
  });

  protected async markCompleted(): Promise<void> {
    const entry = this.activeEntry();
    if (!entry) return;

    if (!this.auth.isAuthenticated()) {
      this.feedbackMessage.set('Sign in to save lesson progress across devices.');
      return;
    }

    try {
      await this.catalog.markLessonCompleted(entry.lesson);
      this.localCompleted.update((prev) => new Set(prev).add(entry.lesson.id));
      this.feedbackMessage.set('Lesson marked as completed.');
    } catch (error) {
      this.feedbackMessage.set(
        error instanceof Error ? error.message : 'Unable to save progress.',
      );
    }
  }

  protected async toggleBookmark(): Promise<void> {
    const entry = this.activeEntry();
    if (!entry) return;

    if (!this.auth.isAuthenticated()) {
      this.feedbackMessage.set('Sign in to bookmark lessons.');
      return;
    }

    try {
      const saved = await this.catalog.toggleLessonBookmark(entry.lesson.id);
      this.localBookmarked.update((prev) => {
        const next = new Set(prev);
        if (saved) next.add(entry.lesson.id);
        else next.delete(entry.lesson.id);
        return next;
      });
      this.feedbackMessage.set(saved ? 'Lesson bookmarked.' : 'Bookmark removed.');
    } catch (error) {
      this.feedbackMessage.set(
        error instanceof Error ? error.message : 'Unable to update bookmark.',
      );
    }
  }
}
