import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { AccessType, ContentStatus, Course, DifficultyLevel } from '../../core/models';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-courses-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton, AdminNavComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />
        <h1>Course Builder & Catalog</h1>

        @if (feedback()) {
          <div class="av-card av-banner" role="status">{{ feedback() }}</div>
        }

        <div class="av-admin-split">
          <section class="av-card">
            <h2>Create New Course Draft</h2>
            <form [formGroup]="form" (ngSubmit)="onCreateCourse()" class="av-form">
              <label class="av-field">
                <span>Title</span>
                <input type="text" formControlName="title" (blur)="syncSlug()" placeholder="e.g. Microservices with NestJS" />
              </label>

              <label class="av-field">
                <span>Slug</span>
                <input type="text" formControlName="slug" />
              </label>

              <label class="av-field">
                <span>Category</span>
                <select formControlName="categoryId">
                  <option value="">Select category...</option>
                  @for (cat of categories(); track cat.id) {
                    <option [value]="cat.id">{{ cat.name }}</option>
                  }
                </select>
              </label>

              <label class="av-field">
                <span>Difficulty</span>
                <select formControlName="difficulty">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </label>

              <label class="av-field">
                <span>Access</span>
                <select formControlName="accessType">
                  <option value="free">Free</option>
                  <option value="premium">Premium</option>
                </select>
              </label>

              <label class="av-field">
                <span>Estimated Minutes</span>
                <input type="number" formControlName="estimatedMinutes" min="1" />
              </label>

              <label class="av-field">
                <span>Description</span>
                <textarea rows="3" formControlName="description"></textarea>
              </label>

              <ion-button type="submit" [disabled]="form.invalid || creating()">
                {{ creating() ? 'Creating...' : 'Create Draft & Open Editor' }}
              </ion-button>
            </form>
          </section>

          <section class="av-card">
            <div class="av-list-head">
              <h2>All Courses ({{ filteredCourses().length }})</h2>
              <select
                class="av-status-select"
                [value]="statusFilter()"
                (change)="onFilterChange($event)"
                aria-label="Filter courses by status"
              >
                <option value="all">All statuses</option>
                <option value="draft">Draft</option>
                <option value="in_review">In Review</option>
                <option value="approved">Approved</option>
                <option value="published">Published</option>
                <option value="unpublished">Unpublished</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            @if (filteredCourses().length === 0) {
              <p class="av-muted">No courses match this filter.</p>
            } @else {
              <ul class="av-item-list">
                @for (course of filteredCourses(); track course.id) {
                  <li class="av-course-row">
                    <div>
                      <strong>{{ course.title }}</strong>
                      <p class="av-muted">
                        {{ course.slug }} · v{{ course.version }} · {{ course.status }}
                      </p>
                    </div>
                    <div class="av-row-actions">
                      <ion-button
                        size="small"
                        [routerLink]="['/admin/courses', course.id]"
                      >
                        Edit Structure & Lessons
                      </ion-button>

                      @if (course.status === 'published') {
                        <ion-button
                          size="small"
                          fill="outline"
                          (click)="createRevision(course)"
                        >
                          New Draft v{{ course.version + 1 }}
                        </ion-button>
                      }
                    </div>
                  </li>
                }
              </ul>
            }
          </section>
        </div>
      </div>
    </ion-content>
  `,
  styles: `
    h1 {
      margin-top: 0;
    }

    .av-banner {
      margin-bottom: 1rem;
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-admin-split {
      display: grid;
      grid-template-columns: minmax(280px, 400px) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
    }

    .av-form {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      font-size: 0.88rem;
      font-weight: 500;
    }

    .av-field input,
    .av-field textarea,
    .av-field select,
    .av-status-select {
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
    }

    .av-list-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .av-list-head h2 {
      margin: 0;
    }

    .av-item-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-course-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--av-border-subtle);
    }

    .av-row-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.85rem;
      margin: 0.2rem 0 0;
    }

    @media (max-width: 820px) {
      .av-admin-split {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class AdminCoursesPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly creating = signal(false);
  protected readonly feedback = signal<string | null>(null);
  protected readonly statusFilter = signal<ContentStatus | 'all'>('all');

  protected readonly categories = toSignal(
    this.cms.listAllCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly courses = toSignal(
    this.cms.listAllCourses().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly filteredCourses = computed(() => {
    const filter = this.statusFilter();
    const list = this.courses();
    return filter === 'all' ? list : list.filter((c) => c.status === filter);
  });

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    slug: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    difficulty: ['beginner' as DifficultyLevel],
    accessType: ['free' as AccessType],
    estimatedMinutes: [120, [Validators.required, Validators.min(1)]],
    description: ['', [Validators.required]],
  });

  protected syncSlug(): void {
    if (!this.form.controls.slug.value.trim()) {
      this.form.controls.slug.setValue(this.cms.slugify(this.form.controls.title.value));
    }
  }

  protected onFilterChange(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    this.statusFilter.set((select?.value as ContentStatus | 'all') ?? 'all');
  }

  protected async onCreateCourse(): Promise<void> {
    if (this.form.invalid) return;
    this.creating.set(true);
    this.feedback.set(null);

    const val = this.form.getRawValue();
    const id = this.cms.createId('course');
    try {
      await this.cms.saveCourseDraft({
        id,
        title: val.title.trim(),
        slug: this.cms.slugify(val.slug),
        categoryId: val.categoryId,
        difficulty: val.difficulty,
        accessType: val.accessType,
        estimatedMinutes: Number(val.estimatedMinutes),
        description: val.description.trim(),
        learningOutcomes: [],
        prerequisites: [],
        tags: [],
        displayOrder: this.courses().length + 1,
        featured: false,
        status: 'draft',
        version: 1,
        createdBy: this.auth.currentUser()?.uid ?? 'admin',
      });
      await this.router.navigate(['/admin/courses', id]);
    } catch (error) {
      this.feedback.set(
        error instanceof Error ? error.message : 'Unable to create course draft.',
      );
    } finally {
      this.creating.set(false);
    }
  }

  protected async createRevision(course: Course): Promise<void> {
    this.feedback.set(null);
    try {
      const updated = await this.cms.createDraftRevision(course);
      this.feedback.set(`Created draft v${updated.version} for "${updated.title}".`);
      await this.router.navigate(['/admin/courses', updated.id]);
    } catch (error) {
      this.feedback.set(
        error instanceof Error ? error.message : 'Unable to create draft revision.',
      );
    }
  }
}
