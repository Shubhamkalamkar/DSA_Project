import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-course-list-page',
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
      <div class="av-container">
        <div class="av-list-header">
          <div>
            <h1>Courses</h1>
            <p class="av-muted">Browse structured technical learning paths managed dynamically.</p>
          </div>
          <input
            type="search"
            class="av-search-input"
            placeholder="Search courses or tags..."
            [value]="searchTerm()"
            (input)="onSearch($event)"
            aria-label="Search courses"
          />
        </div>

        @if (categories().length > 0) {
          <div class="av-filter-chips" role="navigation" aria-label="Filter by category">
            <ion-button
              size="small"
              [fill]="selectedCategoryId() ? 'outline' : 'solid'"
              routerLink="/courses"
            >
              All
            </ion-button>
            @for (cat of categories(); track cat.id) {
              <ion-button
                size="small"
                [fill]="selectedCategoryId() === cat.id ? 'solid' : 'outline'"
                routerLink="/courses"
                [queryParams]="{ category: cat.id }"
              >
                {{ cat.name }}
              </ion-button>
            }
          </div>
        }

        @if (loadError()) {
          <av-empty-state icon="cloud-outline" title="Unable to load courses" [message]="loadError()!" />
        } @else if (loading()) {
          <p class="av-muted">Loading published courses...</p>
        } @else if (filteredCourses().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No matching published courses"
            message="Courses published from the Admin CMS for this category will appear here automatically."
          />
        } @else {
          <div class="av-course-grid">
            @for (course of filteredCourses(); track course.id) {
              <ion-card class="av-course-card">
                <ion-card-header>
                  <div class="av-meta-row">
                    <span class="av-pill">{{ course.difficulty }}</span>
                    <span class="av-pill">{{ course.estimatedMinutes }} min</span>
                    <span class="av-pill">{{ course.accessType }}</span>
                  </div>
                  <ion-card-title>{{ course.title }}</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <p>{{ course.shortDescription || course.description }}</p>
                  <div class="av-card-footer">
                    <ion-button size="small" [routerLink]="['/courses', course.slug]">
                      View Course
                    </ion-button>
                  </div>
                </ion-card-content>
              </ion-card>
            }
          </div>

          @if (hasMore()) {
            <div class="av-load-more">
              <ion-button fill="outline" (click)="loadMore()">Load More Courses</ion-button>
            </div>
          }
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-list-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .av-list-header h1 {
      margin: 0;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0.25rem 0 0;
    }

    .av-search-input {
      min-width: 240px;
      padding: 0.55rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: var(--av-text-primary);
    }

    .av-filter-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }

    .av-course-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 1rem;
    }

    .av-course-card {
      margin: 0;
      border-radius: var(--av-radius-lg);
      border: 1px solid var(--av-border-subtle);
      box-shadow: none;
    }

    .av-meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-bottom: 0.5rem;
    }

    .av-pill {
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
    }

    .av-card-footer {
      margin-top: 1rem;
    }

    .av-load-more {
      display: flex;
      justify-content: center;
      margin-top: 1.25rem;
    }
  `,
})
export class CourseListPage {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CourseCatalogService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly searchTerm = signal('');
  protected readonly pageLimit = signal(12);

  protected readonly selectedCategoryId = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('category'))),
    { initialValue: null },
  );

  protected readonly categories = toSignal(
    this.catalog.listPublishedCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly courses = toSignal(
    combineLatest([toObservable(this.selectedCategoryId), toObservable(this.pageLimit)]).pipe(
      switchMap(([categoryId, limit]) => {
        this.loading.set(true);
        return this.catalog
          .listPublishedCourses(categoryId ? { categoryId, limit } : { limit })
          .pipe(
            tap(() => {
              this.loading.set(false);
              this.loadError.set(null);
            }),
            catchError((err: unknown) => {
              this.loading.set(false);
              const detail = err instanceof Error ? err.message : '';
              this.loadError.set(
                detail || 'Connect Firebase or local emulators to load published courses.',
              );
              return of([]);
            }),
          );
      }),
    ),
    { initialValue: [] },
  );

  protected readonly hasMore = computed(() => this.courses().length >= this.pageLimit());

  protected loadMore(): void {
    this.pageLimit.update((cur) => cur + 12);
  }

  protected readonly filteredCourses = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const list = this.courses();
    if (!q) {
      return list;
    }
    return list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)),
    );
  });

  protected onSearch(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchTerm.set(target?.value ?? '');
  }
}
