import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import {
  CodingProblem,
  ContentStatus,
  DifficultyLevel,
  PracticePlatform,
  ProblemExample,
  SupportedLanguage,
} from '../../core/models';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

type MobileProblemsPane = 'list' | 'editor';

@Component({
  selector: 'av-admin-problems-page',
  standalone: true,
  imports: [ReactiveFormsModule, IonContent, IonButton, IonIcon, AdminNavComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-admin-problems">
        <av-admin-nav />

        <header class="av-problems-head">
          <div>
            <h1>Coding Problems Manager (LeetCode Studio)</h1>
            <p class="av-muted">
              Add, edit, tag (Easy / Medium / Hard), and publish coding challenges directly to the Practice tab.
            </p>
          </div>

          <div class="av-head-btns">
            <button type="button" class="av-chip-btn" (click)="startNewProblem()">
              + New Problem
            </button>
            <button type="button" class="av-chip-btn" (click)="loadLeetCodePreset()">
              LeetCode Preset
            </button>
            <button type="button" class="av-chip-btn" (click)="loadHackerRankPreset()">
              HackerRank Preset
            </button>
          </div>
        </header>

        <div class="av-mobile-tabs-bar" role="tablist" aria-label="Problem studio view">
          <button
            type="button"
            class="av-chip-btn"
            [class.av-chip-active]="mobilePane() === 'list'"
            (click)="mobilePane.set('list')"
          >
            All Problems ({{ problems().length }})
          </button>
          <button
            type="button"
            class="av-chip-btn"
            [class.av-chip-active]="mobilePane() === 'editor'"
            (click)="mobilePane.set('editor')"
          >
            {{ editingId() ? 'Edit Problem' : 'New Problem' }}
          </button>
        </div>

        @if (feedback()) {
          <div class="av-card av-banner" [class.av-banner-err]="isError()" role="status">
            {{ feedback() }}
          </div>
        }

        <div class="av-problems-grid">
          <section
            class="av-card av-list-panel"
            [class.av-mobile-hidden]="mobilePane() !== 'list'"
          >
            <div class="av-list-head">
              <h2>Existing Problems ({{ filteredProblems().length }})</h2>
              <div class="av-diff-chips">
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

            @if (filteredProblems().length === 0) {
              <p class="av-muted">No problems found. Create one using the editor!</p>
            } @else {
              <div class="av-prob-items">
                @for (prob of filteredProblems(); track prob.id) {
                  <button
                    type="button"
                    class="av-prob-item"
                    [class.av-prob-selected]="editingId() === prob.id"
                    (click)="selectProblem(prob)"
                  >
                    <div class="av-prob-item-top">
                      <strong>{{ prob.title }}</strong>
                      <span [class]="'av-pill av-pill-' + prob.difficulty">
                        {{ difficultyLabel(prob.difficulty) }}
                      </span>
                    </div>
                    <div class="av-prob-item-meta">
                      <span>{{ prob.platform || 'leetcode' }}</span>
                      <span>· {{ prob.status }}</span>
                      <span>· {{ prob.tags.join(', ') || 'untagged' }}</span>
                    </div>
                  </button>
                }
              </div>
            }
          </section>

          <section
            class="av-card av-editor-panel"
            [class.av-mobile-hidden]="mobilePane() !== 'editor'"
          >
            <h2>{{ editingId() ? 'Edit Problem' : 'Create LeetCode Problem' }}</h2>

            <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
              <div class="av-two-col">
                <label class="av-field">
                  <span>Problem Title</span>
                  <input
                    type="text"
                    formControlName="title"
                    placeholder="e.g. Best Time to Buy and Sell Stock"
                    (input)="syncSlugFromTitle()"
                  />
                </label>

                <label class="av-field">
                  <span>URL Slug</span>
                  <input type="text" formControlName="slug" placeholder="best-time-to-buy-sell-stock" />
                </label>
              </div>

              <div class="av-two-col">
                <label class="av-field">
                  <span>Platform Track</span>
                  <select formControlName="platform">
                    <option value="leetcode">LeetCode</option>
                    <option value="hackerrank">HackerRank</option>
                    <option value="custom">AlgoVista Custom</option>
                  </select>
                </label>

                <label class="av-field">
                  <span>Difficulty (Easy / Medium / Hard)</span>
                  <select formControlName="difficulty">
                    <option value="beginner">Easy</option>
                    <option value="intermediate">Medium</option>
                    <option value="advanced">Hard</option>
                  </select>
                </label>
              </div>

              <label class="av-field">
                <span>Status</span>
                <select formControlName="status">
                  <option value="draft">Draft</option>
                  @if (auth.hasPermission('content:publish')) {
                    <option value="published">Published</option>
                  }
                </select>
              </label>

              <label class="av-field">
                <span>Problem Description</span>
                <textarea
                  rows="4"
                  formControlName="description"
                  placeholder="Describe the problem statement clearly..."
                ></textarea>
              </label>

              <div class="av-two-col">
                <label class="av-field">
                  <span>Tags (comma-separated)</span>
                  <input type="text" formControlName="tagsCsv" placeholder="array, sliding-window, greedy" />
                </label>

                <label class="av-field">
                  <span>Linked Visualization IDs (comma-separated, optional)</span>
                  <input type="text" formControlName="visualizationIdsCsv" placeholder="vis-array-compare-swap" />
                </label>
              </div>

              <label class="av-field">
                <span>Constraints (one per line)</span>
                <textarea
                  rows="3"
                  formControlName="constraintsLines"
                  placeholder="1 <= nums.length <= 10^5&#10;-10^9 <= nums[i] <= 10^9"
                ></textarea>
              </label>

              <div class="av-examples-box">
                <div class="av-examples-head">
                  <span>Sample Examples ({{ examples().length }})</span>
                  <button type="button" class="av-chip-btn" (click)="addExample()">+ Add Example</button>
                </div>

                @for (ex of examples(); track $index; let idx = $index) {
                  <div class="av-example-card">
                    <div class="av-example-row-head">
                      <strong>Example {{ idx + 1 }}</strong>
                      @if (examples().length > 1) {
                        <button type="button" class="av-remove-btn" (click)="removeExample(idx)">
                          Remove
                        </button>
                      }
                    </div>
                    <input
                      type="text"
                      [value]="ex.input"
                      (input)="updateExample(idx, 'input', $event)"
                      placeholder="Input: nums = [7,1,5,3,6,4]"
                    />
                    <input
                      type="text"
                      [value]="ex.output"
                      (input)="updateExample(idx, 'output', $event)"
                      placeholder="Output: 5"
                    />
                    <input
                      type="text"
                      [value]="ex.explanation ?? ''"
                      (input)="updateExample(idx, 'explanation', $event)"
                      placeholder="Explanation (optional)"
                    />
                  </div>
                }
              </div>

              <div class="av-starter-box">
                <div class="av-examples-head">
                  <span>Starter Code Templates</span>
                  <div class="av-lang-tabs">
                    @for (lang of languages; track lang.value) {
                      <button
                        type="button"
                        class="av-chip-btn"
                        [class.av-chip-active]="activeLang() === lang.value"
                        (click)="activeLang.set(lang.value)"
                      >
                        {{ lang.label }}
                      </button>
                    }
                  </div>
                </div>

                <textarea
                  rows="5"
                  class="av-mono"
                  [value]="starterCodeMap()[activeLang()] ?? ''"
                  (input)="updateStarterCode(activeLang(), $event)"
                  [placeholder]="'Starter code for ' + activeLang()"
                ></textarea>
              </div>

              <div class="av-submit-row">
                <ion-button type="submit" [disabled]="form.invalid || saving()">
                  <ion-icon slot="start" name="checkmark-circle-outline"></ion-icon>
                  {{ saving() ? 'Saving...' : 'Save Problem' }}
                </ion-button>
                @if (editingId()) {
                  <ion-button type="button" fill="outline" (click)="startNewProblem()">
                    Cancel Edit
                  </ion-button>
                }
              </div>
            </form>
          </section>
        </div>
      </div>
    </ion-content>
  `,
  styles: `
    .av-admin-problems,
    .av-list-panel,
    .av-editor-panel,
    .av-form {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      min-width: 0;
      max-width: 100%;
    }

    .av-problems-head,
    .av-list-head,
    .av-examples-head,
    .av-example-row-head,
    .av-prob-item-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.65rem;
    }

    h1,
    h2 {
      margin: 0;
    }

    .av-muted {
      margin: 0.25rem 0 0;
      color: var(--av-text-secondary);
      font-size: 0.88rem;
    }

    .av-head-btns,
    .av-diff-chips,
    .av-lang-tabs,
    .av-submit-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .av-mobile-tabs-bar {
      display: none;
      gap: 0.5rem;
    }

    .av-banner {
      border-left: 4px solid var(--ion-color-success);
    }

    .av-banner-err {
      border-left-color: var(--ion-color-danger);
      color: var(--ion-color-danger);
    }

    .av-problems-grid {
      display: grid;
      grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
      gap: 1.15rem;
      align-items: start;
    }

    .av-prob-items {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      max-height: 620px;
      overflow-y: auto;
    }

    .av-prob-item {
      width: 100%;
      padding: 0.72rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: inherit;
      text-align: left;
      cursor: pointer;
    }

    .av-prob-selected {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.12);
    }

    .av-prob-item-meta {
      margin-top: 0.25rem;
      font-size: 0.78rem;
      color: var(--av-text-secondary);
    }

    .av-two-col {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0.75rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.28rem;
      font-size: 0.85rem;
      font-weight: 600;
      min-width: 0;
    }

    .av-field input,
    .av-field textarea,
    .av-field select,
    .av-example-card input,
    .av-mono {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      padding: 0.55rem 0.72rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-family: inherit;
      font-size: 0.9rem;
    }

    .av-mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.82rem;
    }

    .av-examples-box,
    .av-starter-box {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      padding: 0.85rem;
      border-radius: 12px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
    }

    .av-example-card {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      padding: 0.65rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
    }

    .av-remove-btn {
      border: none;
      background: transparent;
      color: var(--ion-color-danger);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    @media (max-width: 940px) {
      .av-mobile-tabs-bar {
        display: flex;
      }

      .av-problems-grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .av-mobile-hidden {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .av-two-col {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class AdminProblemsPage {
  private readonly fb = inject(FormBuilder);
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly editingId = signal<string | null>(null);
  protected readonly mobilePane = signal<MobileProblemsPane>('list');
  protected readonly difficultyFilter = signal<DifficultyLevel | 'all'>('all');
  protected readonly saving = signal(false);
  protected readonly feedback = signal<string | null>(null);
  protected readonly isError = signal(false);
  protected readonly activeLang = signal<SupportedLanguage>('javascript');

  protected readonly languages: { value: SupportedLanguage; label: string }[] = [
    { value: 'javascript', label: 'JS' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
  ];

  protected readonly examples = signal<ProblemExample[]>([
    {
      input: 'nums = [2, 7, 11, 15], target = 9',
      output: '[0, 1]',
      explanation: 'nums[0] + nums[1] == 9.',
    },
  ]);

  protected readonly starterCodeMap = signal<Partial<Record<SupportedLanguage, string>>>({
    javascript: 'function solve(input) {\n  // Write your solution here\n}',
    python: 'def solve(nums):\n    pass',
    java: 'class Solution {\n  public int solve(int[] nums) {\n    return 0;\n  }\n}',
    cpp: '#include <vector>\nusing namespace std;\nint solve(vector<int>& nums) {\n  return 0;\n}',
  });

  protected readonly problems = toSignal(
    this.cms.listAllProblems().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  protected readonly filteredProblems = computed(() => {
    const diff = this.difficultyFilter();
    return this.problems().filter((p) => diff === 'all' || p.difficulty === diff);
  });

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    slug: ['', [Validators.required]],
    platform: ['leetcode' as PracticePlatform],
    difficulty: ['beginner' as DifficultyLevel],
    status: ['published' as ContentStatus],
    description: ['', [Validators.required]],
    tagsCsv: ['array, two-pointers'],
    constraintsLines: ['1 <= nums.length <= 10^5'],
    visualizationIdsCsv: [''],
  });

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

  protected syncSlugFromTitle(): void {
    if (!this.editingId()) {
      this.form.controls.slug.setValue(this.cms.slugify(this.form.controls.title.value));
    }
  }

  protected selectProblem(prob: CodingProblem): void {
    this.editingId.set(prob.id);
    this.mobilePane.set('editor');
    this.feedback.set(null);
    this.form.patchValue({
      title: prob.title,
      slug: prob.slug,
      platform: prob.platform ?? 'leetcode',
      difficulty: prob.difficulty,
      status: prob.status,
      description: prob.description,
      tagsCsv: prob.tags.join(', '),
      constraintsLines: prob.constraints.join('\n'),
      visualizationIdsCsv: prob.visualizationIds.join(', '),
    });
    this.examples.set(
      prob.examples.length > 0
        ? prob.examples.map((e) => ({ ...e }))
        : [{ input: '', output: '' }],
    );
    this.starterCodeMap.set({ ...(prob.starterCode ?? {}) });
  }

  protected startNewProblem(): void {
    this.editingId.set(null);
    this.mobilePane.set('editor');
    this.feedback.set(null);
    this.form.reset({
      title: '',
      slug: '',
      platform: 'leetcode',
      difficulty: 'beginner',
      status: this.auth.hasPermission('content:publish') ? 'published' : 'draft',
      description: '',
      tagsCsv: 'array',
      constraintsLines: '1 <= nums.length <= 10^5',
      visualizationIdsCsv: '',
    });
    this.examples.set([{ input: '', output: '', explanation: '' }]);
    this.starterCodeMap.set({
      javascript: 'function solve(nums) {\n  \n}',
      python: 'def solve(nums):\n    pass',
      java: 'class Solution {\n  public int solve(int[] nums) {\n    return 0;\n  }\n}',
      cpp: 'int solve(vector<int>& nums) {\n  return 0;\n}',
    });
  }

  protected loadLeetCodePreset(): void {
    this.editingId.set(null);
    this.mobilePane.set('editor');
    this.feedback.set(null);
    this.form.patchValue({
      title: 'Best Time to Buy and Sell Stock',
      slug: 'best-time-to-buy-and-sell-stock',
      platform: 'leetcode',
      difficulty: 'beginner',
      status: this.auth.hasPermission('content:publish') ? 'published' : 'draft',
      description:
        'You are given an array prices where prices[i] is the price of a given stock on day i. Maximize your profit by choosing a single day to buy and a future day to sell.',
      tagsCsv: 'array, greedy, sliding-window',
      constraintsLines: '1 <= prices.length <= 10^5\n0 <= prices[i] <= 10^4',
      visualizationIdsCsv: 'vis-dsa-sliding-window',
    });
    this.examples.set([
      {
        input: 'prices = [7, 1, 5, 3, 6, 4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 5.',
      },
      {
        input: 'prices = [7, 6, 4, 3, 1]',
        output: '0',
        explanation: 'No profitable transaction is possible.',
      },
    ]);
    this.starterCodeMap.set({
      javascript: 'function maxProfit(prices) {\n  // Track minPrice and bestProfit\n}',
      python: 'def max_profit(prices: list[int]) -> int:\n    pass',
      java: 'class Solution {\n  public int maxProfit(int[] prices) {\n    return 0;\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nint maxProfit(vector<int>& prices) {\n  return 0;\n}',
    });
  }

  protected loadHackerRankPreset(): void {
    this.editingId.set(null);
    this.mobilePane.set('editor');
    this.feedback.set(null);
    this.form.patchValue({
      title: 'Mini-Max Sum',
      slug: 'mini-max-sum',
      platform: 'hackerrank',
      difficulty: 'beginner',
      status: this.auth.hasPermission('content:publish') ? 'published' : 'draft',
      description:
        'Given five positive integers, find the minimum and maximum values that can be calculated by summing exactly four of the five integers.',
      tagsCsv: 'array, greedy',
      constraintsLines: '1 <= arr[i] <= 10^9\narr.length == 5',
      visualizationIdsCsv: 'vis-dsa-fundamentals',
    });
    this.examples.set([
      {
        input: 'arr = [1, 3, 5, 7, 9]',
        output: '16 24',
        explanation: 'Min sum excludes 9 (1+3+5+7=16); Max sum excludes 1 (3+5+7+9=24).',
      },
    ]);
    this.starterCodeMap.set({
      javascript: 'function miniMaxSum(arr) {\n  // total - max, total - min\n}',
      python: 'def mini_max_sum(arr: list[int]) -> list[int]:\n    pass',
      java: 'class Solution {\n  public long[] miniMaxSum(int[] arr) {\n    return new long[]{0, 0};\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nvector<long long> miniMaxSum(vector<int>& arr) {\n  return {0, 0};\n}',
    });
  }

  protected addExample(): void {
    this.examples.update((list) => [...list, { input: '', output: '', explanation: '' }]);
  }

  protected removeExample(index: number): void {
    this.examples.update((list) => list.filter((_, i) => i !== index));
  }

  protected updateExample(index: number, field: keyof ProblemExample, event: Event): void {
    const val = (event.target as HTMLInputElement | null)?.value ?? '';
    this.examples.update((list) =>
      list.map((item, i) => (i === index ? { ...item, [field]: val } : item)),
    );
  }

  protected updateStarterCode(lang: SupportedLanguage, event: Event): void {
    const val = (event.target as HTMLTextAreaElement | null)?.value ?? '';
    this.starterCodeMap.update((curr) => ({ ...curr, [lang]: val }));
  }

  protected async onSave(): Promise<void> {
    if (this.form.invalid) return;
    this.saving.set(true);
    this.feedback.set(null);
    this.isError.set(false);

    const val = this.form.getRawValue();
    const cleanedExamples = this.examples()
      .map((ex) => ({
        input: ex.input.trim(),
        output: ex.output.trim(),
        ...(ex.explanation?.trim() ? { explanation: ex.explanation.trim() } : {}),
      }))
      .filter((ex) => ex.input || ex.output);

    const splitCsv = (raw: string): string[] =>
      raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

    const payload: CodingProblem = {
      id: this.editingId() ?? this.cms.createId('prob'),
      title: val.title.trim(),
      slug: this.cms.slugify(val.slug),
      description: val.description.trim(),
      difficulty: val.difficulty,
      tags: splitCsv(val.tagsCsv),
      constraints: val.constraintsLines
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      examples: cleanedExamples,
      supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
      starterCode: this.starterCodeMap(),
      visualizationIds: splitCsv(val.visualizationIdsCsv),
      platform: val.platform,
      status: val.status,
    };

    try {
      const saved = await this.cms.saveProblem(payload);
      this.editingId.set(saved.id);
      this.feedback.set(`Problem "${saved.title}" saved (${saved.status}).`);
    } catch (error) {
      this.isError.set(true);
      this.feedback.set(error instanceof Error ? error.message : 'Unable to save problem.');
    } finally {
      this.saving.set(false);
    }
  }
}
