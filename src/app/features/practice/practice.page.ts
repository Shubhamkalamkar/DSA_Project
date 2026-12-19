import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { DifficultyLevel } from '../../core/models';
import { ProblemRepository, QuizRepository } from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-practice-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-practice">
        <header class="av-page-header">
          <div>
            <h1>Practice & Quizzes</h1>
            <p class="av-page-subtitle">
              Solve curated coding problems and verify concepts with interactive quizzes.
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

        @if (filteredProblems().length === 0 && activeQuizzes().length === 0) {
          <av-empty-state
            icon="code-slash-outline"
            title="No Active Practice Items"
            message="Published coding problems and quizzes will appear here automatically."
          />
        } @else {
          @if (filteredProblems().length > 0) {
            <section>
              <h2>Coding Problems</h2>
              <div class="av-grid">
                @for (prob of filteredProblems(); track prob.id) {
                  <article class="av-card av-card-interactive av-card-item">
                    <div class="av-card-top">
                      <span [class]="'av-pill av-pill-' + prob.difficulty">
                        {{ prob.difficulty }}
                      </span>
                      <span class="av-lang-count">
                        {{ prob.supportedLanguages.length }} languages
                      </span>
                    </div>
                    <h3>{{ prob.title }}</h3>
                    <p class="av-desc">{{ prob.description }}</p>
                    <div class="av-tags">
                      @for (tag of prob.tags; track tag) {
                        <span class="av-tag">#{{ tag }}</span>
                      }
                    </div>
                    <div class="av-card-footer">
                      <ion-button size="small" [routerLink]="['/practice/problems', prob.slug]">
                        Solve Problem
                        <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                      </ion-button>
                    </div>
                  </article>
                }
              </div>
            </section>
          }

          @if (activeQuizzes().length > 0) {
            <section>
              <h2>Knowledge Check Quizzes</h2>
              <div class="av-grid">
                @for (quiz of activeQuizzes(); track quiz.id) {
                  <article class="av-card av-card-interactive av-card-item">
                    <div class="av-card-top">
                      <span class="av-pill">{{ quiz.questionCount }} questions</span>
                    </div>
                    <h3>{{ quiz.title }}</h3>
                    <p class="av-desc">{{ quiz.description }}</p>
                    <div class="av-card-footer">
                      <ion-button size="small" [routerLink]="['/quizzes', quiz.id]">
                        Attempt Quiz
                        <ion-icon slot="end" name="arrow-forward-outline"></ion-icon>
                      </ion-button>
                    </div>
                  </article>
                }
              </div>
            </section>
          }
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-practice {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .av-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-input {
      padding: 0.55rem 0.8rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: var(--av-text-primary);
      font-size: 0.9rem;
    }

    h2 {
      margin: 0 0 0.85rem;
      font-size: 1.25rem;
    }

    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 1rem;
    }

    .av-card-item {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
    }

    .av-card-item h3 {
      margin: 0.15rem 0 0;
      font-size: 1.12rem;
    }

    .av-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .av-lang-count {
      font-size: 0.78rem;
      color: var(--av-text-secondary);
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
      padding: 0.15rem 0.45rem;
      border-radius: 6px;
      border: 1px solid var(--av-border-subtle);
      color: var(--av-text-secondary);
    }

    .av-card-footer {
      margin-top: 0.35rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--av-border-subtle);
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

  private readonly quizzes = toSignal(
    this.quizRepo.listPublished().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly activeQuizzes = computed(() =>
    this.quizzes().filter((q) => q.questionCount > 0),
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
