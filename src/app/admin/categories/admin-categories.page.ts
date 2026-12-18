import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Category, ContentStatus } from '../../core/models';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-categories-page',
  standalone: true,
  imports: [ReactiveFormsModule, IonContent, IonButton, AdminNavComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />
        <h1>Category Builder</h1>

        @if (feedback()) {
          <div class="av-card av-banner" role="status">{{ feedback() }}</div>
        }

        <div class="av-admin-split">
          <section class="av-card">
            <h2>{{ editingId() ? 'Edit Category' : 'Create Category' }}</h2>
            <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
              <label class="av-field">
                <span>Name</span>
                <input type="text" formControlName="name" (blur)="syncSlugIfNew()" />
              </label>

              <label class="av-field">
                <span>Slug</span>
                <input type="text" formControlName="slug" />
              </label>

              <label class="av-field">
                <span>Description</span>
                <textarea rows="3" formControlName="description"></textarea>
              </label>

              <label class="av-field">
                <span>Icon Name (Ionicons)</span>
                <input type="text" formControlName="icon" placeholder="layers-outline" />
              </label>

              <label class="av-field">
                <span>Display Order</span>
                <input type="number" formControlName="displayOrder" min="1" />
              </label>

              <label class="av-field">
                <span>Status</span>
                <select formControlName="status">
                  <option value="draft">Draft</option>
                  @if (auth.hasPermission('content:publish')) {
                    <option value="published">Published</option>
                    <option value="unpublished">Unpublished</option>
                    <option value="archived">Archived</option>
                  }
                </select>
              </label>

              <div class="av-actions">
                <ion-button type="submit" [disabled]="form.invalid || saving()">
                  {{ saving() ? 'Saving...' : editingId() ? 'Update Category' : 'Create Category' }}
                </ion-button>
                @if (editingId()) {
                  <ion-button type="button" fill="outline" (click)="resetForm()">
                    Cancel Edit
                  </ion-button>
                }
              </div>
            </form>
          </section>

          <section class="av-card">
            <h2>All Categories ({{ categories().length }})</h2>
            @if (categories().length === 0) {
              <p class="av-muted">No categories found yet.</p>
            } @else {
              <ul class="av-item-list">
                @for (cat of categories(); track cat.id) {
                  <li class="av-list-row">
                    <div>
                      <strong>{{ cat.displayOrder }}. {{ cat.name }}</strong>
                      <p class="av-muted">{{ cat.slug }} · {{ cat.status }}</p>
                    </div>
                    <div class="av-row-actions">
                      <ion-button size="small" fill="outline" (click)="editCategory(cat)">
                        Edit
                      </ion-button>
                      @if (auth.hasPermission('content:publish')) {
                        <ion-button
                          size="small"
                          fill="outline"
                          color="danger"
                          (click)="onDelete(cat.id)"
                        >
                          Delete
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
    .av-field select {
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
    }

    .av-actions,
    .av-row-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-item-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-list-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--av-border-subtle);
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
export class AdminCategoriesPage {
  private readonly fb = inject(FormBuilder);
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly editingId = signal<string | null>(null);
  protected readonly saving = signal(false);
  protected readonly feedback = signal<string | null>(null);

  protected readonly categories = toSignal(
    this.cms.listAllCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    slug: ['', [Validators.required]],
    description: [''],
    icon: ['layers-outline'],
    displayOrder: [1, [Validators.required, Validators.min(1)]],
    status: ['draft' as ContentStatus],
  });

  protected syncSlugIfNew(): void {
    if (!this.editingId() && !this.form.controls.slug.value.trim()) {
      this.form.controls.slug.setValue(this.cms.slugify(this.form.controls.name.value));
    }
  }

  protected editCategory(category: Category): void {
    this.editingId.set(category.id);
    this.form.patchValue({
      name: category.name,
      slug: category.slug,
      description: category.description,
      icon: category.icon ?? 'layers-outline',
      displayOrder: category.displayOrder,
      status: category.status,
    });
  }

  protected resetForm(): void {
    this.editingId.set(null);
    this.form.reset({
      name: '',
      slug: '',
      description: '',
      icon: 'layers-outline',
      displayOrder: this.categories().length + 1,
      status: 'draft',
    });
  }

  async onSave(): Promise<void> {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.feedback.set(null);

    const val = this.form.getRawValue();
    const id = this.editingId() ?? this.cms.createId('cat');
    try {
      await this.cms.saveCategory({
        id,
        name: val.name.trim(),
        slug: this.cms.slugify(val.slug),
        description: val.description.trim(),
        icon: val.icon.trim() || undefined,
        displayOrder: Number(val.displayOrder),
        status: val.status,
      });
      this.feedback.set(`Category "${val.name.trim()}" saved.`);
      this.resetForm();
    } catch (error) {
      this.feedback.set(
        error instanceof Error ? error.message : 'Unable to save category.',
      );
    } finally {
      this.saving.set(false);
    }
  }

  protected async onDelete(categoryId: string): Promise<void> {
    this.feedback.set(null);
    try {
      await this.cms.deleteCategory(categoryId);
      this.feedback.set('Category deleted.');
      if (this.editingId() === categoryId) {
        this.resetForm();
      }
    } catch (error) {
      this.feedback.set(
        error instanceof Error ? error.message : 'Unable to delete category.',
      );
    }
  }
}
