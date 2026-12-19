import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of, tap } from 'rxjs';
import { CourseCatalogService, PopulatedCategory } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-categories-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <header class="av-page-header">
          <div>
            <h1>Explore Learning Tracks</h1>
            <p class="av-page-subtitle">
              Only categories with active courses and lessons are shown here.
            </p>
          </div>
          <ion-button fill="outline" size="small" routerLink="/courses">
            All Courses
            <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
          </ion-button>
        </header>

        @if (loadError()) {
          <av-empty-state
            icon="cloud-outline"
            title="Unable to load categories"
            [message]="loadError()!"
          />
        } @else if (loading()) {
          <div class="av-skeleton-grid" aria-label="Loading categories">
            <div class="av-skeleton-card"></div>
            <div class="av-skeleton-card"></div>
            <div class="av-skeleton-card"></div>
          </div>
        } @else if (categories().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No Active Categories Yet"
            message="Categories appear here automatically as soon as they contain published courses with lessons."
          />
        } @else {
          <div class="av-category-grid">
            @for (entry of categories(); track entry.category.id) {
              <article class="av-card av-card-interactive av-cat-card">
                <div class="av-cat-head">
                  <div class="av-icon-badge av-icon-badge-accent">
                    <ion-icon
                      [name]="entry.category.icon || 'layers-outline'"
                      aria-hidden="true"
                    ></ion-icon>
                  </div>
                  <span class="av-pill">
                    {{ entry.courseCount }} course{{ entry.courseCount > 1 ? 's' : '' }}
                  </span>
                </div>

                <h2>{{ entry.category.name }}</h2>
                <p class="av-cat-desc">{{ entry.category.description }}</p>

                <div class="av-cat-footer">
                  <ion-button
                    size="small"
                    routerLink="/courses"
                    [queryParams]="{ category: entry.category.id }"
                  >
                    View Courses
                    <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                  </ion-button>
                </div>
              </article>
            }
          </div>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .av-cat-card {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .av-cat-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .av-cat-card h2 {
      margin: 0.2rem 0 0;
      font-size: 1.15rem;
    }

    .av-cat-desc {
      margin: 0;
      color: var(--av-text-secondary);
      line-height: 1.55;
      flex: 1;
    }

    .av-cat-footer {
      margin-top: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--av-border-subtle);
    }
  `,
})
export class CategoriesPage {
  private readonly catalog = inject(CourseCatalogService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);

  protected readonly categories = toSignal(
    this.catalog.listPopulatedCategories().pipe(
      tap(() => this.loading.set(false)),
      catchError((err: unknown) => {
        this.loading.set(false);
        const detail = err instanceof Error ? err.message : '';
        this.loadError.set(
          detail ||
            'Connect a Firebase project or local emulator and publish categories from the Admin CMS.',
        );
        return of([] as PopulatedCategory[]);
      }),
    ),
    { initialValue: [] as PopulatedCategory[] },
  );
}
