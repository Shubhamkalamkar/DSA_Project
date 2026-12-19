import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';
import { catchError, map, of, switchMap } from 'rxjs';
import { ContentBlock } from '../../core/models';
import { VisualizationRepository } from '../../core/repositories';
import { UnsupportedBlockComponent } from '../../shared/components';
import { VisualizationPlayerComponent } from '../../visualization-engine/event-player/visualization-player.component';

export interface FlashcardItem {
  front: string;
  back: string;
}

export interface InterviewQAItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'av-content-block-renderer',
  standalone: true,
  imports: [RouterLink, IonButton, UnsupportedBlockComponent, VisualizationPlayerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (block().type) {
      @case ('heading') {
        @switch (headingLevel()) {
          @case (1) {
            <h1 class="av-blk-heading">{{ str('text') }}</h1>
          }
          @case (3) {
            <h3 class="av-blk-heading">{{ str('text') }}</h3>
          }
          @case (4) {
            <h4 class="av-blk-heading">{{ str('text') }}</h4>
          }
          @default {
            <h2 class="av-blk-heading">{{ str('text') }}</h2>
          }
        }
      }

      @case ('paragraph') {
        <p class="av-blk-paragraph">{{ str('text') }}</p>
      }

      @case ('richText') {
        <div class="av-blk-richtext">
          @if (str('title')) {
            <h3>{{ str('title') }}</h3>
          }
          @for (para of stringArray('paragraphs'); track $index) {
            <p>{{ para }}</p>
          }
          @if (stringArray('paragraphs').length === 0 && str('text')) {
            <p>{{ str('text') }}</p>
          }
        </div>
      }

      @case ('code') {
        <div class="av-blk-code av-card">
          <div class="av-blk-code-header">
            <span class="av-code-lang">{{ str('language') || 'text' }}</span>
            <button type="button" class="av-copy-btn" (click)="copyCode()">
              {{ copied() ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <pre><code>{{ str('code') }}</code></pre>
        </div>
      }

      @case ('image') {
        <figure class="av-blk-figure av-card">
          @if (safeUrl(str('url'))) {
            <img [src]="safeUrl(str('url'))!" [alt]="str('alt') || 'Lesson illustration'" loading="lazy" />
          } @else {
            <p class="av-muted">Image URL is unavailable or invalid.</p>
          }
          @if (str('caption')) {
            <figcaption>{{ str('caption') }}</figcaption>
          }
        </figure>
      }

      @case ('video') {
        <div class="av-blk-video av-card">
          <strong>{{ str('title') || 'Video Resource' }}</strong>
          @if (safeUrl(str('url'))) {
            <video controls preload="metadata" class="av-video-el">
              <source [src]="safeUrl(str('url'))!" />
            </video>
          } @else {
            <p class="av-muted">Video URL is unavailable.</p>
          }
        </div>
      }

      @case ('diagram') {
        <div class="av-blk-vis av-card">
          <span class="av-vis-tag">Diagram</span>
          <h3>{{ str('title') || 'Concept Diagram' }}</h3>
          @if (str('caption')) {
            <p>{{ str('caption') }}</p>
          }
          <ion-button size="small" fill="outline" routerLink="/visualizations">
            Open Visualizer
          </ion-button>
        </div>
      }

      @case ('architectureDiagram') {
        @if (linkedVisualization()) {
          <av-visualization-player
            [schema]="linkedVisualization()!"
            [title]="linkedVisualization()!.title"
            [codeSnippet]="linkedVisualization()!.codeSnippet ?? ''"
          />
        } @else {
          <div class="av-blk-vis av-card">
            <span class="av-vis-tag">Architecture Diagram</span>
            <h3>{{ str('title') || 'System Architecture Flow' }}</h3>
            <p class="av-muted">Linked Visualization ID: {{ str('visualizationId') || 'Configured in CMS' }}</p>
            <ion-button size="small" routerLink="/visualizations">
              Launch Architecture View
            </ion-button>
          </div>
        }
      }

      @case ('visualization') {
        @if (linkedVisualization()) {
          <av-visualization-player
            [schema]="linkedVisualization()!"
            [title]="linkedVisualization()!.title"
            [codeSnippet]="linkedVisualization()!.codeSnippet ?? ''"
          />
        } @else {
          <div class="av-blk-vis av-card">
            <span class="av-vis-tag">Interactive Visualization</span>
            <h3>{{ str('title') || 'Step-by-Step Trace' }}</h3>
            <p class="av-muted">Linked Visualization ID: {{ str('visualizationId') || 'Configured in CMS' }}</p>
            <ion-button size="small" routerLink="/visualizations">
              Open Visualization Player
            </ion-button>
          </div>
        }
      }

      @case ('quiz') {
        <div class="av-blk-quiz av-card">
          <span class="av-vis-tag">Knowledge Check</span>
          <h3>{{ str('title') || 'Lesson Quiz' }}</h3>
          <p class="av-muted">Quiz ID: {{ str('quizId') || 'Attached Quiz' }}</p>
          <ion-button size="small" routerLink="/practice">Open Practice & Quizzes</ion-button>
        </div>
      }

      @case ('flashcards') {
        <div class="av-blk-flashcards">
          @for (card of flashcards(); track $index) {
            <button
              type="button"
              class="av-card av-flashcard"
              (click)="toggleCard($index)"
            >
              <span class="av-vis-tag">{{ flippedCard() === $index ? 'Answer' : 'Prompt' }}</span>
              <p>{{ flippedCard() === $index ? card.back : card.front }}</p>
            </button>
          }
        </div>
      }

      @case ('keyTakeaways') {
        <section class="av-blk-callout av-callout-tip av-card">
          <h3>{{ str('title') || 'Key Takeaways' }}</h3>
          <ul>
            @for (item of stringArray('items'); track $index) {
              <li>{{ item }}</li>
            }
          </ul>
        </section>
      }

      @case ('interviewQuestions') {
        <section class="av-blk-qa av-card">
          <h3>{{ str('title') || 'Interview Questions' }}</h3>
          @for (qa of interviewQuestions(); track $index) {
            <details class="av-qa-item">
              <summary>{{ qa.question }}</summary>
              <p>{{ qa.answer }}</p>
            </details>
          }
        </section>
      }

      @case ('practiceProblem') {
        <div class="av-blk-vis av-card">
          <span class="av-vis-tag">Coding Practice</span>
          <h3>{{ str('title') || 'Related Practice Problem' }}</h3>
          <p class="av-muted">Problem: {{ str('problemSlug') || str('problemId') || 'Practice Challenge' }}</p>
          <ion-button size="small" routerLink="/practice">Solve Problem</ion-button>
        </div>
      }

      @case ('externalResource') {
        <div class="av-blk-resource av-card">
          <strong>{{ str('title') || 'External Reference' }}</strong>
          @if (str('description')) {
            <p class="av-muted">{{ str('description') }}</p>
          }
          @if (safeUrl(str('url'))) {
            <a [href]="safeUrl(str('url'))!" target="_blank" rel="noopener noreferrer">
              Open Resource
            </a>
          } @else {
            <span class="av-muted">Unsafe or invalid URL blocked.</span>
          }
        </div>
      }

      @case ('callout') {
        <aside class="av-blk-callout av-card" [class.av-callout-warn]="str('variant') === 'warning'">
          <strong>{{ str('title') || 'Note' }}</strong>
          <p>{{ str('text') }}</p>
        </aside>
      }

      @case ('comparisonTable') {
        <div class="av-blk-table av-card">
          <table>
            <thead>
              <tr>
                @for (col of stringArray('headers'); track $index) {
                  <th>{{ col }}</th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of tableRows(); track $index) {
                <tr>
                  @for (cell of row; track $index) {
                    <td>{{ cell }}</td>
                  }
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      @case ('stepByStep') {
        <section class="av-blk-steps av-card">
          <h3>{{ str('title') || 'Step-by-Step Explanation' }}</h3>
          <ol>
            @for (step of stringArray('steps'); track $index) {
              <li>{{ step }}</li>
            }
          </ol>
        </section>
      }

      @default {
        <av-unsupported-block [blockType]="block().type" />
      }
    }
  `,
  styles: `
    .av-blk-heading {
      margin: 0.75rem 0 0.25rem;
    }

    .av-blk-paragraph,
    .av-blk-richtext p {
      margin: 0.35rem 0;
      line-height: 1.68;
    }

    .av-blk-code {
      padding: 0;
      overflow: hidden;
      max-width: 100%;
      min-width: 0;
    }

    .av-blk-code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 1rem;
      border-bottom: 1px solid var(--av-border-subtle);
      font-size: 0.8rem;
      text-transform: uppercase;
      color: var(--av-text-secondary);
    }

    .av-copy-btn {
      border: 1px solid var(--av-border-subtle);
      background: transparent;
      color: var(--av-text-primary);
      border-radius: 6px;
      padding: 0.2rem 0.55rem;
      cursor: pointer;
    }

    pre {
      margin: 0;
      padding: 1rem;
      overflow-x: auto;
      font-size: 0.9rem;
    }

    .av-blk-figure {
      margin: 0;
    }

    .av-blk-figure img,
    .av-video-el {
      width: 100%;
      max-height: 420px;
      object-fit: contain;
      border-radius: 8px;
    }

    figcaption {
      margin-top: 0.5rem;
      font-size: 0.875rem;
      color: var(--av-text-secondary);
    }

    .av-vis-tag {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ion-color-primary);
      margin-bottom: 0.35rem;
    }

    .av-blk-vis h3,
    .av-blk-quiz h3 {
      margin: 0.15rem 0 0.4rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-blk-callout {
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-callout-tip {
      border-left-color: var(--ion-color-success);
    }

    .av-callout-warn {
      border-left-color: var(--ion-color-warning);
    }

    .av-blk-flashcards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.75rem;
    }

    .av-flashcard {
      text-align: left;
      cursor: pointer;
      color: var(--av-text-primary);
    }

    .av-qa-item {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--av-border-subtle);
    }

    .av-qa-item summary {
      cursor: pointer;
      font-weight: 600;
    }

    .av-blk-table {
      overflow-x: auto;
      max-width: 100%;
      min-width: 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      text-align: left;
      padding: 0.6rem 0.75rem;
      border-bottom: 1px solid var(--av-border-subtle);
    }
  `,
})
export class ContentBlockRendererComponent {
  private readonly visualizationRepo = inject(VisualizationRepository, { optional: true });

  readonly block = input.required<ContentBlock>();
  protected readonly copied = signal(false);
  protected readonly flippedCard = signal<number | null>(null);

  protected readonly linkedVisualization = toSignal(
    toObservable(this.block).pipe(
      map((blk) => {
        if (blk.type !== 'visualization' && blk.type !== 'architectureDiagram') {
          return '';
        }
        const id = blk.data['visualizationId'];
        return typeof id === 'string' ? id : '';
      }),
      switchMap((id) =>
        id && this.visualizationRepo
          ? this.visualizationRepo.getById(id).pipe(catchError(() => of(null)))
          : of(null),
      ),
    ),
    { initialValue: null },
  );

  protected readonly headingLevel = computed(() => {
    const lvl = this.block().data['level'];
    return typeof lvl === 'number' && lvl >= 1 && lvl <= 4 ? lvl : 2;
  });

  protected str(key: string): string {
    const val = this.block().data[key];
    return typeof val === 'string' ? val : '';
  }

  protected stringArray(key: string): string[] {
    const val = this.block().data[key];
    if (!Array.isArray(val)) {
      return [];
    }
    return val.filter((item): item is string => typeof item === 'string');
  }

  protected flashcards(): FlashcardItem[] {
    const val = this.block().data['cards'];
    if (!Array.isArray(val)) {
      return [];
    }
    return val.filter(
      (item): item is FlashcardItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as FlashcardItem).front === 'string' &&
        typeof (item as FlashcardItem).back === 'string',
    );
  }

  protected interviewQuestions(): InterviewQAItem[] {
    const val = this.block().data['items'];
    if (!Array.isArray(val)) {
      return [];
    }
    return val.filter(
      (item): item is InterviewQAItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as InterviewQAItem).question === 'string' &&
        typeof (item as InterviewQAItem).answer === 'string',
    );
  }

  protected tableRows(): string[][] {
    const val = this.block().data['rows'];
    if (!Array.isArray(val)) {
      return [];
    }
    return val
      .map((row) => {
        if (Array.isArray(row)) {
          return row;
        }
        if (row && typeof row === 'object' && Array.isArray((row as { cells?: unknown }).cells)) {
          return (row as { cells: unknown[] }).cells;
        }
        return null;
      })
      .filter((row): row is unknown[] => row !== null)
      .map((row) => row.map((cell) => (typeof cell === 'string' ? cell : String(cell ?? ''))));
  }

  protected safeUrl(raw: string): string | null {
    if (!raw) {
      return null;
    }
    try {
      const parsed = new URL(raw);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  }

  protected toggleCard(index: number): void {
    this.flippedCard.update((cur) => (cur === index ? null : index));
  }

  protected async copyCode(): Promise<void> {
    const code = this.str('code');
    if (typeof navigator !== 'undefined' && navigator.clipboard && code) {
      try {
        await navigator.clipboard.writeText(code);
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 1500);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    }
  }
}
