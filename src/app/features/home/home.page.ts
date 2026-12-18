import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-home-page',
  standalone: true,
  imports: [
    RouterLink,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-home">
        <section class="av-hero av-card">
          <span class="av-badge">Dynamic Multi-Course Platform</span>
          <h1>Understand Concepts. Visualize Systems. Master Interviews.</h1>
          <p>
            AlgoVista delivers backend-driven courses, schema-based interactive visualizations,
            and interview practice across Web, Android, and iOS.
          </p>
          <div class="av-hero-actions">
            <ion-button routerLink="/courses">
              <ion-icon slot="start" name="library-outline"></ion-icon>
              Browse Courses
            </ion-button>
            <ion-button fill="outline" routerLink="/categories">
              <ion-icon slot="start" name="grid-outline"></ion-icon>
              Explore Categories
            </ion-button>
            @if (auth.canAccessAdmin()) {
              <ion-button fill="outline" routerLink="/admin">
                <ion-icon slot="start" name="construct-outline"></ion-icon>
                Open Admin CMS
              </ion-button>
            }
          </div>
        </section>

        @if (enrolledCourses().length > 0) {
          <section>
            <h2>Continue Learning</h2>
            <div class="av-grid">
              @for (course of enrolledCourses(); track course.id) {
                <ion-card class="av-item-card">
                  <ion-card-header>
                    <ion-card-title>{{ course.title }}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <p>{{ course.shortDescription || course.description }}</p>
                    <ion-button size="small" [routerLink]="['/courses', course.slug, 'learn']">
                      Continue
                    </ion-button>
                  </ion-card-content>
                </ion-card>
              }
            </div>
          </section>
        }

        <section>
          <div class="av-section-head">
            <h2>Featured Courses</h2>
            <a routerLink="/courses">View all</a>
          </div>

          @if (featuredCourses().length === 0) {
            <av-empty-state
              icon="cloud-outline"
              title="No Published Featured Courses Yet"
              message="Publish courses from the Admin CMS (or run CatalogSeedService) to populate Featured Courses dynamically."
            />
          } @else {
            <div class="av-grid">
              @for (course of featuredCourses(); track course.id) {
                <ion-card class="av-item-card">
                  <ion-card-header>
                    <span class="av-pill">{{ course.difficulty }}</span>
                    <ion-card-title>{{ course.title }}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <p>{{ course.shortDescription || course.description }}</p>
                    <ion-button size="small" [routerLink]="['/courses', course.slug]">
                      Explore Course
                    </ion-button>
                  </ion-card-content>
                </ion-card>
              }
            </div>
          }
        </section>

        @if (categories().length > 0) {
          <section>
            <div class="av-section-head">
              <h2>Browse Categories</h2>
              <a routerLink="/categories">All categories</a>
            </div>
            <div class="av-grid">
              @for (cat of categories().slice(0, 6); track cat.id) {
                <ion-card class="av-item-card">
                  <ion-card-header>
                    <ion-card-title>{{ cat.name }}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <p>{{ cat.description }}</p>
                    <ion-button
                      size="small"
                      fill="outline"
                      routerLink="/courses"
                      [queryParams]="{ category: cat.id }"
                    >
                      View Courses
                    </ion-button>
                  </ion-card-content>
                </ion-card>
              }
            </div>
          </section>
        }

        <section class="av-grid" aria-label="Core platform pillars">
          <ion-card class="av-item-card">
            <ion-card-header>
              <ion-card-title>LEARN</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              Dynamic, versioned courses, modules, topics, and block-based lessons managed from the Admin CMS.
            </ion-card-content>
          </ion-card>

          <ion-card class="av-item-card">
            <ion-card-header>
              <ion-card-title>VISUALIZE</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              Reusable event-driven DSA renderers and node-and-edge System Design architecture simulators.
            </ion-card-content>
          </ion-card>

          <ion-card class="av-item-card">
            <ion-card-header>
              <ion-card-title>PRACTICE</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              Quizzes, interview questions, and coding challenges linked to stable content IDs.
            </ion-card-content>
          </ion-card>
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-home {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .av-hero {
      padding: 2rem;
    }

    .av-badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--ion-color-primary);
      margin-bottom: 0.5rem;
    }

    .av-hero h1 {
      margin: 0 0 0.75rem;
      font-size: clamp(1.6rem, 3vw, 2.35rem);
      line-height: 1.2;
    }

    .av-hero p {
      margin: 0 0 1.25rem;
      max-width: 65ch;
      color: var(--av-text-secondary);
      line-height: 1.6;
    }

    .av-hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .av-section-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.75rem;
    }

    .av-section-head h2 {
      margin: 0;
    }

    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
    }

    .av-item-card {
      margin: 0;
      border-radius: var(--av-radius-lg);
      border: 1px solid var(--av-border-subtle);
      box-shadow: none;
    }

    .av-pill {
      display: inline-block;
      width: fit-content;
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
      margin-bottom: 0.4rem;
    }
  `,
})
export class HomePage {
  private readonly catalog = inject(CourseCatalogService);
  protected readonly auth = inject(AuthService);

  protected readonly categories = toSignal(
    this.catalog.listPublishedCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly allPublishedCourses = toSignal(
    this.catalog.listPublishedCourses().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly enrollments = toSignal(
    this.catalog.watchMyEnrollments().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly featuredCourses = computed(() =>
    this.allPublishedCourses().filter((c) => c.featured),
  );

  protected readonly enrolledCourses = computed(() => {
    const enrolledIds = new Set(this.enrollments().map((e) => e.courseId));
    return this.allPublishedCourses().filter((c) => enrolledIds.has(c.id));
  });
}
