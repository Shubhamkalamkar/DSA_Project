import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { CodingProblem, DifficultyLevel, PracticePlatform } from '../../core/models';
import { ProblemRepository, QuizRepository } from '../../core/repositories';
import { EmptyStateComponent } from '../../shared/components';

type PracticeTab = 'all' | 'leetcode' | 'hackerrank' | 'quizzes';

@Component({
  selector: 'av-practice-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, IonIcon, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-practice">
        <header class="av-card av-practice-hero">
          <div class="av-hero-copy">
            <span class="av-pill">
              <ion-icon name="code-slash-outline" aria-hidden="true"></ion-icon>
              Coding Arena
            </span>
            <h1>LeetCode, HackerRank & Quizzes</h1>
            <p class="av-page-subtitle">
              Switch between LeetCode and HackerRank problem tracks, filter by Easy, Medium, or Hard, and practice in 4 languages.
            </p>
          </div>

          <div class="av-diff-summary" aria-label="Problem difficulty counts">
            <div class="av-diff-box av-diff-all">
              <strong>{{ platformScopedProblems().length }}</strong>
              <span>Total</span>
            </div>
            <div class="av-diff-box av-diff-easy">
              <strong>{{ easyCount() }}</strong>
              <span>Easy</span>
            </div>
            <div class="av-diff-box av-diff-medium">
              <strong>{{ mediumCount() }}</strong>
              <span>Medium</span>
            </div>
            <div class="av-diff-box av-diff-hard">
              <strong>{{ hardCount() }}</strong>
              <span>Hard</span>
            </div>
          </div>
        </header>

        <div class="av-controls-bar">
          <div class="av-tab-pills" role="tablist" aria-label="Practice track tabs">
            <button
              type="button"
              class="av-chip-btn"
              [class.av-chip-active]="activeTab() === 'all'"
              (click)="selectTab('all')"
            >
              All Problems ({{ problems().length }})
            </button>
            <button
              type="button"
              class="av-chip-btn"
              [class.av-chip-active]="activeTab() === 'leetcode'"
              (click)="selectTab('leetcode')"
            >
              LeetCode ({{ leetcodeCount() }})
            </button>
            <button
              type="button"
              class="av-chip-btn"
              [class.av-chip-active]="activeTab() === 'hackerrank'"
              (click)="selectTab('hackerrank')"
            >
              HackerRank ({{ hackerrankCount() }})
            </button>
            <button
              type="button"
              class="av-chip-btn"
              [class.av-chip-active]="activeTab() === 'quizzes'"
              (click)="selectTab('quizzes')"
            >
              Quizzes ({{ activeQuizzes().length }})
            </button>
          </div>

          @if (activeTab() !== 'quizzes') {
            <div class="av-filter-row">
              <div class="av-search-wrap av-practice-search">
                <ion-icon name="search-outline" aria-hidden="true"></ion-icon>
                <input
                  type="search"
                  placeholder="Search problems or tags..."
                  [value]="searchTerm()"
                  (input)="onSearch($event)"
                  aria-label="Search coding problems"
                />
              </div>

              <div class="av-diff-pills" role="group" aria-label="Filter by difficulty">
                <button
                  type="button"
                  class="av-chip-btn"
                  [class.av-chip-active]="difficultyFilter() === 'all'"
                  (click)="difficultyFilter.set('all')"
                >
                  All
                </button>
                <button
                  type="button"
                  class="av-chip-btn"
                  [class.av-chip-active]="difficultyFilter() === 'beginner'"
                  (click)="difficultyFilter.set('beginner')"
                >
                  Easy
                </button>
                <button
                  type="button"
                  class="av-chip-btn"
                  [class.av-chip-active]="difficultyFilter() === 'intermediate'"
                  (click)="difficultyFilter.set('intermediate')"
                >
                  Medium
                </button>
                <button
                  type="button"
                  class="av-chip-btn"
                  [class.av-chip-active]="difficultyFilter() === 'advanced'"
                  (click)="difficultyFilter.set('advanced')"
                >
                  Hard
                </button>
              </div>
            </div>

            @if (availableTags().length > 0) {
              <div class="av-tag-strip" aria-label="Filter by topic tag">
                <button
                  type="button"
                  class="av-tag-filter"
                  [class.av-tag-filter-active]="selectedTag() === null"
                  (click)="selectedTag.set(null)"
                >
                  All Topics
                </button>
                @for (tag of availableTags(); track tag) {
                  <button
                    type="button"
                    class="av-tag-filter"
                    [class.av-tag-filter-active]="selectedTag() === tag"
                    (click)="selectedTag.set(selectedTag() === tag ? null : tag)"
                  >
                    #{{ tag }}
                  </button>
                }
              </div>
            }
          }
        </div>

        @if (activeTab() !== 'quizzes') {
          @if (filteredProblems().length === 0) {
            <av-empty-state
              icon="code-slash-outline"
              title="No Matching Problems"
              message="Try clearing your search or difficulty filter, or add new LeetCode/HackerRank problems from Admin CMS."
            />
          } @else {
            <section class="av-problem-list" aria-label="Coding problems list">
              @for (prob of filteredProblems(); track prob.id; let idx = $index) {
                <a
                  [routerLink]="['/practice/problems', prob.slug]"
                  class="av-card av-card-interactive av-problem-row"
                >
                  <div class="av-prob-main">
                    <span class="av-prob-num">#{{ idx + 1 }}</span>
                    <div class="av-prob-info">
                      <div class="av-prob-title-row">
                        <h3>{{ prob.title }}</h3>
                        <span [class]="'av-pill av-pill-' + prob.difficulty">
                          {{ difficultyLabel(prob.difficulty) }}
                        </span>
                        <span class="av-mini-pill">
                          {{ platformLabel(prob.platform) }}
                        </span>
                        @if (prob.visualizationIds.length > 0) {
                          <span class="av-mini-pill">
                            <ion-icon name="pulse-outline" aria-hidden="true"></ion-icon>
                            Visualizer
                          </span>
                        }
                      </div>
                      <p class="av-desc">{{ prob.description }}</p>
                      <div class="av-tags">
                        @for (tag of prob.tags; track tag) {
                          <span class="av-tag">#{{ tag }}</span>
                        }
                      </div>
                    </div>
                  </div>

                  <div class="av-prob-right">
                    <span class="av-lang-count">
                      {{ prob.supportedLanguages.length }} langs
                    </span>
                    <span class="av-solve-cue">Solve →</span>
                  </div>
                </a>
              }
            </section>
          }
        } @else {
          @if (activeQuizzes().length === 0) {
            <av-empty-state
              icon="school-outline"
              title="No Published Quizzes Yet"
              message="Published quizzes will appear here once added."
            />
          } @else {
            <section class="av-grid" aria-label="Knowledge check quizzes">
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
      gap: 1.15rem;
      min-width: 0;
    }

    .av-practice-hero {
      background: var(--av-gradient-hero), var(--av-bg-card);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .av-hero-copy h1 {
      margin: 0.45rem 0 0;
      font-size: clamp(1.35rem, 2.8vw, 1.95rem);
    }

    .av-diff-summary {
      display: grid;
      grid-template-columns: repeat(4, minmax(60px, 1fr));
      gap: 0.5rem;
      flex: 0 1 360px;
      width: 100%;
    }

    .av-diff-box {
      padding: 0.6rem 0.65rem;
      border-radius: 12px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      text-align: center;
    }

    .av-diff-box strong {
      display: block;
      font-size: 1.2rem;
      line-height: 1.1;
    }

    .av-diff-box span {
      font-size: 0.72rem;
      color: var(--av-text-secondary);
      font-weight: 600;
    }

    .av-diff-easy strong {
      color: #10b981;
    }

    .av-diff-medium strong {
      color: #f59e0b;
    }

    .av-diff-hard strong {
      color: #ef4444;
    }

    .av-controls-bar {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-width: 0;
    }

    .av-filter-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
    }

    .av-practice-search {
      flex: 1 1 260px;
      height: 44px;
    }

    .av-tab-pills,
    .av-diff-pills,
    .av-tag-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      align-items: center;
    }

    .av-tag-strip {
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 0.2rem;
    }

    .av-tag-filter {
      flex-shrink: 0;
      padding: 0.28rem 0.62rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-secondary);
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
    }

    .av-tag-filter-active {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary-tint);
    }

    .av-problem-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-problem-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.85rem;
      text-decoration: none;
      color: inherit;
      padding: 1rem 1.1rem;
    }

    .av-prob-main {
      display: flex;
      align-items: flex-start;
      gap: 0.8rem;
      flex: 1 1 280px;
      min-width: 0;
    }

    .av-prob-num {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary-tint);
      font-size: 0.8rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .av-prob-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .av-prob-title-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
    }

    .av-prob-title-row h3,
    .av-card-item h3 {
      margin: 0;
      font-size: 1.05rem;
    }

    .av-desc {
      margin: 0;
      color: var(--av-text-secondary);
      font-size: 0.88rem;
      line-height: 1.48;
    }

    .av-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .av-tag {
      font-size: 0.72rem;
      padding: 0.14rem 0.45rem;
      border-radius: 6px;
      border: 1px solid var(--av-border-subtle);
      color: var(--av-text-secondary);
    }

    .av-prob-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-shrink: 0;
    }

    .av-lang-count {
      font-size: 0.78rem;
      color: var(--av-text-secondary);
    }

    .av-solve-cue {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--ion-color-primary-tint);
    }

    .av-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .av-card-item {
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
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

  protected readonly activeTab = signal<PracticeTab>('all');
  protected readonly searchTerm = signal('');
  protected readonly difficultyFilter = signal<DifficultyLevel | 'all'>('all');
  protected readonly selectedTag = signal<string | null>(null);

  protected readonly problems = toSignal(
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

  protected readonly leetcodeCount = computed(
    () => this.problems().filter((p) => this.resolvePlatform(p) === 'leetcode').length,
  );
  protected readonly hackerrankCount = computed(
    () => this.problems().filter((p) => this.resolvePlatform(p) === 'hackerrank').length,
  );

  protected readonly platformScopedProblems = computed(() => {
    const tab = this.activeTab();
    if (tab === 'leetcode' || tab === 'hackerrank') {
      return this.problems().filter((p) => this.resolvePlatform(p) === tab);
    }
    return this.problems();
  });

  protected readonly easyCount = computed(
    () => this.platformScopedProblems().filter((p) => p.difficulty === 'beginner').length,
  );
  protected readonly mediumCount = computed(
    () => this.platformScopedProblems().filter((p) => p.difficulty === 'intermediate').length,
  );
  protected readonly hardCount = computed(
    () => this.platformScopedProblems().filter((p) => p.difficulty === 'advanced').length,
  );

  protected readonly availableTags = computed(() => {
    const tagSet = new Set<string>();
    for (const p of this.platformScopedProblems()) {
      for (const t of p.tags) {
        tagSet.add(t);
      }
    }
    return Array.from(tagSet).sort();
  });

  protected readonly filteredProblems = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const diff = this.difficultyFilter();
    const tag = this.selectedTag();
    return this.platformScopedProblems().filter((p) => {
      if (diff !== 'all' && p.difficulty !== diff) return false;
      if (tag && !p.tags.includes(tag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  });

  protected selectTab(tab: PracticeTab): void {
    this.activeTab.set(tab);
    this.selectedTag.set(null);
  }

  protected resolvePlatform(prob: CodingProblem): PracticePlatform {
    return prob.platform ?? 'leetcode';
  }

  protected platformLabel(platform?: PracticePlatform): string {
    switch (platform) {
      case 'hackerrank':
        return 'HackerRank';
      case 'custom':
        return 'AlgoVista';
      case 'leetcode':
      default:
        return 'LeetCode';
    }
  }

  protected difficultyLabel(level: DifficultyLevel): string {
    switch (level) {
      case 'beginner':
        return 'Easy';
      case 'intermediate':
        return 'Medium';
      case 'advanced':
        return 'Hard';
    }
  }

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    this.searchTerm.set(input?.value ?? '');
  }
}
