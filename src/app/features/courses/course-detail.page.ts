import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../../core/auth';
import {
  CourseCatalogService,
  CourseSyllabus,
  SyllabusModuleNode,
} from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

const EMPTY_SYLLABUS: CourseSyllabus = {
  modules: [],
  flatLessons: [],
  totalModules: 0,
  totalLessons: 0,
};

type RoadmapFilter = 'all' | 'pending' | 'completed';

@Component({
  selector: 'av-course-detail-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        @if (loading()) {
          <div class="av-skeleton-grid">
            <div class="av-skeleton-card"></div>
            <div class="av-skeleton-card"></div>
          </div>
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
              <div class="av-hero-top">
                <a routerLink="/courses" class="av-back-link">
                  ← All Courses
                </a>
                <div class="av-badges">
                  <span [class]="'av-pill av-pill-' + course()!.difficulty">
                    {{ course()!.difficulty }}
                  </span>
                  <span class="av-pill">
                    <ion-icon name="time-outline" aria-hidden="true"></ion-icon>
                    {{ formattedCourseDuration() }}
                  </span>
                  <span class="av-pill">{{ syllabus().totalModules }} Modules</span>
                  <span class="av-pill">{{ syllabus().totalLessons }} Lessons</span>
                </div>
              </div>

              <div class="av-hero-grid">
                <div class="av-hero-copy">
                  <h1>{{ course()!.title }}</h1>
                  <p class="av-desc">{{ course()!.description }}</p>

                  @if (course()!.author) {
                    <p class="av-author-line">
                      <ion-icon name="school-outline" aria-hidden="true"></ion-icon>
                      Curated by {{ course()!.author }}
                    </p>
                  }

                  <div class="av-actions">
                    @if (nextLessonId()) {
                      <ion-button (click)="startOrContinue()" class="av-start-btn">
                        <ion-icon slot="start" name="play-circle-outline"></ion-icon>
                        {{ completedLessonIds().size > 0 ? 'Continue Learning' : 'Start Learning Now' }}
                        <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                      </ion-button>
                    }
                    @if (auth.isAuthenticated() && !isEnrolled()) {
                      <ion-button fill="outline" (click)="enroll()">Enroll Free</ion-button>
                    } @else if (isEnrolled()) {
                      <span class="av-pill av-pill-success">
                        <ion-icon name="checkmark-circle-outline" aria-hidden="true"></ion-icon>
                        Enrolled
                      </span>
                    }
                  </div>

                  @if (actionError()) {
                    <p class="av-error">{{ actionError() }}</p>
                  }
                </div>

                @if (syllabus().totalLessons > 0) {
                  <aside class="av-progress-card">
                    <div class="av-progress-head">
                      <span class="av-progress-label">Course Mastery</span>
                      <strong>{{ progressPercent() }}%</strong>
                    </div>
                    <div class="av-progress-bar">
                      <div class="av-progress-fill" [style.width.%]="progressPercent()"></div>
                    </div>
                    <div class="av-progress-stats">
                      <span>{{ completedLessonIds().size }} completed</span>
                      <span>{{ syllabus().totalLessons - completedLessonIds().size }} left</span>
                    </div>
                  </aside>
                }
              </div>
            </header>

            @if (course()!.learningOutcomes.length > 0 || course()!.prerequisites.length > 0) {
              <div class="av-info-grid">
                @if (course()!.learningOutcomes.length > 0) {
                  <section class="av-card av-info-panel">
                    <h2>
                      <ion-icon name="sparkles-outline" aria-hidden="true"></ion-icon>
                      What You Will Learn
                    </h2>
                    <ul class="av-clean-list">
                      @for (item of course()!.learningOutcomes; track $index) {
                        <li>{{ item }}</li>
                      }
                    </ul>
                  </section>
                }

                @if (course()!.prerequisites.length > 0) {
                  <section class="av-card av-info-panel">
                    <h2>
                      <ion-icon name="compass-outline" aria-hidden="true"></ion-icon>
                      Prerequisites
                    </h2>
                    <ul class="av-clean-list">
                      @for (item of course()!.prerequisites; track $index) {
                        <li>{{ item }}</li>
                      }
                    </ul>
                  </section>
                }
              </div>
            }

            <section class="av-card av-syllabus" aria-label="Course Learning Path and Syllabus">
              <div class="av-syllabus-header">
                <div>
                  <h2>Interactive Learning Roadmap</h2>
                  <p class="av-muted">
                    Follow each module in order — read structured guides, run live visualizations, and mark lessons complete.
                  </p>
                </div>

                <div class="av-roadmap-controls">
                  <div class="av-search-wrap">
                    <ion-icon name="search-outline" aria-hidden="true"></ion-icon>
                    <input
                      type="search"
                      [value]="searchQuery()"
                      (input)="onSearchInput($event)"
                      placeholder="Filter modules, topics, or lessons..."
                      aria-label="Filter syllabus topics"
                    />
                  </div>

                  <div class="av-filter-group">
                    <button
                      type="button"
                      class="av-chip-btn"
                      [class.av-chip-active]="statusFilter() === 'all'"
                      (click)="statusFilter.set('all')"
                    >
                      All ({{ syllabus().totalModules }})
                    </button>
                    <button
                      type="button"
                      class="av-chip-btn"
                      [class.av-chip-active]="statusFilter() === 'pending'"
                      (click)="statusFilter.set('pending')"
                    >
                      To Do
                    </button>
                    <button
                      type="button"
                      class="av-chip-btn"
                      [class.av-chip-active]="statusFilter() === 'completed'"
                      (click)="statusFilter.set('completed')"
                    >
                      Done
                    </button>
                    <button type="button" class="av-chip-btn" (click)="toggleExpandAll()">
                      {{ allExpanded() ? 'Collapse All' : 'Expand All' }}
                    </button>
                  </div>
                </div>
              </div>

              @if (filteredModules().length === 0) {
                <p class="av-empty-filter">
                  No modules or topics match "{{ searchQuery() }}". Try clearing your filter.
                </p>
              } @else {
                <div class="av-roadmap-list">
                  @for (entry of filteredModules(); track entry.node.module.id) {
                    <div
                      class="av-module-card"
                      [class.av-module-complete]="entry.completedCount === entry.totalCount && entry.totalCount > 0"
                    >
                      <button
                        type="button"
                        class="av-module-trigger"
                        [attr.aria-expanded]="isModuleExpanded(entry.node.module.id)"
                        (click)="toggleModule(entry.node.module.id)"
                      >
                        <span class="av-mod-index" aria-hidden="true">
                          @if (entry.completedCount === entry.totalCount && entry.totalCount > 0) {
                            <ion-icon name="checkmark-circle-outline"></ion-icon>
                          } @else {
                            {{ entry.indexLabel }}
                          }
                        </span>

                        <div class="av-mod-summary">
                          <div class="av-mod-title-row">
                            <h3>{{ entry.node.module.title }}</h3>
                            <div class="av-mod-meta-pills">
                              <span class="av-mini-pill">
                                {{ entry.node.topics.length }} {{ entry.node.topics.length === 1 ? 'topic' : 'topics' }}
                              </span>
                              <span class="av-mini-pill">
                                {{ entry.totalCount }} {{ entry.totalCount === 1 ? 'lesson' : 'lessons' }}
                              </span>
                              <span class="av-mini-pill">{{ entry.totalMinutes }} min</span>
                            </div>
                          </div>

                          @if (entry.node.module.description) {
                            <p class="av-mod-desc">{{ entry.node.module.description }}</p>
                          }

                          @if (entry.totalCount > 0) {
                            <div class="av-mod-progress-row">
                              <div class="av-mini-bar">
                                <div
                                  class="av-mini-fill"
                                  [style.width.%]="(entry.completedCount / entry.totalCount) * 100"
                                ></div>
                              </div>
                              <span class="av-mod-pct">
                                {{ entry.completedCount }}/{{ entry.totalCount }}
                              </span>
                            </div>
                          }
                        </div>

                        <ion-icon
                          class="av-chevron"
                          [name]="isModuleExpanded(entry.node.module.id) ? 'chevron-down-outline' : 'chevron-forward-outline'"
                          aria-hidden="true"
                        ></ion-icon>
                      </button>

                      @if (isModuleExpanded(entry.node.module.id)) {
                        <div class="av-module-body">
                          @for (topicNode of entry.node.topics; track topicNode.topic.id) {
                            <div class="av-topic-block">
                              <div class="av-topic-header">
                                <h4>{{ topicNode.topic.title }}</h4>
                                @if (topicNode.topic.description) {
                                  <p class="av-topic-desc">{{ topicNode.topic.description }}</p>
                                }
                              </div>

                              <ul class="av-lesson-list">
                                @for (lesson of topicNode.lessons; track lesson.id; let lIdx = $index) {
                                  <li>
                                    <a
                                      [routerLink]="['/courses', course()!.slug, 'learn', lesson.id]"
                                      class="av-lesson-link"
                                      [class.av-lesson-done]="completedLessonIds().has(lesson.id)"
                                      [class.av-lesson-next]="lesson.id === nextLessonId()"
                                    >
                                      <div class="av-lesson-left">
                                        <span class="av-lesson-status-icon" aria-hidden="true">
                                          @if (completedLessonIds().has(lesson.id)) {
                                            <ion-icon name="checkmark-circle-outline" class="av-done-icon"></ion-icon>
                                          } @else {
                                            <ion-icon name="play-circle-outline" class="av-play-icon"></ion-icon>
                                          }
                                        </span>

                                        <div class="av-lesson-text">
                                          <div class="av-lesson-title-line">
                                            <strong>{{ lesson.title }}</strong>
                                            @if (lesson.id === nextLessonId() && !completedLessonIds().has(lesson.id)) {
                                              <span class="av-up-next-badge">Up Next</span>
                                            }
                                          </div>
                                          @if (lesson.description) {
                                            <span class="av-lesson-sub">{{ lesson.description }}</span>
                                          }
                                        </div>
                                      </div>

                                      <div class="av-lesson-right">
                                        <span class="av-mini-pill">
                                          <ion-icon name="time-outline" aria-hidden="true"></ion-icon>
                                          {{ lesson.estimatedMinutes }} min
                                        </span>
                                        <span class="av-open-cue">Open →</span>
                                      </div>
                                    </a>
                                  </li>
                                }
                              </ul>
                            </div>
                          }
                        </div>
                      }
                    </div>
                  }
                </div>
              }
            </section>
          </article>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-course-detail,
    .av-syllabus,
    .av-roadmap-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-width: 0;
    }

    .av-hero {
      background: var(--av-gradient-hero), var(--av-bg-card);
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }

    .av-hero-top,
    .av-roadmap-controls,
    .av-mod-title-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.65rem;
    }

    .av-roadmap-controls .av-search-wrap {
      flex: 1 1 260px;
    }

    .av-back-link,
    .av-open-cue {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--ion-color-primary-tint);
      text-decoration: none;
    }

    .av-badges,
    .av-filter-group,
    .av-mod-meta-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .av-hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.6fr) minmax(240px, 1fr);
      gap: 1.15rem;
      align-items: end;
    }

    .av-hero h1 {
      margin: 0 0 0.45rem;
      font-size: clamp(1.45rem, 3vw, 2.15rem);
      letter-spacing: -0.025em;
      line-height: 1.18;
    }

    .av-desc,
    .av-clean-list {
      margin: 0;
      line-height: 1.55;
      color: var(--av-text-secondary);
    }

    .av-author-line {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin: 0.6rem 0 0;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--av-text-secondary);
    }

    .av-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.7rem;
      margin-top: 1rem;
    }

    .av-progress-card {
      padding: 0.95rem 1.05rem;
      border-radius: 14px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .av-progress-head,
    .av-progress-stats {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 0.84rem;
      color: var(--av-text-secondary);
    }

    .av-progress-head strong {
      font-size: 1.2rem;
      color: var(--ion-color-primary-tint);
    }

    .av-info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .av-info-panel h2 {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      margin: 0 0 0.6rem;
      font-size: 1.05rem;
    }

    .av-info-panel h2 ion-icon {
      color: var(--ion-color-primary-tint);
    }

    .av-clean-list {
      padding-left: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .av-syllabus-header {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .av-syllabus-header h2,
    .av-mod-title-row h3,
    .av-topic-header h4 {
      margin: 0;
    }

    .av-muted,
    .av-mod-desc,
    .av-topic-desc,
    .av-lesson-sub {
      color: var(--av-text-secondary);
      font-size: 0.86rem;
      margin: 0.2rem 0 0;
      line-height: 1.45;
    }

    .av-module-card {
      border: 1px solid var(--av-border-subtle);
      border-radius: 14px;
      background: var(--av-bg-surface);
      overflow: hidden;
    }

    .av-module-complete,
    .av-lesson-done {
      border-color: rgba(16, 185, 129, 0.4);
    }

    .av-module-trigger {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: 0.8rem;
      padding: 0.95rem 1rem;
      border: none;
      background: transparent;
      color: inherit;
      text-align: left;
      cursor: pointer;
    }

    .av-mod-index {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary-tint);
      font-size: 0.84rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .av-module-complete .av-mod-index,
    .av-done-icon {
      color: var(--ion-color-success);
    }

    .av-mod-summary,
    .av-lesson-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .av-mod-progress-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.25rem;
    }

    .av-mini-bar {
      flex: 1;
      max-width: 170px;
      height: 5px;
      border-radius: 999px;
      background: var(--av-border-subtle);
      overflow: hidden;
    }

    .av-mini-fill {
      height: 100%;
      background: var(--av-gradient-brand);
    }

    .av-mod-pct {
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--av-text-secondary);
    }

    .av-chevron {
      font-size: 1.15rem;
      color: var(--av-text-secondary);
      flex-shrink: 0;
      margin-top: 0.3rem;
    }

    .av-module-body {
      padding: 0.25rem 1rem 1rem;
      border-top: 1px solid var(--av-border-subtle);
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }

    .av-topic-header h4 {
      font-size: 0.92rem;
      color: var(--ion-color-primary-tint);
      margin-top: 0.4rem;
    }

    .av-lesson-list {
      list-style: none;
      padding: 0;
      margin: 0.45rem 0 0;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .av-lesson-link {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.65rem;
      padding: 0.72rem 0.9rem;
      border-radius: 12px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: inherit;
      text-decoration: none;
      transition: border-color 150ms ease, transform 150ms ease;
    }

    .av-lesson-link:hover {
      border-color: var(--ion-color-primary);
      transform: translateX(3px);
    }

    .av-lesson-next {
      border-color: rgba(79, 70, 229, 0.45);
      background: rgba(79, 70, 229, 0.06);
    }

    .av-lesson-left {
      display: flex;
      align-items: flex-start;
      gap: 0.6rem;
      flex: 1 1 250px;
      min-width: 0;
    }

    .av-lesson-status-icon {
      font-size: 1.25rem;
      color: var(--ion-color-primary-tint);
      flex-shrink: 0;
    }

    .av-lesson-title-line,
    .av-lesson-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
    }

    .av-up-next-badge {
      font-size: 0.66rem;
      font-weight: 800;
      text-transform: uppercase;
      padding: 0.12rem 0.45rem;
      border-radius: 999px;
      background: var(--av-gradient-brand);
      color: #ffffff;
    }

    .av-empty-filter {
      text-align: center;
      padding: 1rem;
      color: var(--av-text-secondary);
    }

    .av-error {
      color: var(--ion-color-danger);
    }

    .av-mt {
      margin-top: 1rem;
    }

    @media (max-width: 760px) {
      .av-hero-grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .av-module-trigger,
      .av-module-body {
        padding-inline: 0.8rem;
      }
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
  protected readonly searchQuery = signal('');
  protected readonly statusFilter = signal<RoadmapFilter>('all');
  private readonly toggledModules = signal<Record<string, boolean>>({});
  private readonly forceExpandAll = signal<boolean | null>(null);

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

  protected readonly progressPercent = computed(() => {
    const total = this.syllabus().totalLessons;
    if (total === 0) return 0;
    return Math.round((this.completedLessonIds().size / total) * 100);
  });

  protected readonly formattedCourseDuration = computed(() => {
    const mins = this.course()?.estimatedMinutes ?? 0;
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`;
  });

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

  private readonly defaultExpandedModuleIds = computed(() => {
    const mods = this.syllabus().modules;
    const ids = new Set<string>();
    if (mods.length > 0) ids.add(mods[0].module.id);
    if (mods.length > 1) ids.add(mods[1].module.id);
    const nextId = this.nextLessonId();
    if (nextId) {
      const nextMod = this.syllabus().flatLessons.find((l) => l.lesson.id === nextId)?.module.id;
      if (nextMod) ids.add(nextMod);
    }
    return ids;
  });

  protected readonly filteredModules = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const filter = this.statusFilter();
    const completed = this.completedLessonIds();

    const decorated = this.syllabus().modules.map((node, index) => {
      const allLessons = node.topics.flatMap((t) => t.lessons);
      const completedCount = allLessons.filter((l) => completed.has(l.id)).length;
      const totalCount = allLessons.length;
      const totalMinutes = allLessons.reduce((sum, l) => sum + (l.estimatedMinutes || 0), 0);
      return {
        node,
        indexLabel: String(index + 1).padStart(2, '0'),
        completedCount,
        totalCount,
        totalMinutes,
      };
    });

    return decorated.filter((item) => {
      const isComplete = item.totalCount > 0 && item.completedCount === item.totalCount;
      if (filter === 'completed' && !isComplete) return false;
      if (filter === 'pending' && isComplete) return false;

      if (!query) return true;
      const haystacks = [
        item.node.module.title,
        item.node.module.description ?? '',
        ...item.node.topics.flatMap((t) => [
          t.topic.title,
          t.topic.description ?? '',
          ...t.lessons.map((l) => `${l.title} ${l.description ?? ''}`),
        ]),
      ];
      return haystacks.some((h) => h.toLowerCase().includes(query));
    });
  });

  protected readonly allExpanded = computed(() => {
    const forced = this.forceExpandAll();
    if (forced !== null) return forced;
    const mods = this.filteredModules();
    return mods.length > 0 && mods.every((m) => this.isModuleExpanded(m.node.module.id));
  });

  protected isModuleExpanded(moduleId: string): boolean {
    if (this.searchQuery().trim().length > 0) return true;
    const overrides = this.toggledModules();
    if (moduleId in overrides) return overrides[moduleId];
    const forced = this.forceExpandAll();
    if (forced !== null) return forced;
    return this.defaultExpandedModuleIds().has(moduleId);
  }

  protected toggleModule(moduleId: string): void {
    const current = this.isModuleExpanded(moduleId);
    this.toggledModules.update((mapVal) => ({
      ...mapVal,
      [moduleId]: !current,
    }));
  }

  protected toggleExpandAll(): void {
    const next = !this.allExpanded();
    this.forceExpandAll.set(next);
    this.toggledModules.set({});
  }

  protected onSearchInput(event: Event): void {
    const val = (event.target as HTMLInputElement | null)?.value ?? '';
    this.searchQuery.set(val);
  }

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
