import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { IonButton } from '@ionic/angular';
import { VisualizationSchema } from '../../core/models';
import {
  computeSnapshotAtStep,
  validateVisualizationSchema,
} from '../core/visualization-state-engine';
import { ArchitectureDiagramRendererComponent } from '../renderers/architecture-diagram-renderer.component';
import { ArrayRendererComponent } from '../renderers/array-renderer.component';
import { DpRecursionRendererComponent } from '../renderers/dp-recursion-renderer.component';
import { GraphTreeRendererComponent } from '../renderers/graph-tree-renderer.component';
import { LinearStructureRendererComponent } from '../renderers/linear-structure-renderer.component';

@Component({
  selector: 'av-visualization-player',
  standalone: true,
  imports: [
    IonButton,
    ArrayRendererComponent,
    LinearStructureRendererComponent,
    GraphTreeRendererComponent,
    DpRecursionRendererComponent,
    ArchitectureDiagramRendererComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="av-vis-player av-card"
      [class.av-fullscreen]="fullscreen()"
      aria-label="Interactive visualization player"
    >
      <header class="av-player-head">
        <div>
          @if (title()) {
            <h3>{{ title() }}</h3>
          }
          <span class="av-renderer-tag">{{ schema().rendererType }}</span>
        </div>

        <div class="av-head-meta">
          <span class="av-step-counter">
            Step {{ currentStep() }} / {{ totalSteps() }}
          </span>
          <ion-button size="small" fill="outline" (click)="fullscreen.set(!fullscreen())">
            {{ fullscreen() ? 'Exit Full Screen' : 'Full Screen' }}
          </ion-button>
        </div>
      </header>

      @if (!validation().valid) {
        <div class="av-error-box" role="alert">
          <strong>Unable to render visualization schema:</strong>
          <ul>
            @for (err of validation().errors; track $index) {
              <li>{{ err }}</li>
            }
          </ul>
        </div>
      } @else {
        <div class="av-stage">
          @switch (schema().rendererType) {
            @case ('array') {
              <av-array-renderer [snapshot]="snapshot()" [showBars]="false" />
            }
            @case ('sorting') {
              <av-array-renderer [snapshot]="snapshot()" [showBars]="true" />
            }
            @case ('linked-list') {
              <av-linear-structure-renderer [snapshot]="snapshot()" mode="linked-list" />
            }
            @case ('stack') {
              <av-linear-structure-renderer [snapshot]="snapshot()" mode="stack" />
            }
            @case ('queue') {
              <av-linear-structure-renderer [snapshot]="snapshot()" mode="queue" />
            }
            @case ('tree') {
              <av-graph-tree-renderer [snapshot]="snapshot()" />
            }
            @case ('graph') {
              <av-graph-tree-renderer [snapshot]="snapshot()" />
            }
            @case ('dp-table') {
              <av-dp-recursion-renderer [snapshot]="snapshot()" mode="dp-table" />
            }
            @case ('recursion') {
              <av-dp-recursion-renderer [snapshot]="snapshot()" mode="recursion" />
            }
            @default {
              <av-architecture-diagram-renderer [snapshot]="snapshot()" />
            }
          }
        </div>

        <div class="av-explanation-bar" role="status">
          <strong>Explanation:</strong> {{ snapshot().explanation }}
        </div>

        @if (codeLines().length > 0) {
          <div class="av-code-trace">
            @for (line of codeLines(); track $index; let idx = $index) {
              <div
                class="av-code-line"
                [class.av-code-line-active]="snapshot().codeLine === idx + 1"
              >
                <span class="av-line-num">{{ idx + 1 }}</span>
                <code>{{ line }}</code>
              </div>
            }
          </div>
        } @else if (snapshot().codeLine) {
          <p class="av-muted">Highlighted code line: {{ snapshot().codeLine }}</p>
        }

        <div class="av-timeline-row">
          <input
            type="range"
            min="0"
            [max]="totalSteps()"
            [value]="currentStep()"
            (input)="onTimelineInput($event)"
            aria-label="Visualization timeline"
          />
        </div>

        <div class="av-controls">
          <ion-button size="small" fill="outline" (click)="prevStep()" [disabled]="currentStep() <= 0">
            Previous
          </ion-button>

          @if (playing()) {
            <ion-button size="small" color="warning" (click)="pause()">Pause</ion-button>
          } @else {
            <ion-button size="small" (click)="play()" [disabled]="totalSteps() === 0">
              Play
            </ion-button>
          }

          <ion-button
            size="small"
            fill="outline"
            (click)="nextStep()"
            [disabled]="currentStep() >= totalSteps()"
          >
            Next
          </ion-button>

          <ion-button size="small" fill="outline" (click)="reset()">Reset</ion-button>

          <label class="av-speed-select">
            <span>Speed</span>
            <select [value]="speed()" (change)="onSpeedChange($event)" aria-label="Playback speed">
              <option value="0.5">0.5x</option>
              <option value="1">1x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2x</option>
            </select>
          </label>
        </div>
      }
    </section>
  `,
  styles: `
    .av-vis-player {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .av-vis-player.av-fullscreen {
      position: fixed;
      inset: 12px;
      z-index: 1000;
      overflow-y: auto;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }

    .av-player-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }

    .av-player-head h3 {
      margin: 0;
    }

    .av-renderer-tag {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--ion-color-primary);
    }

    .av-head-meta {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .av-step-counter {
      font-size: 0.88rem;
      font-weight: 600;
    }

    .av-stage {
      border: 1px solid var(--av-border-subtle);
      border-radius: 10px;
      background: var(--av-bg-surface);
      padding: 0.5rem;
    }

    .av-explanation-bar {
      padding: 0.7rem 0.9rem;
      border-radius: 8px;
      border-left: 4px solid var(--ion-color-primary);
      background: var(--av-bg-surface);
      font-size: 0.92rem;
    }

    .av-code-trace {
      border: 1px solid var(--av-border-subtle);
      border-radius: 8px;
      overflow: hidden;
      font-size: 0.86rem;
    }

    .av-code-line {
      display: flex;
      gap: 0.75rem;
      padding: 0.25rem 0.65rem;
    }

    .av-code-line-active {
      background: rgba(79, 70, 229, 0.16);
      font-weight: 600;
    }

    .av-line-num {
      color: var(--av-text-secondary);
      min-width: 1.5rem;
    }

    .av-timeline-row input[type='range'] {
      width: 100%;
    }

    .av-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }

    .av-speed-select {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.85rem;
    }

    .av-speed-select select {
      padding: 0.3rem 0.5rem;
      border-radius: 6px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
    }

    .av-error-box {
      padding: 0.85rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.86rem;
      margin: 0;
    }
  `,
})
export class VisualizationPlayerComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly schema = input.required<VisualizationSchema>();
  readonly title = input<string>('');
  readonly codeSnippet = input<string>('');

  readonly currentStep = signal(0);
  readonly playing = signal(false);
  readonly speed = signal(1);
  readonly fullscreen = signal(false);

  private timerId: ReturnType<typeof setInterval> | null = null;

  protected readonly validation = computed(() => validateVisualizationSchema(this.schema()));
  protected readonly totalSteps = computed(() =>
    Array.isArray(this.schema().events) ? this.schema().events.length : 0,
  );

  protected readonly snapshot = computed(() =>
    computeSnapshotAtStep(this.schema(), this.currentStep()),
  );

  protected readonly codeLines = computed(() => {
    const snippet = this.codeSnippet().trim();
    return snippet ? snippet.split(/\r?\n/) : [];
  });

  constructor() {
    effect(() => {
      // Reset player cleanly when schema input changes
      this.schema();
      this.pause();
      this.currentStep.set(0);
    });

    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  play(): void {
    if (!this.validation().valid || this.totalSteps() === 0) return;
    if (this.currentStep() >= this.totalSteps()) {
      this.currentStep.set(0);
    }
    this.playing.set(true);
    this.restartTimer();
  }

  pause(): void {
    this.playing.set(false);
    this.clearTimer();
  }

  nextStep(): void {
    this.pause();
    this.currentStep.update((s) => Math.min(this.totalSteps(), s + 1));
  }

  prevStep(): void {
    this.pause();
    this.currentStep.update((s) => Math.max(0, s - 1));
  }

  reset(): void {
    this.pause();
    this.currentStep.set(0);
  }

  setSpeed(multiplier: number): void {
    this.speed.set(multiplier);
    if (this.playing()) {
      this.restartTimer();
    }
  }

  protected onTimelineInput(event: Event): void {
    const inputEl = event.target as HTMLInputElement | null;
    const next = Number(inputEl?.value ?? 0);
    this.pause();
    this.currentStep.set(Number.isFinite(next) ? next : 0);
  }

  protected onSpeedChange(event: Event): void {
    const selectEl = event.target as HTMLSelectElement | null;
    const nextSpeed = Number(selectEl?.value ?? 1);
    this.setSpeed(nextSpeed > 0 ? nextSpeed : 1);
  }

  private restartTimer(): void {
    this.clearTimer();
    const intervalMs = Math.max(250, Math.round(1100 / this.speed()));
    this.timerId = setInterval(() => {
      if (this.currentStep() >= this.totalSteps()) {
        this.pause();
        return;
      }
      this.currentStep.update((s) => s + 1);
    }, intervalMs);
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
