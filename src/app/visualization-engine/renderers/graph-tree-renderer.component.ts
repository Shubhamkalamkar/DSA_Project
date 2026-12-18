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
        <svg viewBox="0 0 680 340" class="av-graph-svg">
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
      }
    </div>
  `,
  styles: `
    .av-svg-stage {
      width: 100%;
      overflow-x: auto;
    }

    .av-graph-svg {
      width: 100%;
      min-width: 440px;
      height: 300px;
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
    }

    .av-node-circle.av-node-active {
      fill: rgba(79, 70, 229, 0.2);
      stroke: var(--ion-color-primary);
      stroke-width: 3.5;
    }

    .av-node-text {
      fill: var(--av-text-primary);
      font-size: 13px;
      font-weight: 700;
      text-anchor: middle;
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
