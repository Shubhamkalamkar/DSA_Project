import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Quiz, QuizQuestion } from '../../core/models';
import { QuizAttemptResult, QuizRepository } from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-quiz-player-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-quiz-wrap">
        @if (!quiz()) {
          <av-empty-state
            icon="library-outline"
            title="Quiz Not Found"
            message="This quiz is unavailable or not yet published."
          >
            <ion-button routerLink="/practice" class="av-mt">Back to Practice</ion-button>
          </av-empty-state>
        } @else {
          <header class="av-card">
            <a routerLink="/practice" class="av-back-link">← Back to Practice</a>
            <h1>{{ quiz()!.title }}</h1>
            <p class="av-muted">{{ quiz()!.description }}</p>
          </header>

          @if (result()) {
            <section class="av-card av-result-banner" role="status">
              <h2>
                Score: {{ result()!.scorePercent }}%
                ({{ result()!.correctCount }} / {{ result()!.totalQuestions }})
              </h2>
              <ion-button size="small" fill="outline" (click)="resetQuiz()">
                Retake Quiz
              </ion-button>
            </section>
          }

          @for (q of questions(); track q.id; let qIdx = $index) {
            <section class="av-card av-question-card">
              <div class="av-q-head">
                <strong>Q{{ qIdx + 1 }}. {{ q.question }}</strong>
                <span class="av-pill">{{ q.difficulty }}</span>
              </div>

              <div class="av-options">
                @for (opt of q.options; track $index; let optIdx = $index) {
                  <label class="av-option-row">
                    <input
                      type="radio"
                      [name]="q.id"
                      [checked]="isSelected(q.id, optIdx)"
                      (change)="selectOption(q.id, optIdx)"
                    />
                    <span>{{ opt }}</span>
                  </label>
                }
              </div>

              @if (result() && q.explanation) {
                <p class="av-explanation">
                  {{ result()!.questionOutcomes[q.id] ? 'Correct: ' : 'Explanation: ' }}
                  {{ q.explanation }}
                </p>
              }
            </section>
          }

          @if (errorMessage()) {
            <p class="av-error" role="alert">{{ errorMessage() }}</p>
          }

          @if (questions().length > 0 && !result()) {
            <ion-button (click)="submitQuiz()" [disabled]="submitting()">
              {{ submitting() ? 'Submitting...' : 'Submit Quiz' }}
            </ion-button>
          }
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-quiz-wrap {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      max-width: 820px;
    }

    .av-back-link {
      font-size: 0.85rem;
      text-decoration: none;
      color: var(--ion-color-primary);
    }

    h1 {
      margin: 0.35rem 0;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0;
    }

    .av-result-banner {
      border-left: 4px solid var(--ion-color-success);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .av-result-banner h2 {
      margin: 0;
    }

    .av-q-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
    }

    .av-pill {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
    }

    .av-options {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .av-option-row {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      cursor: pointer;
    }

    .av-explanation {
      margin: 0.75rem 0 0;
      font-size: 0.9rem;
      color: var(--av-text-secondary);
    }

    .av-error {
      color: var(--ion-color-danger);
    }

    .av-mt {
      margin-top: 1rem;
    }
  `,
})
export class QuizPlayerPage {
  private readonly route = inject(ActivatedRoute);
  private readonly quizRepo = inject(QuizRepository);
  private readonly auth = inject(AuthService);

  readonly selections = signal<Record<string, number[]>>({});
  readonly result = signal<QuizAttemptResult | null>(null);
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  private readonly data = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('quizId') ?? ''),
      switchMap((quizId) =>
        combineLatest([
          this.quizRepo.getById(quizId).pipe(catchError(() => of(null))),
          this.quizRepo.listQuestions(quizId).pipe(catchError(() => of([] as QuizQuestion[]))),
        ]).pipe(map(([quiz, questions]) => ({ quiz, questions }))),
      ),
    ),
    { initialValue: { quiz: null as Quiz | null, questions: [] as QuizQuestion[] } },
  );

  protected readonly quiz = computed(() => this.data().quiz);
  protected readonly questions = computed(() => this.data().questions);

  isSelected(questionId: string, optionIndex: number): boolean {
    return (this.selections()[questionId] ?? []).includes(optionIndex);
  }

  selectOption(questionId: string, optionIndex: number): void {
    this.selections.update((cur) => ({
      ...cur,
      [questionId]: [optionIndex],
    }));
  }

  resetQuiz(): void {
    this.selections.set({});
    this.result.set(null);
    this.errorMessage.set(null);
  }

  async submitQuiz(): Promise<void> {
    const quiz = this.quiz();
    const user = this.auth.currentUser();
    if (!quiz) return;
    if (!user) {
      this.errorMessage.set('Sign in to submit your quiz attempt and record your score.');
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);
    try {
      const attempt = await this.quizRepo.submitAttempt(
        user.uid,
        quiz.id,
        this.selections(),
      );
      this.result.set(attempt);
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Unable to submit quiz attempt.',
      );
    } finally {
      this.submitting.set(false);
    }
  }
}
