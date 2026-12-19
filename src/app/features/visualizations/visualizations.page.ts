import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, map, of, switchMap } from 'rxjs';
import { Visualization } from '../../core/models';
import { VisualizationRepository } from '../../core/repositories';
import { INITIAL_SEED_CATALOG } from '../../infrastructure/seed/seed-catalog.data';
import { VisualizationPlayerComponent } from '../../visualization-engine/event-player/visualization-player.component';

type VisGroupFilter = 'all' | 'dsa' | 'system-design';

const SYSTEM_DESIGN_RENDERERS = new Set([
  'architecture-diagram',
  'request-flow',
  'load-balancer',
  'cache',
  'database',
  'message-queue',
]);

@Component({
  selector: 'av-visualizations-page',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, VisualizationPlayerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-vis-hub">
        <header class="av-page-header">
          <div>
            <span class="av-pill">
              <ion-icon name="pulse-outline" aria-hidden="true"></ion-icon>
              Interactive Engine
            </span>
            <h1>Universal Visualization Hub</h1>
            <p class="av-page-subtitle">
              Step through DSA algorithms and animated System Design request flows.
            </p>
          </div>

          <div class="av-group-tabs" role="tablist" aria-label="Filter visualization category">
            <ion-button
              size="small"
              [fill]="groupFilter() === 'all' ? 'solid' : 'outline'"
              (click)="groupFilter.set('all')"
            >
              All ({{ availableVisualizations().length }})
            </ion-button>
            <ion-button
              size="small"
              [fill]="groupFilter() === 'dsa' ? 'solid' : 'outline'"
              (click)="groupFilter.set('dsa')"
            >
              DSA
            </ion-button>
            <ion-button
              size="small"
              [fill]="groupFilter() === 'system-design' ? 'solid' : 'outline'"
              (click)="groupFilter.set('system-design')"
            >
              System Design
            </ion-button>
          </div>
        </header>

        <div class="av-vis-selector" role="navigation" aria-label="Select visualization">
          @for (vis of filteredVisualizations(); track vis.id) {
            <button
              type="button"
              class="av-vis-chip"
              [class.av-vis-chip-active]="activeVisualization()?.id === vis.id"
              (click)="selectedId.set(vis.id)"
            >
              <span class="av-vis-type">{{ vis.rendererType }}</span>
              <span>{{ vis.title }}</span>
            </button>
          }
        </div>

        @if (activeVisualization()) {
          <av-visualization-player
            [schema]="activeVisualization()!"
            [title]="activeVisualization()!.title"
            [codeSnippet]="activeVisualization()!.codeSnippet ?? ''"
          />
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-vis-hub {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      min-width: 0;
    }

    .av-page-header h1 {
      margin-top: 0.45rem;
    }

    .av-group-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .av-vis-selector {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }

    @media (max-width: 680px) {
      .av-vis-selector {
        flex-wrap: nowrap;
        overflow-x: auto;
        padding-bottom: 0.35rem;
        -webkit-overflow-scrolling: touch;
      }

      .av-vis-chip {
        flex-shrink: 0;
      }
    }

    .av-vis-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.48rem 0.8rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-card);
      color: var(--av-text-primary);
      cursor: pointer;
      font-size: 0.86rem;
      font-weight: 600;
      transition: border-color 150ms ease, transform 150ms ease;
    }

    .av-vis-chip:hover {
      border-color: var(--av-border-strong);
      transform: translateY(-1px);
    }

    .av-vis-chip-active {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.13);
      color: var(--ion-color-primary-tint);
    }

    .av-vis-type {
      font-size: 0.68rem;
      text-transform: uppercase;
      padding: 0.14rem 0.42rem;
      border-radius: 6px;
      background: rgba(6, 182, 212, 0.15);
      color: var(--ion-color-secondary);
    }
  `,
})
export class VisualizationsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly visRepo = inject(VisualizationRepository, { optional: true });

  readonly selectedId = signal<string | null>(null);
  readonly groupFilter = signal<VisGroupFilter>('all');

  private readonly routeVisualization = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('id')),
      switchMap((id) =>
        id && this.visRepo ? this.visRepo.getById(id).pipe(catchError(() => of(null))) : of(null),
      ),
    ),
    { initialValue: null },
  );

  protected readonly availableVisualizations = computed<Visualization[]>(() => {
    const fromRoute = this.routeVisualization();
    const demos = INITIAL_SEED_CATALOG.visualizations.map((v) => ({
      ...v,
      createdAt: '',
      updatedAt: '',
    }));
    if (fromRoute && !demos.some((d) => d.id === fromRoute.id)) {
      return [fromRoute, ...demos];
    }
    return demos;
  });

  protected readonly filteredVisualizations = computed(() => {
    const filter = this.groupFilter();
    const list = this.availableVisualizations();
    if (filter === 'all') return list;
    return list.filter((v) => {
      const isSys = SYSTEM_DESIGN_RENDERERS.has(v.rendererType);
      return filter === 'system-design' ? isSys : !isSys;
    });
  });

  protected readonly activeVisualization = computed(() => {
    const list = this.filteredVisualizations();
    const id = this.selectedId() ?? this.routeVisualization()?.id;
    return (id ? list.find((v) => v.id === id) : list[0]) ?? list[0] ?? null;
  });
}
