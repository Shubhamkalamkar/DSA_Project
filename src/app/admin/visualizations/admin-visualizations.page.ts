import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth';
import {
  ContentStatus,
  VisualizationEvent,
  VisualizationRendererType,
  VisualizationSchema,
} from '../../core/models';
import { SUPPORTED_RENDERER_TYPES } from '../../visualization-engine/core/visualization-runtime.model';
import { VisualizationPlayerComponent } from '../../visualization-engine/event-player/visualization-player.component';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-visualizations-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonContent,
    IonButton,
    AdminNavComponent,
    VisualizationPlayerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />
        <h1>Visualization Builder</h1>

        @if (feedback()) {
          <div class="av-card av-banner" role="status">{{ feedback() }}</div>
        }

        <div class="av-vis-builder-grid">
          <section class="av-card">
            <h2>Schema Editor</h2>
            <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
              <label class="av-field">
                <span>Title</span>
                <input type="text" formControlName="title" />
              </label>

              <label class="av-field">
                <span>Renderer Type</span>
                <select formControlName="rendererType">
                  @for (rt of rendererTypes; track rt) {
                    <option [value]="rt">{{ rt }}</option>
                  }
                </select>
              </label>

              <div class="av-two-col">
                <label class="av-field">
                  <span>Course ID</span>
                  <input type="text" formControlName="courseId" />
                </label>

                <label class="av-field">
                  <span>Topic ID</span>
                  <input type="text" formControlName="topicId" />
                </label>
              </div>

              <label class="av-field">
                <span>Initial State (JSON)</span>
                <textarea rows="5" formControlName="initialStateJson"></textarea>
              </label>

              <label class="av-field">
                <span>Events (JSON Array)</span>
                <textarea rows="7" formControlName="eventsJson"></textarea>
              </label>

              <label class="av-field">
                <span>Status</span>
                <select formControlName="status">
                  <option value="draft">Draft</option>
                  @if (auth.hasPermission('content:publish')) {
                    <option value="published">Published</option>
                  }
                </select>
              </label>

              <ion-button type="submit" [disabled]="form.invalid || saving()">
                {{ saving() ? 'Saving...' : 'Validate & Save Visualization' }}
              </ion-button>
            </form>
          </section>

          <section>
            <h2>Live Preview</h2>
            @if (previewResult().error) {
              <div class="av-card av-error-box">{{ previewResult().error }}</div>
            } @else {
              <av-visualization-player
                [schema]="previewResult().schema!"
                [title]="form.controls.title.value"
              />
            }
          </section>
        </div>
      </div>
    </ion-content>
  `,
  styles: `
    h1 {
      margin-top: 0;
    }

    .av-banner {
      margin-bottom: 1rem;
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-vis-builder-grid {
      display: grid;
      grid-template-columns: minmax(300px, 460px) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
    }

    .av-form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      font-size: 0.86rem;
      font-weight: 500;
    }

    .av-field input,
    .av-field textarea,
    .av-field select {
      padding: 0.5rem 0.7rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-family: inherit;
    }

    .av-field textarea {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.82rem;
    }

    .av-error-box {
      border-left: 4px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
    }

    @media (max-width: 900px) {
      .av-vis-builder-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class AdminVisualizationsPage {
  private readonly fb = inject(FormBuilder);
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly rendererTypes = SUPPORTED_RENDERER_TYPES;
  protected readonly saving = signal(false);
  protected readonly feedback = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    title: ['Array Compare & Swap', [Validators.required]],
    rendererType: ['array' as VisualizationRendererType],
    courseId: ['course-dsa-roadmap', [Validators.required]],
    topicId: ['topic-dsa-array-basics', [Validators.required]],
    initialStateJson: ['{\n  "items": [10, 20, 30, 40]\n}'],
    eventsJson: [
      '[\n  {\n    "id": "step-1",\n    "type": "compare",\n    "indices": [0, 1],\n    "explanation": "Compare the first two values."\n  },\n  {\n    "id": "step-2",\n    "type": "swap",\n    "indices": [0, 1],\n    "explanation": "Swap the values."\n  }\n]',
    ],
    status: ['draft' as ContentStatus],
  });

  protected readonly previewResult = computed<{
    schema: VisualizationSchema | null;
    error: string | null;
  }>(() => {
    try {
      const initialState = JSON.parse(this.form.controls.initialStateJson.value) as Record<
        string,
        unknown
      >;
      const events = JSON.parse(this.form.controls.eventsJson.value) as VisualizationEvent[];
      return {
        schema: {
          schemaVersion: 1,
          rendererType: this.form.controls.rendererType.value,
          initialState,
          events,
        },
        error: null,
      };
    } catch (err) {
      return {
        schema: null,
        error: err instanceof Error ? `Invalid JSON: ${err.message}` : 'Invalid JSON.',
      };
    }
  });

  protected async onSave(): Promise<void> {
    const parsed = this.previewResult();
    if (!parsed.schema || this.form.invalid) {
      this.feedback.set(parsed.error ?? 'Fix form fields before saving.');
      return;
    }

    this.saving.set(true);
    this.feedback.set(null);
    const val = this.form.getRawValue();
    try {
      const saved = await this.cms.saveVisualization({
        id: this.cms.createId('vis'),
        courseId: val.courseId.trim(),
        topicId: val.topicId.trim(),
        title: val.title.trim(),
        rendererType: parsed.schema.rendererType,
        schemaVersion: parsed.schema.schemaVersion,
        initialState: parsed.schema.initialState,
        events: parsed.schema.events,
        status: val.status,
        version: 1,
      });
      this.feedback.set(`Visualization "${saved.title}" saved (${saved.id}).`);
    } catch (error) {
      this.feedback.set(
        error instanceof Error ? error.message : 'Unable to save visualization.',
      );
    } finally {
      this.saving.set(false);
    }
  }
}
