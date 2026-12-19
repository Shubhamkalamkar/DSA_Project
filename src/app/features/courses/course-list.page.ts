import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap, tap } from 'rxjs';
import { DifficultyLevel } from '../../core/models';
import {
  CourseCatalogService,
  PopulatedCategory,
  PopulatedCourse,
} from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-course-list-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <header class="av-page-header">
          <div>
            <h1>Courses</h1>
            <p class="av-page-subtitle">
              Structured technical learning paths with active modules and lessons.
            </p>
          </div>
          <div class="av-controls-row">
            <input
              type="search"
              class="av-search-input"
              placeholder="Search courses or tags..."
              [value]="searchTerm()"
              (input)="onSearch($event)"
              aria-label="Search courses"
            />
            <select
              class="av-search-input"
              [value]="difficultyFilter()"
              (change)="onDifficulty($event)"
              aria-label="Filter by difficulty"
            >
              <option value="all">All levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </header>

        @if (categories().length > 0) {
          <div class="av-filter-chips" role="navigation" aria-label="Filter by category">
            <ion-button
              size="small"
              [fill]="selectedCategoryId() ? 'outline' : 'solid'"
              routerLink="/courses"
            >
              All Tracks
            </ion-button>
            @for (entry of categories(); track entry.category.id) {
              <ion-button
                size="small"
                [fill]="selectedCategoryId() === entry.category.id ? 'solid' : 'outline'"
                routerLink="/courses"
                [queryParams]="{ category: entry.category.id }"
              >
                {{ entry.category.name }} ({{ entry.courseCount }})
              </ion-button>
            }
          </div>
        }

        @if (loadError()) {
          <av-empty-state icon="cloud-outline" title="Unable to load courses" [message]="loadError()!" />
        } @else if (loading()) {
          <div class="av-skeleton-grid" aria-label="Loading courses">
            <div class="av-skeleton-card"></div>
            <div class="av-skeleton-card"></div>
            <div class="av-skeleton-card"></div>
          </div>
        } @else if (filteredCourses().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No Matching Courses"
            message="Try clearing your search or selecting another category."
          />
        } @else {
          <div class="av-course-grid">
            @for (item of filteredCourses(); track item.course.id) {
              <article class="av-card av-card-interactive av-course-card">
                <div class="av-meta-row">
                  <span [class]="'av-pill av-pill-' + item.course.difficulty">
                    {{ item.course.difficulty }}
                  </span>
                  <span class="av-pill">{{ item.course.accessType }}</span>
                  <span class="av-counts">
                    {{ item.moduleCount }} modules · {{ item.lessonCount }} lessons
                  </span>
                </div>

                <h2>{{ item.course.title }}</h2>
                <p class="av-desc">{{ item.course.shortDescription || item.course.description }}</p>

                @if (item.course.tags.length > 0) {
                  <div class="av-tags">
                    @for (tag of item.course.tags.slice(0, 4); track tag) {
                      <span class="av-tag">#{{ tag }}</span>
                    }
                  </div>
                }

                <div class="av-card-footer">
                  <span class="av-duration">
                    <ion-icon name="time-outline" aria-hidden="true"></ion-icon>
                    {{ item.course.estimatedMinutes }} min
                  </span>
                  <ion-button size="small" [routerLink]="['/courses', item.course.slug]">
                    Open Course
                    <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                  </ion-button>
                </div>
              </article>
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
    .av-controls-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }

    .av-search-input {
      min-width: 190px;
      padding: 0.58rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: var(--av-text-primary);
      font-size: 0.9rem;
    }

    .av-filter-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.35rem;
    }

    .av-course-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1rem;
    }

    .av-course-card {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .av-course-card h2 {
      margin: 0.15rem 0 0;
      font-size: 1.18rem;
    }

    .av-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
    }

    .av-counts {
      margin-left: auto;
      font-size: 0.78rem;
      color: var(--av-text-secondary);
      font-weight: 500;
    }

    .av-desc {
      margin: 0;
      color: var(--av-text-secondary);
      line-height: 1.55;
      flex: 1;
    }

    .av-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .av-tag {
      font-size: 0.74rem;
      padding: 0.15rem 0.48rem;
      border-radius: 6px;
      border: 1px solid var(--av-border-subtle);
      color: var(--av-text-secondary);
    }

    .av-card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 0.35rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--av-border-subtle);
    }

    .av-duration {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      font-size: 0.82rem;
      color: var(--av-text-secondary);
    }

    .av-load-more {
      display: flex;
      justify-content: center;
      margin-top: 1.5rem;
    }
  `,
})
export class CourseListPage {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CourseCatalogService);

  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly searchTerm = signal('');
  protected readonly difficultyFilter = signal<DifficultyLevel | 'all'>('all');
  protected readonly pageLimit = signal(12);

  protected readonly selectedCategoryId = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('category'))),
    { initialValue: null },
  );

  protected readonly categories = toSignal(
    this.catalog.listPopulatedCategories().pipe(catchError(() => of([] as PopulatedCategory[]))),
    { initialValue: [] as PopulatedCategory[] },
  );

  private readonly courses = toSignal(
    combineLatest([toObservable(this.selectedCategoryId), toObservable(this.pageLimit)]).pipe(
      switchMap(([categoryId, limit]) => {
        this.loading.set(true);
        return this.catalog
          .listPopulatedCourses(categoryId ? { categoryId, limit } : { limit })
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
              return of([] as PopulatedCourse[]);
            }),
          );
      }),
    ),
    { initialValue: [] as PopulatedCourse[] },
  );

  protected readonly hasMore = computed(() => this.courses().length >= this.pageLimit());

  protected readonly filteredCourses = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const diff = this.difficultyFilter();
    return this.courses().filter(({ course }) => {
      if (diff !== 'all' && course.difficulty !== diff) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  });

  protected loadMore(): void {
    this.pageLimit.update((cur) => cur + 12);
  }

  protected onSearch(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchTerm.set(target?.value ?? '');
  }

  protected onDifficulty(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    this.difficultyFilter.set((select?.value as DifficultyLevel | 'all') ?? 'all');
  }
}
