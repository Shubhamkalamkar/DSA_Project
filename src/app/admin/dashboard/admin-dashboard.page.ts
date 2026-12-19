import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-dashboard-page',
  standalone: true,
  imports: [
    RouterLink,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    AdminNavComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />

        <div class="av-dash-head">
          <div>
            <h1>Admin CMS Dashboard</h1>
            <p class="av-muted">
              Role: <strong>{{ auth.role() }}</strong> · Manage dynamic categories, courses,
              lessons, and publishing workflows.
            </p>
          </div>
          <div class="av-head-actions">
            <ion-button size="small" routerLink="/admin/categories">Manage Categories</ion-button>
            <ion-button size="small" routerLink="/admin/courses">Manage Courses</ion-button>
            <ion-button size="small" routerLink="/admin/problems">Manage Problems</ion-button>
            @if (auth.hasPermission('content:publish')) {
              <ion-button
                size="small"
                fill="outline"
                [disabled]="seeding()"
                (click)="seedCatalog()"
              >
                {{ seeding() ? 'Seeding...' : 'Seed Initial Catalog' }}
              </ion-button>
            }
          </div>
        </div>

        @if (seedMessage()) {
          <div class="av-card av-status-banner" role="status">{{ seedMessage() }}</div>
        }

        <section class="av-stats-grid" aria-label="Catalog metrics">
          <ion-card class="av-stat-card">
            <ion-card-header>
              <ion-card-title>{{ categories().length }}</ion-card-title>
            </ion-card-header>
            <ion-card-content>Total Categories</ion-card-content>
          </ion-card>

          <ion-card class="av-stat-card">
            <ion-card-header>
              <ion-card-title>{{ courses().length }}</ion-card-title>
            </ion-card-header>
            <ion-card-content>Total Courses</ion-card-content>
          </ion-card>

          <ion-card class="av-stat-card">
            <ion-card-header>
              <ion-card-title>{{ publishedCourseCount() }}</ion-card-title>
            </ion-card-header>
            <ion-card-content>Published Courses</ion-card-content>
          </ion-card>

          <ion-card class="av-stat-card">
            <ion-card-header>
              <ion-card-title>{{ draftCourseCount() }}</ion-card-title>
            </ion-card-header>
            <ion-card-content>Draft & In-Review Courses</ion-card-content>
          </ion-card>
        </section>

        @if (auth.hasPermission('audit:read')) {
          <section class="av-card av-recent">
            <div class="av-section-head">
              <h2>Recent Admin Activity</h2>
              <a routerLink="/admin/audit-logs">View all logs</a>
            </div>
            @if (recentLogs().length === 0) {
              <p class="av-muted">No recent audit events recorded yet.</p>
            } @else {
              <ul class="av-log-list">
                @for (log of recentLogs(); track log.id) {
                  <li>
                    <strong>{{ log.action }}</strong>
                    <span>{{ log.entityType }} · {{ log.entityId }}</span>
                    <span class="av-muted">{{ log.timestamp }}</span>
                  </li>
                }
              </ul>
            }
          </section>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-dash-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.25rem;
    }

    .av-dash-head h1 {
      margin: 0;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-head-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-status-banner {
      margin-bottom: 1rem;
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 1rem;
      margin-bottom: 1.25rem;
    }

    .av-stat-card {
      margin: 0;
      border-radius: var(--av-radius-lg);
      border: 1px solid var(--av-border-subtle);
      box-shadow: none;
    }

    .av-section-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }

    .av-section-head h2 {
      margin: 0 0 0.75rem;
    }

    .av-log-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .av-log-list li {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid var(--av-border-subtle);
    }
  `,
})
export class AdminDashboardPage {
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly seeding = signal(false);
  protected readonly seedMessage = signal<string | null>(null);

  protected readonly categories = toSignal(
    this.cms.listAllCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly courses = toSignal(
    this.cms.listAllCourses().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly recentLogs = toSignal(
    this.cms.listRecentAuditLogs(8).pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly publishedCourseCount = computed(
    () => this.courses().filter((c) => c.status === 'published').length,
  );

  protected readonly draftCourseCount = computed(
    () => this.courses().filter((c) => c.status === 'draft' || c.status === 'in_review').length,
  );

  protected async seedCatalog(): Promise<void> {
    this.seeding.set(true);
    this.seedMessage.set(null);
    try {
      const report = await this.cms.seedInitialCatalog();
      this.seedMessage.set(
        `Seeded ${report.categoriesSaved} categories, ${report.coursesSaved} courses, ${report.lessonsSaved} lessons, and ${report.visualizationsSaved} visualizations.`,
      );
    } catch (error) {
      this.seedMessage.set(
        error instanceof Error ? error.message : 'Unable to seed catalog.',
      );
    } finally {
      this.seeding.set(false);
    }
  }
}
