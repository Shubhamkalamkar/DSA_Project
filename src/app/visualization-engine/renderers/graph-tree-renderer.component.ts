import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  GraphEdgeItem,
  GraphNodeItem,
  VisualizationSnapshot,
} from '../core/visualization-runtime.model';

@Component({
  selector: 'av-graph-tree-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-svg-stage" role="region" aria-label="Tree and graph visualization">
      @if (nodes().length === 0) {
        <p class="av-empty-msg">No nodes defined in initialState.</p>
      } @else {
        <svg viewBox="0 0 680 340" preserveAspectRatio="xMidYMid meet" class="av-graph-svg">
          @for (edge of resolvedEdges(); track edge.id) {
            <line
              [attr.x1]="edge.x1"
              [attr.y1]="edge.y1"
              [attr.x2]="edge.x2"
              [attr.y2]="edge.y2"
              [class.av-edge-active]="isEdgeActive(edge.id)"
              class="av-edge-line"
            />
            @if (edge.weight) {
              <text
                [attr.x]="(edge.x1 + edge.x2) / 2"
                [attr.y]="(edge.y1 + edge.y2) / 2 - 6"
                class="av-edge-label"
              >
                {{ edge.weight }}
              </text>
            }
          }

          @for (node of nodes(); track node.id) {
            <g class="av-graph-node">
              <circle
                [attr.cx]="node.x"
                [attr.cy]="node.y"
                r="22"
                [class.av-node-active]="isNodeActive(node.id)"
                [class.av-node-visited]="isNodeVisited(node.id)"
                class="av-node-circle"
              />
              <text [attr.x]="node.x" [attr.y]="node.y + 5" class="av-node-text">
                {{ node.label }}
              </text>
            </g>
          }
        </svg>

        @if (auxItems().length > 0) {
          <div class="av-aux-bar">
            <span class="av-aux-label">{{ auxLabel() }}:</span>
            @for (item of auxItems(); track $index) {
              <span class="av-aux-pill">{{ item }}</span>
            }
          </div>
        }
      }
    </div>
  `,
  styles: `
    .av-svg-stage {
      width: 100%;
      max-width: 100%;
      overflow: hidden;
    }

    .av-graph-svg {
      width: 100%;
      min-width: 0;
      height: auto;
      aspect-ratio: 680 / 340;
      max-height: 360px;
      display: block;
    }

    .av-edge-line {
      stroke: var(--av-border-subtle);
      stroke-width: 2.5;
    }

    .av-edge-line.av-edge-active {
      stroke: var(--ion-color-primary);
      stroke-width: 4;
    }

    .av-edge-label {
      fill: var(--av-text-secondary);
      font-size: 12px;
      text-anchor: middle;
    }

    .av-node-circle {
      fill: var(--av-bg-card);
      stroke: var(--av-border-subtle);
      stroke-width: 2.5;
    }

    .av-node-circle.av-node-visited {
      stroke: var(--ion-color-success);
      fill: rgba(16, 185, 129, 0.14);
    }

    .av-node-circle.av-node-active {
      fill: rgba(79, 70, 229, 0.22);
      stroke: var(--ion-color-primary);
      stroke-width: 3.5;
    }

    .av-node-text {
      fill: var(--av-text-primary);
      font-size: 13px;
      font-weight: 700;
      text-anchor: middle;
    }

    .av-aux-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      padding: 0.5rem 0.75rem 0.25rem;
      border-top: 1px solid var(--av-border-subtle);
    }

    .av-aux-label {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--av-text-secondary);
    }

    .av-aux-pill {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary-tint);
    }

    .av-empty-msg {
      text-align: center;
      color: var(--av-text-secondary);
    }
  `,
})
export class GraphTreeRendererComponent {
  readonly snapshot = input.required<VisualizationSnapshot>();

  protected readonly nodes = computed<GraphNodeItem[]>(() => {
    const raw = this.snapshot().state['nodes'];
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (n): n is GraphNodeItem =>
        Boolean(n) &&
        typeof n === 'object' &&
        typeof (n as GraphNodeItem).id === 'string' &&
        typeof (n as GraphNodeItem).x === 'number' &&
        typeof (n as GraphNodeItem).y === 'number',
    );
  });

  protected readonly resolvedEdges = computed(() => {
    const raw = this.snapshot().state['edges'];
    if (!Array.isArray(raw)) return [];
    const nodeMap = new Map(this.nodes().map((n) => [n.id, n]));
    return raw
      .filter((e): e is GraphEdgeItem => Boolean(e) && typeof e === 'object')
      .map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        return {
          id: e.id,
          weight: e.weight,
          x1: from.x,
          y1: from.y,
          x2: to.x,
          y2: to.y,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  });

  protected readonly auxLabel = computed(() => {
    const raw = this.snapshot().state['auxLabel'];
    return typeof raw === 'string' && raw ? raw : 'Trace State';
  });

  protected readonly auxItems = computed(() => {
    const raw = this.snapshot().state['auxItems'];
    return Array.isArray(raw) ? raw.map((v) => String(v)) : [];
  });

  protected isNodeActive(id: string): boolean {
    return this.snapshot().activeNodeIds.includes(id);
  }

  protected isNodeVisited(id: string): boolean {
    return this.snapshot().visitedNodeIds.includes(id);
  }

  protected isEdgeActive(id: string): boolean {
    return this.snapshot().activeEdgeIds.includes(id);
  }
}
