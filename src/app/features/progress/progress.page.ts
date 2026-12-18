import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Course, UserProgress } from '../../core/models';
import { ProgressRepository } from '../../core/repositories';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

interface EnrolledCourseProgressView {
  course: Course;
  completedLessons: number;
}

@Component({
  selector: 'av-progress-page',
  standalone: true,
  imports: [
    RouterLink,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-progress-wrap">
        <h1>Learning Progress</h1>
        <p class="av-muted">Your enrolled courses and completed lessons tracked by stable IDs.</p>

        @if (enrolledViews().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No Enrolled Courses Yet"
            message="Enroll in a course and mark lessons completed to track your learning journey here."
          >
            <ion-button routerLink="/courses" class="av-mt">Explore Courses</ion-button>
          </av-empty-state>
        } @else {
          <div class="av-progress-grid">
            @for (item of enrolledViews(); track item.course.id) {
              <ion-card class="av-progress-card">
                <ion-card-header>
                  <span class="av-pill">{{ item.completedLessons }} lessons completed</span>
                  <ion-card-title>{{ item.course.title }}</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>{{ item.course.shortDescription || item.course.description }}</p>
                  <ion-button size="small" [routerLink]="['/courses', item.course.slug, 'learn']">
                    Continue Learning
                  </ion-button>
                </ion-card-content>
              </ion-card>
            }
          </div>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-progress-wrap h1 {
      margin: 0 0 0.25rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0 0 1.25rem;
    }

    .av-progress-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .av-progress-card {
      margin: 0;
      border-radius: var(--av-radius-lg);
      border: 1px solid var(--av-border-subtle);
      box-shadow: none;
    }

    .av-pill {
      display: inline-block;
      width: fit-content;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.14);
      color: var(--ion-color-success);
      margin-bottom: 0.35rem;
    }

    .av-mt {
      margin-top: 1rem;
    }
  `,
})
export class LearningProgressPage {
  private readonly catalog = inject(CourseCatalogService);
  private readonly progressRepo = inject(ProgressRepository);
  private readonly auth = inject(AuthService);

  private readonly enrollments = toSignal(
    this.catalog.watchMyEnrollments().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly courses = toSignal(
    this.catalog.listPublishedCourses().pipe(catchError(() => of([] as Course[]))),
    { initialValue: [] as Course[] },
  );

  private readonly progressByCourse = toSignal(
    this.catalog.watchMyEnrollments().pipe(
      switchMap((enrollments) => {
        const user = this.auth.currentUser();
        if (!user || enrollments.length === 0) {
          return of({} as Record<string, UserProgress[]>);
        }
        return combineLatest(
          enrollments.map((e) =>
            this.progressRepo.listCourseProgress(user.uid, e.courseId).pipe(
              catchError(() => of([] as UserProgress[])),
              map((list) => [e.courseId, list] as const),
            ),
          ),
        ).pipe(map((entries) => Object.fromEntries(entries)));
      }),
    ),
    { initialValue: {} as Record<string, UserProgress[]> },
  );

  protected readonly enrolledViews = computed<EnrolledCourseProgressView[]>(() => {
    const enrolledIds = new Set(this.enrollments().map((e) => e.courseId));
    const progressMap = this.progressByCourse();
    return this.courses()
      .filter((c) => enrolledIds.has(c.id))
      .map((course) => {
        const entries = progressMap[course.id] ?? [];
        const completedLessons = entries.filter((p) => p.completionStatus === 'completed').length;
        return { course, completedLessons };
      });
  });
}
