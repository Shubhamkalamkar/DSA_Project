import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { DifficultyLevel } from '../../core/models';
import { ProblemRepository, QuizRepository } from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-practice-page',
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
      <div class="av-container av-practice">
        <header class="av-head">
          <div>
            <h1>Practice & Quizzes</h1>
            <p class="av-muted">
              Solve coding challenges and test your understanding with dynamic quizzes.
            </p>
          </div>
          <div class="av-filters">
            <input
              type="search"
              class="av-input"
              placeholder="Search problems or tags..."
              [value]="searchTerm()"
              (input)="onSearch($event)"
              aria-label="Search coding problems"
            />
            <select
              class="av-input"
              [value]="difficultyFilter()"
              (change)="onDifficulty($event)"
              aria-label="Filter by difficulty"
            >
              <option value="all">All difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </header>

        <section>
          <h2>Coding Problems</h2>
          @if (filteredProblems().length === 0) {
            <av-empty-state
              icon="code-slash-outline"
              title="No Published Problems Yet"
              message="Published coding problems from ProblemRepository will appear here automatically."
            />
          } @else {
            <div class="av-grid">
              @for (prob of filteredProblems(); track prob.id) {
                <ion-card class="av-card-item">
                  <ion-card-header>
                    <span class="av-pill">{{ prob.difficulty }}</span>
                    <ion-card-title>{{ prob.title }}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <p>{{ prob.description }}</p>
                    <div class="av-tags">
                      @for (tag of prob.tags; track tag) {
                        <span class="av-tag">{{ tag }}</span>
                      }
                    </div>
                    <ion-button size="small" [routerLink]="['/practice/problems', prob.slug]">
                      Open Problem
                    </ion-button>
                  </ion-card-content>
                </ion-card>
              }
            </div>
          }
        </section>

        <section>
          <h2>Quizzes</h2>
          @if (quizzes().length === 0) {
            <av-empty-state
              icon="library-outline"
              title="No Published Quizzes Yet"
              message="Quizzes published via the Admin CMS will appear here automatically."
            />
          } @else {
            <div class="av-grid">
              @for (quiz of quizzes(); track quiz.id) {
                <ion-card class="av-card-item">
                  <ion-card-header>
                    <span class="av-pill">{{ quiz.questionCount }} questions</span>
                    <ion-card-title>{{ quiz.title }}</ion-card-title>
                  </ion-card-header>
                  <ion-card-content>
                    <p>{{ quiz.description }}</p>
                    <ion-button size="small" [routerLink]="['/quizzes', quiz.id]">
                      Attempt Quiz
                    </ion-button>
                  </ion-card-content>
                </ion-card>
              }
            </div>
          }
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-practice {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .av-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 1rem;
    }

    .av-head h1 {
      margin: 0;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0.25rem 0 0;
    }

    .av-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-input {
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: var(--av-text-primary);
    }

    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .av-card-item {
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
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
      margin-bottom: 0.35rem;
    }

    .av-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin: 0.5rem 0 0.85rem;
    }

    .av-tag {
      font-size: 0.75rem;
      padding: 0.15rem 0.45rem;
      border-radius: 6px;
      border: 1px solid var(--av-border-subtle);
      color: var(--av-text-secondary);
    }
  `,
})
export class PracticePage {
  private readonly problemRepo = inject(ProblemRepository);
  private readonly quizRepo = inject(QuizRepository);

  protected readonly searchTerm = signal('');
  protected readonly difficultyFilter = signal<DifficultyLevel | 'all'>('all');

  private readonly problems = toSignal(
    this.problemRepo.listProblems('published').pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly quizzes = toSignal(
    this.quizRepo.listPublished().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly filteredProblems = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const diff = this.difficultyFilter();
    return this.problems().filter((p) => {
      if (diff !== 'all' && p.difficulty !== diff) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  });

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    this.searchTerm.set(input?.value ?? '');
  }

  protected onDifficulty(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    this.difficultyFilter.set((select?.value as DifficultyLevel | 'all') ?? 'all');
  }
}
