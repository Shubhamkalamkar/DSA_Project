import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent } from '@ionic/angular';
import { catchError, of, tap } from 'rxjs';
import { CategoryRepository } from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-categories-page',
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
        <h1>Categories & Courses</h1>

        @if (loadError()) {
          <av-empty-state
            icon="cloud-outline"
            title="Unable to load categories"
            [message]="loadError()!"
          />
        } @else if (loading()) {
          <p class="av-muted">Loading published categories...</p>
        } @else if (categories().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No Published Categories Yet"
            message="Published categories streamed from CategoryRepository will appear here automatically without frontend redeployment."
          />
        } @else {
          <div class="av-category-grid">
            @for (cat of categories(); track cat.id) {
              <ion-card class="av-category-card">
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
                    Browse Courses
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
    h1 {
      margin-top: 0;
    }

    .av-muted {
      color: var(--av-text-secondary);
    }

    .av-category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1rem;
    }

    .av-category-card {
      margin: 0;
      border-radius: var(--av-radius-lg);
      border: 1px solid var(--av-border-subtle);
      box-shadow: none;
    }
  `,
})
export class CategoriesPage {
  private readonly categoryRepo = inject(CategoryRepository);

  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);

  protected readonly categories = toSignal(
    this.categoryRepo.listCategories('published').pipe(
      tap(() => this.loading.set(false)),
      catchError((err: unknown) => {
        this.loading.set(false);
        const detail = err instanceof Error ? err.message : '';
        this.loadError.set(
          detail ||
            'Connect a Firebase project or local emulator and publish categories from the Admin CMS.',
        );
        return of([]);
      }),
    ),
    { initialValue: [] },
  );
}
