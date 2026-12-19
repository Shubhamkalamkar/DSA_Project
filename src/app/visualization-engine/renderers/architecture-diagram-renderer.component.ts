import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { DiagramEdge, DiagramNode } from '../../core/models';
import { VisualizationSnapshot } from '../core/visualization-runtime.model';

@Component({
  selector: 'av-architecture-diagram-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-arch-wrap" role="region" aria-label="System architecture diagram">
      <div class="av-zoom-bar">
        <button type="button" (click)="adjustZoom(-0.15)" aria-label="Zoom out">-</button>
        <span>{{ Math.round(zoom() * 100) }}%</span>
        <button type="button" (click)="adjustZoom(0.15)" aria-label="Zoom in">+</button>
        <button type="button" (click)="resetZoom()">Reset View</button>
      </div>

      @if (nodes().length === 0) {
        <p class="av-empty-msg">No architecture nodes defined in initialState.</p>
      } @else {
        <div class="av-svg-viewport">
          <svg
            [attr.viewBox]="viewBox()"
            preserveAspectRatio="xMidYMid meet"
            class="av-arch-svg"
          >
            <defs>
              <marker
                id="av-arrow-default"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" class="av-marker-default" />
              </marker>
              <marker
                id="av-arrow-active"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" class="av-marker-active" />
              </marker>
            </defs>

            @for (edge of resolvedEdges(); track edge.id) {
              <g>
                <line
                  [attr.x1]="edge.x1"
                  [attr.y1]="edge.y1"
                  [attr.x2]="edge.x2"
                  [attr.y2]="edge.y2"
                  [class.av-arch-edge-active]="isEdgeActive(edge.id)"
                  [attr.marker-end]="isEdgeActive(edge.id) ? 'url(#av-arrow-active)' : 'url(#av-arrow-default)'"
                  class="av-arch-edge"
                />
                @if (edge.label) {
                  <text
                    [attr.x]="(edge.x1 + edge.x2) / 2"
                    [attr.y]="(edge.y1 + edge.y2) / 2 - 8"
                    class="av-arch-edge-label"
                  >
                    {{ edge.label }}
                  </text>
                }
              </g>
            }

            @for (node of nodes(); track node.id) {
              <g
                class="av-arch-node"
                (click)="selectedNodeId.set(node.id)"
                role="button"
                [attr.aria-label]="node.label"
              >
                <rect
                  [attr.x]="node.position.x - 68"
                  [attr.y]="node.position.y - 28"
                  width="136"
                  height="56"
                  rx="10"
                  [class.av-node-active]="isNodeActive(node.id)"
                  [class.av-node-selected]="selectedNodeId() === node.id"
                  class="av-arch-box"
                />
                <text [attr.x]="node.position.x" [attr.y]="node.position.y - 4" class="av-arch-cat">
                  {{ node.category }}
                </text>
                <text [attr.x]="node.position.x" [attr.y]="node.position.y + 14" class="av-arch-label">
                  {{ node.label }}
                </text>
                @if (badgeFor(node.id)) {
                  <text
                    [attr.x]="node.position.x + 58"
                    [attr.y]="node.position.y - 14"
                    class="av-arch-badge"
                  >
                    {{ badgeFor(node.id) }}
                  </text>
                }
              </g>
            }
          </svg>
        </div>
      }

      @if (selectedNode()) {
        <aside class="av-node-inspector" role="status">
          <strong>{{ selectedNode()!.label }}</strong>
          <span class="av-cat-tag">({{ selectedNode()!.category }})</span>
          <p>
            {{
              selectedNode()!.description ||
                'Click another component to inspect its role in the request flow.'
            }}
          </p>
        </aside>
      }
    </div>
  `,
  styles: `
    .av-arch-wrap {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      min-width: 0;
      max-width: 100%;
    }

    .av-zoom-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.45rem;
      font-size: 0.84rem;
    }

    .av-zoom-bar button {
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      border-radius: 6px;
      padding: 0.2rem 0.55rem;
      cursor: pointer;
    }

    .av-svg-viewport {
      width: 100%;
      max-width: 100%;
      overflow: hidden;
      border: 1px solid var(--av-border-subtle);
      border-radius: 10px;
      background: var(--av-bg-surface);
    }

    .av-arch-svg {
      width: 100%;
      min-width: 0;
      height: auto;
      aspect-ratio: 680 / 340;
      max-height: 360px;
      display: block;
    }

    .av-marker-default {
      fill: var(--av-text-secondary);
    }

    .av-marker-active {
      fill: var(--ion-color-primary);
    }

    .av-arch-edge {
      stroke: var(--av-text-secondary);
      stroke-width: 2;
      opacity: 0.55;
    }

    .av-arch-edge-active {
      stroke: var(--ion-color-primary);
      stroke-width: 3.5;
      opacity: 1;
      stroke-dasharray: 8 4;
      animation: av-flow 1s linear infinite;
    }

    @keyframes av-flow {
      from {
        stroke-dashoffset: 24;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    .av-arch-edge-label {
      fill: var(--av-text-secondary);
      font-size: 11px;
      text-anchor: middle;
    }

    .av-arch-node {
      cursor: pointer;
    }

    .av-arch-box {
      fill: var(--av-bg-card);
      stroke: var(--av-border-subtle);
      stroke-width: 2;
    }

    .av-arch-box.av-node-active {
      stroke: var(--ion-color-primary);
      stroke-width: 3;
      fill: rgba(79, 70, 229, 0.12);
    }

    .av-arch-box.av-node-selected {
      stroke: var(--ion-color-secondary);
      stroke-width: 3;
    }

    .av-arch-cat {
      fill: var(--ion-color-primary);
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      text-anchor: middle;
    }

    .av-arch-label {
      fill: var(--av-text-primary);
      font-size: 12.5px;
      font-weight: 700;
      text-anchor: middle;
    }

    .av-arch-badge {
      fill: var(--ion-color-success);
      font-size: 10px;
      font-weight: 800;
      text-anchor: end;
    }

    .av-node-inspector {
      padding: 0.75rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      font-size: 0.9rem;
    }

    .av-node-inspector p {
      margin: 0.3rem 0 0;
      color: var(--av-text-secondary);
    }

    .av-cat-tag {
      margin-left: 0.4rem;
      font-size: 0.8rem;
      color: var(--ion-color-primary);
    }

    .av-empty-msg {
      text-align: center;
      color: var(--av-text-secondary);
    }
  `,
})
export class ArchitectureDiagramRendererComponent {
  protected readonly Math = Math;
  readonly snapshot = input.required<VisualizationSnapshot>();

  readonly zoom = signal(1);
  readonly selectedNodeId = signal<string | null>(null);

  protected readonly viewBox = computed(() => {
    const z = this.zoom();
    const width = Math.round(720 / z);
    const height = Math.round(340 / z);
    return `0 0 ${width} ${height}`;
  });

  protected readonly nodes = computed<DiagramNode[]>(() => {
    const raw = this.snapshot().state['nodes'];
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (n): n is DiagramNode =>
        Boolean(n) &&
        typeof n === 'object' &&
        typeof (n as DiagramNode).id === 'string' &&
        Boolean((n as DiagramNode).position),
    );
  });

  protected readonly resolvedEdges = computed(() => {
    const raw = this.snapshot().state['edges'];
    if (!Array.isArray(raw)) return [];
    const nodeMap = new Map(this.nodes().map((n) => [n.id, n]));
    return raw
      .filter((e): e is DiagramEdge => Boolean(e) && typeof e === 'object')
      .map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        return {
          id: e.id,
          label: e.label,
          x1: from.position.x + 68,
          y1: from.position.y,
          x2: to.position.x - 68,
          y2: to.position.y,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  });

  protected readonly selectedNode = computed(() => {
    const id = this.selectedNodeId();
    return id ? this.nodes().find((n) => n.id === id) ?? null : null;
  });

  adjustZoom(delta: number): void {
    this.zoom.update((z) => Math.max(0.6, Math.min(1.6, Number((z + delta).toFixed(2)))));
  }

  resetZoom(): void {
    this.zoom.set(1);
  }

  protected isNodeActive(id: string): boolean {
    return this.snapshot().activeNodeIds.includes(id);
  }

  protected isEdgeActive(id: string): boolean {
    return this.snapshot().activeEdgeIds.includes(id);
  }

  protected badgeFor(nodeId: string): string | null {
    return this.snapshot().statusBadges[nodeId] ?? null;
  }
}
