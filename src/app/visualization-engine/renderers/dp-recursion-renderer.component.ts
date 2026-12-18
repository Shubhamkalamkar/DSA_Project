import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { VisualizationRendererType } from '../../core/models';
import { VisualizationSnapshot } from '../core/visualization-runtime.model';

@Component({
  selector: 'av-dp-recursion-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-dp-stage" role="region" [attr.aria-label]="mode() + ' visualization'">
      @if (mode() === 'recursion') {
        <div class="av-frames">
          @if (frames().length === 0) {
            <p class="av-empty-msg">Call stack is empty.</p>
          } @else {
            @for (frame of frames(); track $index) {
              <div class="av-frame" [class.av-frame-top]="$index === frames().length - 1">
                <code>{{ formatFrame(frame) }}</code>
              </div>
            }
          }
        </div>
      } @else {
        @if (grid().length === 0) {
          <p class="av-empty-msg">No DP table grid in initialState.</p>
        } @else {
          <table class="av-dp-table">
            <tbody>
              @for (row of grid(); track $index; let r = $index) {
                <tr>
                  @for (cell of row; track $index; let c = $index) {
                    <td [class.av-cell-active]="isCellActive(r, c)">
                      {{ cell }}
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>
        }
      }
    </div>
  `,
  styles: `
    .av-dp-stage {
      padding: 1rem;
      overflow-x: auto;
    }

    .av-frames {
      display: flex;
      flex-direction: column-reverse;
      gap: 0.45rem;
      max-width: 420px;
      margin-inline: auto;
    }

    .av-frame {
      padding: 0.6rem 0.9rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
    }

    .av-frame-top {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.14);
      font-weight: 700;
    }

    .av-dp-table {
      margin-inline: auto;
      border-collapse: collapse;
    }

    .av-dp-table td {
      min-width: 44px;
      height: 44px;
      text-align: center;
      border: 1px solid var(--av-border-subtle);
      font-weight: 600;
    }

    .av-cell-active {
      background: rgba(79, 70, 229, 0.2);
      border-color: var(--ion-color-primary);
    }

    .av-empty-msg {
      text-align: center;
      color: var(--av-text-secondary);
    }
  `,
})
export class DpRecursionRendererComponent {
  readonly snapshot = input.required<VisualizationSnapshot>();
  readonly mode = input.required<VisualizationRendererType>();

  protected readonly grid = computed<unknown[][]>(() => {
    const raw = this.snapshot().state['grid'];
    if (!Array.isArray(raw)) {
      return [];
    }
    return raw
      .map((row) => {
        if (Array.isArray(row)) {
          return row;
        }
        if (row && typeof row === 'object' && Array.isArray((row as { cells?: unknown }).cells)) {
          return (row as { cells: unknown[] }).cells;
        }
        return null;
      })
      .filter((row): row is unknown[] => row !== null);
  });

  protected readonly frames = computed<unknown[]>(() => {
    const raw = this.snapshot().state['frames'];
    return Array.isArray(raw) ? raw : [];
  });

  protected isCellActive(row: number, col: number): boolean {
    const active = this.snapshot().state['activeCell'] as
      | { row?: number; col?: number }
      | undefined;
    return Boolean(active && active.row === row && active.col === col);
  }

  protected formatFrame(frame: unknown): string {
    return typeof frame === 'string' ? frame : JSON.stringify(frame);
  }
}
