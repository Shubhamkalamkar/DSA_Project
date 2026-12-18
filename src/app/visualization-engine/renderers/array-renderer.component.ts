import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { VisualizationSnapshot } from '../core/visualization-runtime.model';

@Component({
  selector: 'av-array-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-array-stage" role="region" aria-label="Array and sorting visualization">
      @if (items().length === 0) {
        <p class="av-empty-msg">No array items in initialState.</p>
      } @else {
        <div class="av-array-bars">
          @for (item of items(); track $index) {
            <div
              class="av-array-cell-wrap"
              [class.av-active]="isActive($index)"
              [class.av-sorted]="isSorted($index)"
            >
              @if (showBars()) {
                <div class="av-bar" [style.height.%]="barHeight($index)"></div>
              }
              <div class="av-box">{{ item }}</div>
              <span class="av-index">[{{ $index }}]</span>
              @for (ptr of pointersAt($index); track ptr) {
                <span class="av-ptr">{{ ptr }}</span>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .av-array-stage {
      padding: 1rem;
      overflow-x: auto;
    }

    .av-array-bars {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 0.65rem;
      min-height: 150px;
    }

    .av-array-cell-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.3rem;
      min-width: 52px;
    }

    .av-bar {
      width: 34px;
      min-height: 16px;
      max-height: 110px;
      border-radius: 6px 6px 0 0;
      background: rgba(79, 70, 229, 0.35);
      transition: height 180ms ease, background-color 180ms ease;
    }

    .av-box {
      min-width: 48px;
      padding: 0.55rem 0.65rem;
      border-radius: 10px;
      border: 2px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      text-align: center;
      font-weight: 700;
      transition: border-color 180ms ease, transform 180ms ease;
    }

    .av-array-cell-wrap.av-active .av-box {
      border-color: var(--ion-color-warning);
      transform: translateY(-3px);
    }

    .av-array-cell-wrap.av-active .av-bar {
      background: var(--ion-color-warning);
    }

    .av-array-cell-wrap.av-sorted .av-box {
      border-color: var(--ion-color-success);
    }

    .av-array-cell-wrap.av-sorted .av-bar {
      background: var(--ion-color-success);
    }

    .av-index {
      font-size: 0.75rem;
      color: var(--av-text-secondary);
    }

    .av-ptr {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--ion-color-primary);
    }

    .av-empty-msg {
      text-align: center;
      color: var(--av-text-secondary);
    }
  `,
})
export class ArrayRendererComponent {
  readonly snapshot = input.required<VisualizationSnapshot>();
  readonly showBars = input<boolean>(true);

  protected readonly items = computed(() => {
    const raw = this.snapshot().state['items'];
    return Array.isArray(raw) ? raw : [];
  });

  private readonly maxNumeric = computed(() => {
    const nums = this.items().filter((v): v is number => typeof v === 'number');
    return nums.length > 0 ? Math.max(...nums.map((n) => Math.abs(n)), 1) : 1;
  });

  protected barHeight(index: number): number {
    const val = this.items()[index];
    if (typeof val !== 'number') return 45;
    return Math.max(15, Math.round((Math.abs(val) / this.maxNumeric()) * 100));
  }

  protected isActive(index: number): boolean {
    return this.snapshot().activeIndices.includes(index);
  }

  protected isSorted(index: number): boolean {
    return this.snapshot().sortedIndices.includes(index);
  }

  protected pointersAt(index: number): string[] {
    return Object.entries(this.snapshot().pointers)
      .filter(([, idx]) => idx === index)
      .map(([name]) => name);
  }
}
