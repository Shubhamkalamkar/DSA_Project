import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent } from '@ionic/angular';
import { map, startWith } from 'rxjs';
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

type MobilePane = 'editor' | 'preview';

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
      <div class="av-container av-vis-builder-page">
        <av-admin-nav />

        <header class="av-builder-header">
          <div>
            <h1>Visualization Builder</h1>
            <p class="av-muted">
              Author schema-driven DSA and System Design visualizations with live preview.
            </p>
          </div>

          <div class="av-preset-row" aria-label="Quick presets">
            <button type="button" class="av-chip-btn" (click)="applyPreset('array')">
              Array Preset
            </button>
            <button type="button" class="av-chip-btn" (click)="applyPreset('tree')">
              Tree Preset
            </button>
            <button type="button" class="av-chip-btn" (click)="applyPreset('architecture')">
              Architecture Preset
            </button>
          </div>
        </header>

        <div class="av-mobile-pane-tabs" role="tablist" aria-label="Builder workspace view">
          <button
            type="button"
            class="av-chip-btn"
            [class.av-chip-active]="mobilePane() === 'editor'"
            (click)="mobilePane.set('editor')"
          >
            Schema Editor
          </button>
          <button
            type="button"
            class="av-chip-btn"
            [class.av-chip-active]="mobilePane() === 'preview'"
            (click)="mobilePane.set('preview')"
          >
            Live Preview
          </button>
        </div>

        @if (feedback()) {
          <div class="av-card av-banner" role="status">{{ feedback() }}</div>
        }

        <div class="av-vis-builder-grid">
          <section
            class="av-card av-editor-panel"
            [class.av-mobile-hidden]="mobilePane() !== 'editor'"
          >
            <h2>Schema Editor</h2>
            <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
              <label class="av-field">
                <span>Title</span>
                <input type="text" formControlName="title" />
              </label>

              <div class="av-two-col">
                <label class="av-field">
                  <span>Renderer Type</span>
                  <select formControlName="rendererType">
                    @for (rt of rendererTypes; track rt) {
                      <option [value]="rt">{{ rt }}</option>
                    }
                  </select>
                </label>

                <label class="av-field">
                  <span>Code Language</span>
                  <select formControlName="codeLanguage">
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                  </select>
                </label>
              </div>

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
                <span>Code Snippet (optional, links to event codeLine)</span>
                <textarea rows="4" formControlName="codeSnippet"></textarea>
              </label>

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

              <div class="av-submit-row">
                <ion-button type="submit" [disabled]="form.invalid || saving()">
                  {{ saving() ? 'Saving...' : 'Validate & Save Visualization' }}
                </ion-button>
                <ion-button
                  type="button"
                  fill="outline"
                  class="av-mobile-preview-btn"
                  (click)="mobilePane.set('preview')"
                >
                  View Preview
                </ion-button>
              </div>
            </form>
          </section>

          <section
            class="av-preview-panel"
            [class.av-mobile-hidden]="mobilePane() !== 'preview'"
          >
            <h2>Live Preview</h2>
            @if (previewResult().error) {
              <div class="av-card av-error-box">{{ previewResult().error }}</div>
            } @else {
              <av-visualization-player
                [schema]="previewResult().schema!"
                [title]="formSnapshot().title"
                [codeSnippet]="formSnapshot().codeSnippet"
              />
            }
          </section>
        </div>
      </div>
    </ion-content>
  `,
  styles: `
    .av-vis-builder-page {
      min-width: 0;
    }

    .av-builder-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .av-builder-header h1 {
      margin: 0;
    }

    .av-muted {
      margin: 0.25rem 0 0;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-preset-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .av-mobile-pane-tabs {
      display: none;
      gap: 0.5rem;
      margin-bottom: 0.9rem;
    }

    .av-banner {
      margin-bottom: 1rem;
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-vis-builder-grid {
      display: grid;
      grid-template-columns: minmax(0, 460px) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
      min-width: 0;
    }

    .av-editor-panel,
    .av-preview-panel {
      min-width: 0;
      max-width: 100%;
    }

    .av-editor-panel h2,
    .av-preview-panel h2 {
      margin-top: 0;
      font-size: 1.1rem;
    }

    .av-form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-width: 0;
    }

    .av-two-col {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0.75rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      font-size: 0.86rem;
      font-weight: 600;
      min-width: 0;
    }

    .av-field input,
    .av-field textarea,
    .av-field select {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      padding: 0.55rem 0.7rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-family: inherit;
      font-size: 0.9rem;
    }

    .av-field textarea {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.82rem;
      resize: vertical;
    }

    .av-submit-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }

    .av-mobile-preview-btn {
      display: none;
    }

    .av-error-box {
      border-left: 4px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
    }

    @media (max-width: 940px) {
      .av-mobile-pane-tabs,
      .av-mobile-preview-btn {
        display: inline-flex;
      }

      .av-vis-builder-grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .av-mobile-hidden {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .av-two-col {
        grid-template-columns: minmax(0, 1fr);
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
  protected readonly mobilePane = signal<MobilePane>('editor');

  readonly form = this.fb.nonNullable.group({
    title: ['Array Compare & Swap', [Validators.required]],
    rendererType: ['array' as VisualizationRendererType],
    codeLanguage: ['javascript'],
    courseId: ['course-dsa-roadmap', [Validators.required]],
    topicId: ['topic-dsa-array-basics', [Validators.required]],
    codeSnippet: [
      'for (let i = 0; i < arr.length - 1; i++) {\n  if (arr[i] > arr[i + 1]) swap(arr, i, i + 1);\n}',
    ],
    initialStateJson: ['{\n  "items": [30, 10, 40, 20]\n}'],
    eventsJson: [
      '[\n  {\n    "id": "step-1",\n    "type": "compare",\n    "indices": [0, 1],\n    "codeLine": 2,\n    "explanation": "Compare arr[0]=30 and arr[1]=10."\n  },\n  {\n    "id": "step-2",\n    "type": "swap",\n    "indices": [0, 1],\n    "codeLine": 2,\n    "explanation": "Swap 30 and 10 -> [10, 30, 40, 20]."\n  }\n]',
    ],
    status: ['draft' as ContentStatus],
  });

  protected readonly formSnapshot = toSignal(
    this.form.valueChanges.pipe(
      startWith(this.form.getRawValue()),
      map(() => this.form.getRawValue()),
    ),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly previewResult = computed<{
    schema: VisualizationSchema | null;
    error: string | null;
  }>(() => {
    const val = this.formSnapshot();
    try {
      const initialState = JSON.parse(val.initialStateJson) as Record<string, unknown>;
      const events = JSON.parse(val.eventsJson) as VisualizationEvent[];
      return {
        schema: {
          schemaVersion: 1,
          rendererType: val.rendererType,
          codeLanguage: val.codeLanguage,
          codeSnippet: val.codeSnippet,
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

  protected applyPreset(preset: 'array' | 'tree' | 'architecture'): void {
    if (preset === 'array') {
      this.form.patchValue({
        title: 'Array Compare & Swap',
        rendererType: 'array',
        codeLanguage: 'javascript',
        codeSnippet: 'if (arr[i] > arr[j]) swap(arr, i, j);',
        initialStateJson: '{\n  "items": [30, 10, 40, 20]\n}',
        eventsJson:
          '[\n  { "id": "s1", "type": "compare", "indices": [0, 1], "codeLine": 1, "explanation": "Compare 30 and 10." },\n  { "id": "s2", "type": "swap", "indices": [0, 1], "codeLine": 1, "explanation": "Swap 30 and 10." }\n]',
      });
      return;
    }

    if (preset === 'tree') {
      this.form.patchValue({
        title: 'Binary Tree Traversal',
        rendererType: 'tree',
        codeLanguage: 'python',
        codeSnippet: 'def dfs(node):\n  visit(node)\n  dfs(node.left)',
        initialStateJson:
          '{\n  "nodes": [\n    { "id": "n1", "label": "10", "x": 340, "y": 55 },\n    { "id": "n2", "label": "5", "x": 200, "y": 175 },\n    { "id": "n3", "label": "15", "x": 480, "y": 175 }\n  ],\n  "edges": [\n    { "id": "e1", "from": "n1", "to": "n2" },\n    { "id": "e2", "from": "n1", "to": "n3" }\n  ]\n}',
        eventsJson:
          '[\n  { "id": "t1", "type": "visitNode", "codeLine": 2, "payload": { "nodeId": "n1" }, "explanation": "Visit root 10." },\n  { "id": "t2", "type": "highlightEdge", "codeLine": 3, "payload": { "edgeIds": ["e1"], "nodeIds": ["n2"] }, "explanation": "Traverse left child 5." }\n]',
      });
      return;
    }

    this.form.patchValue({
      title: 'API Gateway & Service Flow',
      rendererType: 'architecture-diagram',
      codeLanguage: 'javascript',
      codeSnippet: '',
      initialStateJson:
        '{\n  "nodes": [\n    { "id": "client", "label": "Client", "category": "client", "position": { "x": 110, "y": 170 } },\n    { "id": "gw", "label": "API Gateway", "category": "gateway", "position": { "x": 340, "y": 170 } },\n    { "id": "svc", "label": "Service", "category": "service", "position": { "x": 570, "y": 170 } }\n  ],\n  "edges": [\n    { "id": "e1", "from": "client", "to": "gw", "label": "HTTPS" },\n    { "id": "e2", "from": "gw", "to": "svc", "label": "gRPC" }\n  ]\n}',
      eventsJson:
        '[\n  { "id": "a1", "type": "highlightPath", "payload": { "edgeIds": ["e1"], "nodeIds": ["client", "gw"] }, "explanation": "Client sends request to API Gateway." },\n  { "id": "a2", "type": "highlightPath", "payload": { "edgeIds": ["e2"], "nodeIds": ["gw", "svc"] }, "explanation": "Gateway routes request to backend Service." }\n]',
    });
  }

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
        codeLanguage: val.codeLanguage.trim() || undefined,
        codeSnippet: val.codeSnippet.trim() || undefined,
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
