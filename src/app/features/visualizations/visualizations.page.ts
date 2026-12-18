import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, map, of, switchMap } from 'rxjs';
import { Visualization } from '../../core/models';
import { VisualizationRepository } from '../../core/repositories';
import { INITIAL_SEED_CATALOG } from '../../infrastructure/seed/seed-catalog.data';
import { VisualizationPlayerComponent } from '../../visualization-engine/event-player/visualization-player.component';

@Component({
  selector: 'av-visualizations-page',
  standalone: true,
  imports: [IonContent, IonButton, VisualizationPlayerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-vis-hub">
        <header class="av-vis-head">
          <div>
            <h1>Universal Visualization Engine</h1>
            <p class="av-muted">
              Schema-driven interactive traces for DSA algorithms and System Design request flows.
            </p>
          </div>
        </header>

        <div class="av-vis-selector" role="navigation" aria-label="Select visualization">
          @for (vis of availableVisualizations(); track vis.id) {
            <ion-button
              size="small"
              [fill]="activeVisualization()?.id === vis.id ? 'solid' : 'outline'"
              (click)="selectedId.set(vis.id)"
            >
              {{ vis.title }}
            </ion-button>
          }
        </div>

        @if (activeVisualization()) {
          <av-visualization-player
            [schema]="activeVisualization()!"
            [title]="activeVisualization()!.title"
          />
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-vis-hub {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .av-vis-head h1 {
      margin: 0 0 0.25rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0;
    }

    .av-vis-selector {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
})
export class VisualizationsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly visRepo = inject(VisualizationRepository, { optional: true });

  readonly selectedId = signal<string | null>(null);

  private readonly routeVisualization = toSignal(
    this.route.paramMap.pipe(
      map((p) => p.get('id')),
      switchMap((id) =>
        id && this.visRepo ? this.visRepo.getById(id).pipe(catchError(() => of(null))) : of(null),
      ),
    ),
    { initialValue: null },
  );

  // Uses published visualization records from seed schemas as interactive sandbox demos
  // when viewing standalone /visualizations without an explicit :id in Firestore.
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

  protected readonly activeVisualization = computed(() => {
    const list = this.availableVisualizations();
    const id = this.selectedId() ?? this.routeVisualization()?.id;
    return (id ? list.find((v) => v.id === id) : list[0]) ?? list[0] ?? null;
  });
}
