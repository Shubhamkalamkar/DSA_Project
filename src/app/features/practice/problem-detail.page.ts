import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { SupportedLanguage, Visualization } from '../../core/models';
import {
  BookmarkRepository,
  ProblemRepository,
  VisualizationRepository,
} from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';
import { VisualizationPlayerComponent } from '../../visualization-engine/event-player/visualization-player.component';

@Component({
  selector: 'av-problem-detail-page',
  standalone: true,
  imports: [
    RouterLink,
    IonContent,
    IonButton,
    EmptyStateComponent,
    VisualizationPlayerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        @if (!problem()) {
          <av-empty-state
            icon="code-slash-outline"
            title="Problem Not Found"
            message="This coding problem is either unpublished or unavailable."
          >
            <ion-button routerLink="/practice" class="av-mt">Back to Practice</ion-button>
          </av-empty-state>
        } @else {
          <div class="av-prob-layout">
            <article class="av-card av-prob-spec">
              <div class="av-prob-head">
                <div>
                  <a routerLink="/practice" class="av-back-problems">← All Problems</a>
                  <span [class]="'av-pill av-pill-' + problem()!.difficulty">
                    {{ difficultyLabel(problem()!.difficulty) }}
                  </span>
                  <h1>{{ problem()!.title }}</h1>
                </div>
                <ion-button size="small" fill="outline" (click)="toggleBookmark()">
                  {{ bookmarked() ? 'Bookmarked' : 'Bookmark' }}
                </ion-button>
              </div>

              <p class="av-desc">{{ problem()!.description }}</p>

              @if (problem()!.examples.length > 0) {
                <h3>Examples</h3>
                @for (ex of problem()!.examples; track $index) {
                  <div class="av-example-box">
                    <div><strong>Input:</strong> <code>{{ ex.input }}</code></div>
                    <div><strong>Output:</strong> <code>{{ ex.output }}</code></div>
                    @if (ex.explanation) {
                      <div class="av-muted">{{ ex.explanation }}</div>
                    }
                  </div>
                }
              }

              @if (problem()!.constraints.length > 0) {
                <h3>Constraints</h3>
                <ul>
                  @for (c of problem()!.constraints; track $index) {
                    <li><code>{{ c }}</code></li>
                  }
                </ul>
              }

              @if (bookmarkMessage()) {
                <p class="av-muted">{{ bookmarkMessage() }}</p>
              }
            </article>

            <section class="av-card av-editor-pane">
              <div class="av-editor-bar">
                <h2>Solution Workspace</h2>
                <select
                  [value]="selectedLanguage()"
                  (change)="onLanguageChange($event)"
                  aria-label="Select programming language"
                >
                  @for (lang of problem()!.supportedLanguages; track lang) {
                    <option [value]="lang">{{ lang }}</option>
                  }
                </select>
              </div>

              <textarea
                rows="12"
                class="av-code-editor"
                [value]="codeDraft()"
                (input)="onCodeInput($event)"
                aria-label="Code solution editor"
              ></textarea>

              <p class="av-sandbox-note">
                Security note: Untrusted code is never executed in the browser via
                <code>eval</code> or <code>Function</code>. Remote isolated execution workers are
                scheduled for Phase 13.
              </p>
            </section>
          </div>

          @for (vis of visualizations(); track vis.id) {
            <section class="av-mt">
              <av-visualization-player [schema]="vis" [title]="vis.title" />
            </section>
          }
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-prob-layout {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.25rem;
      align-items: start;
    }

    .av-prob-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }

    .av-prob-head h1 {
      margin: 0.35rem 0 0;
    }

    .av-back-problems {
      display: block;
      margin-bottom: 0.45rem;
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--ion-color-primary-tint);
      text-decoration: none;
    }

    .av-pill {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
    }

    .av-desc {
      line-height: 1.6;
    }

    .av-example-box {
      padding: 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      margin-bottom: 0.65rem;
    }

    .av-editor-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .av-editor-bar h2 {
      margin: 0;
    }

    .av-editor-bar select {
      padding: 0.4rem 0.65rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
    }

    .av-code-editor {
      width: 100%;
      padding: 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.88rem;
      box-sizing: border-box;
    }

    .av-sandbox-note,
    .av-muted {
      font-size: 0.85rem;
      color: var(--av-text-secondary);
    }

    .av-mt {
      margin-top: 1.25rem;
    }
  `,
})
export class ProblemDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly problemRepo = inject(ProblemRepository);
  private readonly visRepo = inject(VisualizationRepository);
  private readonly bookmarkRepo = inject(BookmarkRepository);
  protected readonly auth = inject(AuthService);

  readonly selectedLanguage = signal<SupportedLanguage>('javascript');
  readonly customCode = signal<string | null>(null);
  readonly bookmarked = signal(false);
  readonly bookmarkMessage = signal<string | null>(null);

  private readonly bundle = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('slug') ?? ''),
      switchMap((slug) =>
        this.problemRepo.getBySlug(slug).pipe(
          switchMap((problem) => {
            if (!problem) {
              return of({ problem: null, visualizations: [] as Visualization[] });
            }
            if (problem.visualizationIds.length === 0) {
              return of({ problem, visualizations: [] as Visualization[] });
            }
            return combineLatest(
              problem.visualizationIds.map((id) =>
                this.visRepo.getById(id).pipe(catchError(() => of(null))),
              ),
            ).pipe(
              map((list) => ({
                problem,
                visualizations: list.filter((v): v is Visualization => v !== null),
              })),
            );
          }),
          catchError(() => of({ problem: null, visualizations: [] as Visualization[] })),
        ),
      ),
    ),
    { initialValue: { problem: null, visualizations: [] as Visualization[] } },
  );

  protected readonly problem = computed(() => this.bundle().problem);
  protected readonly visualizations = computed(() => this.bundle().visualizations);

  protected readonly codeDraft = computed(() => {
    const edited = this.customCode();
    if (edited !== null) return edited;
    const starter = this.problem()?.starterCode?.[this.selectedLanguage()];
    return starter ?? `// Write your ${this.selectedLanguage()} solution here`;
  });

  protected difficultyLabel(level: string): string {
    switch (level) {
      case 'beginner':
        return 'Easy';
      case 'intermediate':
        return 'Medium';
      case 'advanced':
        return 'Hard';
      default:
        return level;
    }
  }

  protected onLanguageChange(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    this.selectedLanguage.set((select?.value as SupportedLanguage) ?? 'javascript');
    this.customCode.set(null);
  }

  protected onCodeInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement | null;
    this.customCode.set(textarea?.value ?? '');
  }

  protected async toggleBookmark(): Promise<void> {
    const prob = this.problem();
    const user = this.auth.currentUser();
    if (!prob) return;
    if (!user) {
      this.bookmarkMessage.set('Sign in to bookmark coding problems.');
      return;
    }
    const saved = await this.bookmarkRepo.toggle(user.uid, 'problem', prob.id);
    this.bookmarked.set(saved);
    this.bookmarkMessage.set(saved ? 'Problem bookmarked.' : 'Bookmark removed.');
  }
}
