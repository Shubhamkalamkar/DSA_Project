import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { VisualizationRendererType } from '../../core/models';
import { VisualizationSnapshot } from '../core/visualization-runtime.model';

@Component({
  selector: 'av-linear-structure-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-linear-stage" role="region" [attr.aria-label]="mode() + ' visualization'">
      @if (items().length === 0) {
        <p class="av-empty-msg">Structure is currently empty.</p>
      } @else if (mode() === 'stack') {
        <div class="av-stack-col">
          <span class="av-label">TOP</span>
          @for (item of reversedItems(); track $index) {
            <div
              class="av-node"
              [class.av-active]="isActive(items().length - 1 - $index)"
            >
              {{ formatItem(item) }}
            </div>
          }
          <span class="av-label">BOTTOM</span>
        </div>
      } @else {
        <div class="av-horizontal-row">
          @if (mode() === 'queue') {
            <span class="av-label">FRONT →</span>
          } @else {
            <span class="av-label">HEAD →</span>
          }
          @for (item of items(); track $index) {
            <div class="av-linked-unit">
              <div class="av-node" [class.av-active]="isActive($index)">
                {{ formatItem(item) }}
              </div>
              @if ($index < items().length - 1) {
                <span class="av-arrow">→</span>
              }
            </div>
          }
          @if (mode() === 'linked-list') {
            <span class="av-arrow">→ NULL</span>
          } @else {
            <span class="av-label">← REAR</span>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .av-linear-stage {
      padding: 0.9rem 0.75rem;
      max-width: 100%;
      overflow-x: auto;
    }

    .av-stack-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.45rem;
    }

    .av-horizontal-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
    }

    .av-linked-unit {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    .av-node {
      min-width: 56px;
      padding: 0.5rem 0.75rem;
      border-radius: 10px;
      border: 2px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      text-align: center;
      font-weight: 700;
      font-size: 0.9rem;
    }

    .av-node.av-active {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.14);
    }

    .av-label,
    .av-arrow {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--av-text-secondary);
    }

    .av-empty-msg {
      text-align: center;
      color: var(--av-text-secondary);
    }
  `,
})
export class LinearStructureRendererComponent {
  readonly snapshot = input.required<VisualizationSnapshot>();
  readonly mode = input.required<VisualizationRendererType>();

  protected readonly items = computed(() => {
    const raw = this.snapshot().state['items'];
    return Array.isArray(raw) ? raw : [];
  });

  protected readonly reversedItems = computed(() => [...this.items()].reverse());

  protected isActive(index: number): boolean {
    return this.snapshot().activeIndices.includes(index);
  }

  protected formatItem(item: unknown): string {
    if (item && typeof item === 'object' && 'label' in item) {
      return String((item as { label: unknown }).label);
    }
    return String(item ?? '');
  }
}
