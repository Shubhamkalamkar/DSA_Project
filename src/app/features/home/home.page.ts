import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import {
  CourseCatalogService,
  PopulatedCategory,
  PopulatedCourse,
} from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-home-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-home">
        <section class="av-hero av-card">
          <div class="av-hero-main">
            <span class="av-pill">
              <ion-icon name="sparkles-outline" aria-hidden="true"></ion-icon>
              Dynamic Multi-Course Learning Engine
            </span>
            <h1>Understand Concepts. Visualize Systems. Master Interviews.</h1>
            <p class="av-hero-copy">
              Structured technical roadmaps, interactive step-by-step algorithm traces,
              System Design request-flow simulators, and hands-on interview practice.
            </p>
            <div class="av-hero-actions">
              <ion-button routerLink="/courses">
                <ion-icon slot="start" name="library-outline"></ion-icon>
                Explore Courses
              </ion-button>
              <ion-button fill="outline" routerLink="/visualizations">
                <ion-icon slot="start" name="pulse-outline"></ion-icon>
                Open Visualizer
              </ion-button>
              @if (auth.canAccessAdmin()) {
                <ion-button fill="clear" routerLink="/admin">
                  <ion-icon slot="start" name="construct-outline"></ion-icon>
                  Admin CMS
                </ion-button>
              }
            </div>
          </div>

          <div class="av-hero-stats" aria-label="Platform overview">
            <div class="av-mini-stat">
              <span class="av-mini-num">{{ populatedCourses().length }}</span>
              <span class="av-mini-label">Active Courses</span>
            </div>
            <div class="av-mini-stat">
              <span class="av-mini-num">{{ populatedCategories().length }}</span>
              <span class="av-mini-label">Curated Tracks</span>
            </div>
            <div class="av-mini-stat">
              <span class="av-mini-num">{{ totalLessonCount() }}</span>
              <span class="av-mini-label">Interactive Lessons</span>
            </div>
          </div>
        </section>

        @if (enrolledCourses().length > 0) {
          <section>
            <div class="av-section-head">
              <h2>Continue Learning</h2>
              <a routerLink="/progress">View progress</a>
            </div>
            <div class="av-grid">
              @for (item of enrolledCourses(); track item.course.id) {
                <article class="av-card av-card-interactive av-course-card">
                  <div class="av-card-top">
                    <span class="av-pill av-pill-success">Enrolled</span>
                    <span class="av-meta-text">{{ item.lessonCount }} lessons</span>
                  </div>
                  <h3>{{ item.course.title }}</h3>
                  <p class="av-card-desc">
                    {{ item.course.shortDescription || item.course.description }}
                  </p>
                  <ion-button size="small" [routerLink]="['/courses', item.course.slug, 'learn']">
                    Resume
                    <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                  </ion-button>
                </article>
              }
            </div>
          </section>
        }

        <section>
          <div class="av-section-head">
            <h2>Featured Courses</h2>
            <a routerLink="/courses">All courses</a>
          </div>

          @if (featuredCourses().length === 0) {
            <av-empty-state
              icon="cloud-outline"
              title="Courses Coming Soon"
              message="Published courses with active lessons will appear here automatically."
            />
          } @else {
            <div class="av-grid">
              @for (item of featuredCourses(); track item.course.id) {
                <article class="av-card av-card-interactive av-course-card">
                  <div class="av-card-top">
                    <span [class]="'av-pill av-pill-' + item.course.difficulty">
                      {{ item.course.difficulty }}
                    </span>
                    <span class="av-meta-text">
                      {{ item.moduleCount }} modules · {{ item.lessonCount }} lessons
                    </span>
                  </div>
                  <h3>{{ item.course.title }}</h3>
                  <p class="av-card-desc">
                    {{ item.course.shortDescription || item.course.description }}
                  </p>
                  <div class="av-card-bottom">
                    <span class="av-duration">
                      <ion-icon name="time-outline" aria-hidden="true"></ion-icon>
                      {{ item.course.estimatedMinutes }} min
                    </span>
                    <ion-button size="small" [routerLink]="['/courses', item.course.slug]">
                      Explore
                      <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                    </ion-button>
                  </div>
                </article>
              }
            </div>
          }
        </section>

        @if (populatedCategories().length > 0) {
          <section>
            <div class="av-section-head">
              <h2>Active Categories</h2>
              <a routerLink="/categories">View all</a>
            </div>
            <div class="av-grid">
              @for (entry of populatedCategories(); track entry.category.id) {
                <a
                  class="av-card av-card-interactive av-cat-tile"
                  [routerLink]="['/courses']"
                  [queryParams]="{ category: entry.category.id }"
                >
                  <div class="av-icon-badge av-icon-badge-accent">
                    <ion-icon [name]="entry.category.icon || 'layers-outline'" aria-hidden="true"></ion-icon>
                  </div>
                  <div class="av-cat-info">
                    <div class="av-cat-title-row">
                      <h3>{{ entry.category.name }}</h3>
                      <span class="av-pill">{{ entry.courseCount }} course{{ entry.courseCount > 1 ? 's' : '' }}</span>
                    </div>
                    <p>{{ entry.category.description }}</p>
                  </div>
                </a>
              }
            </div>
          </section>
        }

        <section class="av-pillars" aria-label="Core platform pillars">
          <article class="av-card av-pillar-card">
            <div class="av-icon-badge">
              <ion-icon name="book-outline" aria-hidden="true"></ion-icon>
            </div>
            <h3>LEARN</h3>
            <p>
              Dynamic, versioned courses, modules, topics, and block-based lessons delivered
              directly from the CMS.
            </p>
          </article>

          <article class="av-card av-pillar-card">
            <div class="av-icon-badge av-icon-badge-accent">
              <ion-icon name="pulse-outline" aria-hidden="true"></ion-icon>
            </div>
            <h3>VISUALIZE</h3>
            <p>
              Reusable step-event DSA renderers and interactive node-and-edge System Design
              architecture simulators.
            </p>
          </article>

          <article class="av-card av-pillar-card">
            <div class="av-icon-badge">
              <ion-icon name="code-slash-outline" aria-hidden="true"></ion-icon>
            </div>
            <h3>PRACTICE</h3>
            <p>
              Coding problems, multi-language starter templates, and knowledge-check quizzes
              tracked against stable IDs.
            </p>
          </article>
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-home {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .av-hero {
      background: var(--av-gradient-hero), var(--av-bg-card);
      padding: clamp(1.5rem, 3vw, 2.5rem);
      display: grid;
      grid-template-columns: minmax(0, 1.6fr) minmax(220px, 0.9fr);
      gap: 1.5rem;
      align-items: center;
    }

    .av-hero h1 {
      margin: 0.75rem 0;
      font-size: clamp(1.65rem, 3.2vw, 2.45rem);
      line-height: 1.15;
      letter-spacing: -0.025em;
    }

    .av-hero-copy {
      margin: 0 0 1.4rem;
      max-width: 60ch;
      color: var(--av-text-secondary);
      line-height: 1.65;
    }

    .av-hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .av-hero-stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.75rem;
    }

    .av-mini-stat {
      padding: 1rem 0.75rem;
      border-radius: 14px;
      border: 1px solid var(--av-border-subtle);
      background: rgba(79, 70, 229, 0.06);
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .av-mini-num {
      font-size: 1.55rem;
      font-weight: 800;
      color: var(--ion-color-primary-tint);
    }

    .av-mini-label {
      font-size: 0.76rem;
      color: var(--av-text-secondary);
      font-weight: 600;
    }

    .av-section-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.9rem;
    }

    .av-section-head h2 {
      margin: 0;
      font-size: 1.25rem;
      letter-spacing: -0.015em;
    }

    .av-section-head a {
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--ion-color-primary-tint);
    }

    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1rem;
    }

    .av-course-card {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .av-course-card h3 {
      margin: 0.15rem 0 0;
      font-size: 1.15rem;
    }

    .av-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }

    .av-meta-text {
      font-size: 0.8rem;
      color: var(--av-text-secondary);
      font-weight: 500;
    }

    .av-card-desc {
      margin: 0;
      color: var(--av-text-secondary);
      line-height: 1.55;
      flex: 1;
    }

    .av-card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 0.4rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--av-border-subtle);
    }

    .av-duration {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.82rem;
      color: var(--av-text-secondary);
    }

    .av-cat-tile {
      display: flex;
      gap: 0.9rem;
      align-items: flex-start;
      text-decoration: none;
      color: inherit;
    }

    .av-cat-info {
      flex: 1;
      min-width: 0;
    }

    .av-cat-title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }

    .av-cat-title-row h3 {
      margin: 0;
      font-size: 1.02rem;
    }

    .av-cat-info p {
      margin: 0.35rem 0 0;
      font-size: 0.88rem;
      color: var(--av-text-secondary);
      line-height: 1.5;
    }

    .av-pillars {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }

    .av-pillar-card {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .av-pillar-card h3 {
      margin: 0.2rem 0 0;
      font-size: 1.02rem;
      letter-spacing: 0.03em;
    }

    .av-pillar-card p {
      margin: 0;
      color: var(--av-text-secondary);
      font-size: 0.92rem;
      line-height: 1.55;
    }

    @media (max-width: 840px) {
      .av-hero {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class HomePage {
  private readonly catalog = inject(CourseCatalogService);
  protected readonly auth = inject(AuthService);

  protected readonly populatedCategories = toSignal(
    this.catalog.listPopulatedCategories().pipe(catchError(() => of([] as PopulatedCategory[]))),
    { initialValue: [] as PopulatedCategory[] },
  );

  protected readonly populatedCourses = toSignal(
    this.catalog.listPopulatedCourses().pipe(catchError(() => of([] as PopulatedCourse[]))),
    { initialValue: [] as PopulatedCourse[] },
  );

  private readonly enrollments = toSignal(
    this.catalog.watchMyEnrollments().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly featuredCourses = computed(() =>
    this.populatedCourses().filter((item) => item.course.featured),
  );

  protected readonly enrolledCourses = computed(() => {
    const enrolledIds = new Set(this.enrollments().map((e) => e.courseId));
    return this.populatedCourses().filter((item) => enrolledIds.has(item.course.id));
  });

  protected readonly totalLessonCount = computed(() =>
    this.populatedCourses().reduce((sum, item) => sum + item.lessonCount, 0),
  );
}
