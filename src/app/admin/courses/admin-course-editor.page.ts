import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, map, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth';
import {
  ContentBlock,
  ContentBlockType,
  ContentStatus,
  Course,
  CourseModule,
  DifficultyLevel,
  Lesson,
  Topic,
} from '../../core/models';
import { ValidationResult } from '../../core/services/content-validator.service';
import { ContentBlockRendererComponent } from '../../features/lessons/content-block-renderer.component';
import { EmptyStateComponent } from '../../shared/components';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-course-editor-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonContent,
    IonButton,
    AdminNavComponent,
    ContentBlockRendererComponent,
    EmptyStateComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />

        @if (!course()) {
          <av-empty-state
            icon="library-outline"
            title="Course Not Found"
            message="Select a course from the Courses list or create a new draft."
          >
            <ion-button routerLink="/admin/courses" class="av-mt">Back to Courses</ion-button>
          </av-empty-state>
        } @else {
          <div class="av-editor-head">
            <div>
              <a routerLink="/admin/courses" class="av-back-link">← All Courses</a>
              <h1>{{ course()!.title }}</h1>
              <p class="av-muted">
                Status: <strong>{{ course()!.status }}</strong> · Version v{{ course()!.version }}
              </p>
            </div>

            <div class="av-workflow-actions">
              <ion-button size="small" fill="outline" (click)="runValidation()">
                Validate
              </ion-button>

              @if (auth.hasPermission('content:submit_review') && course()!.status === 'draft') {
                <ion-button size="small" fill="outline" (click)="changeStatus('in_review')">
                  Submit for Review
                </ion-button>
              }

              @if (auth.hasPermission('content:review') && course()!.status === 'in_review') {
                <ion-button size="small" color="success" (click)="changeStatus('approved')">
                  Approve
                </ion-button>
                <ion-button size="small" color="warning" (click)="changeStatus('draft')">
                  Return to Draft
                </ion-button>
              }

              @if (auth.hasPermission('content:publish')) {
                @if (course()!.status !== 'published') {
                  <ion-button size="small" (click)="changeStatus('published')">
                    Publish Course
                  </ion-button>
                } @else {
                  <ion-button size="small" fill="outline" color="warning" (click)="changeStatus('unpublished')">
                    Unpublish
                  </ion-button>
                }
              }
            </div>
          </div>

          @if (feedback()) {
            <div class="av-card av-banner" role="status">{{ feedback() }}</div>
          }

          @if (validationResult()) {
            <section class="av-card av-validation-box" aria-label="Validation results">
              <strong>
                {{ validationResult()!.valid ? 'Validation Passed' : 'Validation Issues Found' }}
              </strong>
              @for (err of validationResult()!.errors; track $index) {
                <p class="av-err-text">Error: {{ err }}</p>
              }
              @for (warn of validationResult()!.warnings; track $index) {
                <p class="av-warn-text">Warning: {{ warn }}</p>
              }
            </section>
          }

          <div class="av-editor-grid">
            <section class="av-card">
              <h2>1. Course Metadata</h2>
              <form [formGroup]="courseForm" (ngSubmit)="saveCourse()" class="av-form">
                <label class="av-field">
                  <span>Title</span>
                  <input type="text" formControlName="title" />
                </label>

                <label class="av-field">
                  <span>Slug</span>
                  <input type="text" formControlName="slug" />
                </label>

                <label class="av-field">
                  <span>Category</span>
                  <select formControlName="categoryId">
                    @for (cat of categories(); track cat.id) {
                      <option [value]="cat.id">{{ cat.name }}</option>
                    }
                  </select>
                </label>

                <div class="av-two-col">
                  <label class="av-field">
                    <span>Difficulty</span>
                    <select formControlName="difficulty">
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </label>

                  <label class="av-field">
                    <span>Minutes</span>
                    <input type="number" formControlName="estimatedMinutes" min="1" />
                  </label>
                </div>

                <label class="av-field">
                  <span>Description</span>
                  <textarea rows="3" formControlName="description"></textarea>
                </label>

                <label class="av-field">
                  <span>Learning Outcomes (one per line)</span>
                  <textarea rows="3" formControlName="learningOutcomesText"></textarea>
                </label>

                <label class="av-field">
                  <span>Prerequisites (one per line)</span>
                  <textarea rows="2" formControlName="prerequisitesText"></textarea>
                </label>

                <label class="av-checkbox">
                  <input type="checkbox" formControlName="featured" />
                  <span>Feature on Home Dashboard</span>
                </label>

                <ion-button type="submit" size="small" [disabled]="courseForm.invalid">
                  Save Course Draft
                </ion-button>
              </form>
            </section>

            <section class="av-card">
              <h2>2. Modules & Topics</h2>

              <form [formGroup]="moduleForm" (ngSubmit)="addModule()" class="av-inline-form">
                <input type="text" formControlName="title" placeholder="New module title" />
                <ion-button type="submit" size="small" [disabled]="moduleForm.invalid">
                  Add Module
                </ion-button>
              </form>

              <div class="av-pill-list">
                @for (mod of modules(); track mod.id) {
                  <button
                    type="button"
                    class="av-select-pill"
                    [class.av-select-pill-active]="selectedModuleId() === mod.id"
                    (click)="selectModule(mod)"
                  >
                    {{ mod.displayOrder }}. {{ mod.title }}
                  </button>
                }
              </div>

              @if (selectedModuleId()) {
                <hr class="av-divider" />
                <h3>Topics in Selected Module</h3>
                <form [formGroup]="topicForm" (ngSubmit)="addTopic()" class="av-inline-form">
                  <input type="text" formControlName="title" placeholder="New topic title" />
                  <ion-button type="submit" size="small" [disabled]="topicForm.invalid">
                    Add Topic
                  </ion-button>
                </form>

                <div class="av-pill-list">
                  @for (topic of topics(); track topic.id) {
                    <button
                      type="button"
                      class="av-select-pill"
                      [class.av-select-pill-active]="selectedTopicId() === topic.id"
                      (click)="selectTopic(topic)"
                    >
                      {{ topic.displayOrder }}. {{ topic.title }}
                    </button>
                  }
                </div>
              }

              @if (selectedTopicId()) {
                <hr class="av-divider" />
                <h3>Lessons in Selected Topic</h3>
                <form [formGroup]="lessonCreateForm" (ngSubmit)="addLesson()" class="av-inline-form">
                  <input type="text" formControlName="title" placeholder="New lesson title" />
                  <ion-button type="submit" size="small" [disabled]="lessonCreateForm.invalid">
                    Add Lesson
                  </ion-button>
                </form>

                <div class="av-pill-list">
                  @for (lesson of lessons(); track lesson.id) {
                    <button
                      type="button"
                      class="av-select-pill"
                      [class.av-select-pill-active]="selectedLesson()?.id === lesson.id"
                      (click)="selectLesson(lesson)"
                    >
                      {{ lesson.displayOrder }}. {{ lesson.title }}
                    </button>
                  }
                </div>
              }
            </section>
          </div>

          @if (selectedLesson()) {
            <section class="av-card av-lesson-editor">
              <div class="av-section-head">
                <h2>3. Lesson & Content Block Editor — {{ selectedLesson()!.title }}</h2>
                <div class="av-row-actions">
                  <ion-button size="small" fill="outline" (click)="previewMode.set(!previewMode())">
                    {{ previewMode() ? 'Hide Preview' : 'Preview Lesson' }}
                  </ion-button>
                  <ion-button size="small" (click)="saveSelectedLesson()">
                    Save Lesson Blocks
                  </ion-button>
                </div>
              </div>

              <form [formGroup]="blockForm" (ngSubmit)="addBlock()" class="av-block-adder">
                <select formControlName="type" aria-label="Block type">
                  <option value="heading">Heading</option>
                  <option value="paragraph">Paragraph</option>
                  <option value="code">Code Block</option>
                  <option value="callout">Callout Note</option>
                  <option value="keyTakeaways">Key Takeaways (one per line)</option>
                  <option value="stepByStep">Step-by-Step (one per line)</option>
                  <option value="visualization">Visualization ID</option>
                  <option value="architectureDiagram">Architecture Diagram ID</option>
                  <option value="quiz">Quiz ID</option>
                  <option value="practiceProblem">Practice Problem ID</option>
                  <option value="externalResource">External Resource URL</option>
                </select>

                <input
                  type="text"
                  formControlName="title"
                  placeholder="Optional title / language / label"
                />

                <textarea
                  rows="2"
                  formControlName="body"
                  placeholder="Text, code, ID, URL, or line-separated items"
                ></textarea>

                <ion-button type="submit" size="small" [disabled]="blockForm.invalid">
                  Add Block
                </ion-button>
              </form>

              <div class="av-block-list">
                @for (blk of draftBlocks(); track blk.id; let idx = $index) {
                  <div class="av-block-item">
                    <div class="av-block-meta">
                      <strong>#{{ idx + 1 }} · {{ blk.type }}</strong>
                      <div class="av-row-actions">
                        <button type="button" (click)="moveBlock(idx, -1)" [disabled]="idx === 0">
                          Up
                        </button>
                        <button
                          type="button"
                          (click)="moveBlock(idx, 1)"
                          [disabled]="idx === draftBlocks().length - 1"
                        >
                          Down
                        </button>
                        <button type="button" (click)="removeBlock(idx)">Remove</button>
                      </div>
                    </div>

                    @if (previewMode()) {
                      <av-content-block-renderer [block]="blk" />
                    }
                  </div>
                }
              </div>
            </section>
          }
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-editor-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .av-editor-head h1 {
      margin: 0.25rem 0;
    }

    .av-back-link {
      font-size: 0.85rem;
      text-decoration: none;
      color: var(--ion-color-primary);
    }

    .av-workflow-actions,
    .av-row-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .av-banner,
    .av-validation-box {
      margin-bottom: 1rem;
      border-left: 4px solid var(--ion-color-primary);
    }

    .av-err-text {
      color: var(--ion-color-danger);
      margin: 0.35rem 0 0;
    }

    .av-warn-text {
      color: var(--ion-color-warning);
      margin: 0.35rem 0 0;
    }

    .av-editor-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.25rem;
      margin-bottom: 1.25rem;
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
    .av-field select,
    .av-inline-form input,
    .av-block-adder select,
    .av-block-adder input,
    .av-block-adder textarea {
      padding: 0.5rem 0.7rem;
      border-radius: 8px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
    }

    .av-checkbox {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
    }

    .av-inline-form {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }

    .av-inline-form input {
      flex: 1;
    }

    .av-pill-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .av-select-pill {
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      border-radius: 999px;
      padding: 0.35rem 0.75rem;
      cursor: pointer;
      font-size: 0.84rem;
    }

    .av-select-pill-active {
      border-color: var(--ion-color-primary);
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary);
      font-weight: 600;
    }

    .av-divider {
      border: none;
      border-top: 1px solid var(--av-border-subtle);
      margin: 1rem 0;
    }

    .av-lesson-editor {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .av-section-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }

    .av-section-head h2 {
      margin: 0;
    }

    .av-block-adder {
      display: grid;
      grid-template-columns: 200px 220px 1fr auto;
      gap: 0.5rem;
      align-items: start;
    }

    .av-block-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-block-item {
      border: 1px solid var(--av-border-subtle);
      border-radius: 10px;
      padding: 0.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .av-block-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }

    .av-block-meta button {
      border: 1px solid var(--av-border-subtle);
      background: transparent;
      color: inherit;
      border-radius: 6px;
      padding: 0.2rem 0.5rem;
      cursor: pointer;
    }

    .av-muted {
      color: var(--av-text-secondary);
      font-size: 0.88rem;
      margin: 0;
    }

    .av-mt {
      margin-top: 1rem;
    }

    @media (max-width: 900px) {
      .av-block-adder {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class AdminCourseEditorPage {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly cms = inject(AdminCmsService);
  protected readonly auth = inject(AuthService);

  protected readonly feedback = signal<string | null>(null);
  protected readonly validationResult = signal<ValidationResult | null>(null);
  protected readonly selectedModuleId = signal<string | null>(null);
  protected readonly selectedTopicId = signal<string | null>(null);
  protected readonly selectedLesson = signal<Lesson | null>(null);
  protected readonly draftBlocks = signal<ContentBlock[]>([]);
  protected readonly previewMode = signal(true);

  protected readonly categories = toSignal(
    this.cms.listAllCategories().pipe(catchError(() => of([]))),
    { initialValue: [] },
  );

  private readonly courseId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('courseId') ?? '')),
    { initialValue: '' },
  );

  protected readonly course = toSignal(
    toObservable(this.courseId).pipe(
      switchMap((id) => (id ? this.cms.getCourseById(id) : of(null))),
      catchError(() => of(null)),
    ),
    { initialValue: null },
  );

  protected readonly modules = toSignal(
    toObservable(this.courseId).pipe(
      switchMap((id) => (id ? this.cms.listCourseModules(id) : of([]))),
      catchError(() => of([])),
    ),
    { initialValue: [] },
  );

  protected readonly topics = toSignal(
    toObservable(this.selectedModuleId).pipe(
      switchMap((modId) => (modId ? this.cms.listModuleTopics(modId) : of([]))),
      catchError(() => of([])),
    ),
    { initialValue: [] },
  );

  protected readonly lessons = toSignal(
    toObservable(this.selectedTopicId).pipe(
      switchMap((topicId) => (topicId ? this.cms.listTopicLessons(topicId) : of([]))),
      catchError(() => of([])),
    ),
    { initialValue: [] },
  );

  readonly courseForm = this.fb.nonNullable.group({
    title: ['', [Validators.required]],
    slug: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    difficulty: ['beginner' as DifficultyLevel],
    estimatedMinutes: [60, [Validators.required, Validators.min(1)]],
    description: ['', [Validators.required]],
    learningOutcomesText: [''],
    prerequisitesText: [''],
    featured: [false],
  });

  readonly moduleForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
  });

  readonly topicForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
  });

  readonly lessonCreateForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
  });

  readonly blockForm = this.fb.nonNullable.group({
    type: ['paragraph' as ContentBlockType],
    title: [''],
    body: ['', [Validators.required]],
  });

  constructor() {
    effect(() => {
      const c = this.course();
      if (c) {
        this.courseForm.patchValue(
          {
            title: c.title,
            slug: c.slug,
            categoryId: c.categoryId,
            difficulty: c.difficulty,
            estimatedMinutes: c.estimatedMinutes,
            description: c.description,
            learningOutcomesText: c.learningOutcomes.join('\n'),
            prerequisitesText: c.prerequisites.join('\n'),
            featured: c.featured,
          },
          { emitEvent: false },
        );
      }
    });
  }

  protected async saveCourse(): Promise<void> {
    const c = this.course();
    if (!c || this.courseForm.invalid) return;
    this.feedback.set(null);
    const val = this.courseForm.getRawValue();
    try {
      await this.cms.saveCourseDraft({
        ...c,
        title: val.title.trim(),
        slug: this.cms.slugify(val.slug),
        categoryId: val.categoryId,
        difficulty: val.difficulty,
        estimatedMinutes: Number(val.estimatedMinutes),
        description: val.description.trim(),
        learningOutcomes: this.splitLines(val.learningOutcomesText),
        prerequisites: this.splitLines(val.prerequisitesText),
        featured: val.featured,
      });
      this.feedback.set('Course draft saved.');
    } catch (error) {
      this.feedback.set(error instanceof Error ? error.message : 'Unable to save course.');
    }
  }

  protected async runValidation(): Promise<void> {
    const c = this.course();
    if (!c) return;
    const res = await this.cms.validateCourseForPublication(c);
    this.validationResult.set(res);
  }

  protected async changeStatus(targetStatus: ContentStatus): Promise<void> {
    const c = this.course();
    if (!c) return;
    this.feedback.set(null);
    try {
      const res = await this.cms.transitionCourseStatus(c, targetStatus);
      this.validationResult.set(res);
      if (res.valid) {
        this.feedback.set(`Course status updated to "${targetStatus}".`);
      }
    } catch (error) {
      this.feedback.set(error instanceof Error ? error.message : 'Status update failed.');
    }
  }

  protected selectModule(mod: CourseModule): void {
    this.selectedModuleId.set(mod.id);
    this.selectedTopicId.set(null);
    this.selectedLesson.set(null);
    this.draftBlocks.set([]);
  }

  protected selectTopic(topic: Topic): void {
    this.selectedTopicId.set(topic.id);
    this.selectedLesson.set(null);
    this.draftBlocks.set([]);
  }

  selectLesson(lesson: Lesson): void {
    this.selectedLesson.set(lesson);
    this.draftBlocks.set([...lesson.contentBlocks].sort((a, b) => a.order - b.order));
  }

  protected async addModule(): Promise<void> {
    const c = this.course();
    if (!c || this.moduleForm.invalid) return;
    const title = this.moduleForm.controls.title.value.trim();
    await this.cms.saveModule({
      id: this.cms.createId('mod'),
      courseId: c.id,
      title,
      description: '',
      displayOrder: this.modules().length + 1,
      status: 'published',
    });
    this.moduleForm.reset({ title: '' });
  }

  protected async addTopic(): Promise<void> {
    const c = this.course();
    const modId = this.selectedModuleId();
    if (!c || !modId || this.topicForm.invalid) return;
    const title = this.topicForm.controls.title.value.trim();
    await this.cms.saveTopic({
      id: this.cms.createId('topic'),
      courseId: c.id,
      moduleId: modId,
      title,
      description: '',
      displayOrder: this.topics().length + 1,
      status: 'published',
    });
    this.topicForm.reset({ title: '' });
  }

  protected async addLesson(): Promise<void> {
    const c = this.course();
    const modId = this.selectedModuleId();
    const topicId = this.selectedTopicId();
    if (!c || !modId || !topicId || this.lessonCreateForm.invalid) return;
    const title = this.lessonCreateForm.controls.title.value.trim();
    const saved = await this.cms.saveLesson({
      id: this.cms.createId('lesson'),
      courseId: c.id,
      moduleId: modId,
      topicId,
      title,
      slug: this.cms.slugify(title),
      description: '',
      contentBlocks: [],
      estimatedMinutes: 8,
      displayOrder: this.lessons().length + 1,
      status: 'published',
      version: 1,
    });
    this.lessonCreateForm.reset({ title: '' });
    this.selectLesson(saved);
  }

  addBlock(): void {
    if (this.blockForm.invalid) return;
    const { type, title, body } = this.blockForm.getRawValue();
    const id = this.cms.createId('blk');
    const order = this.draftBlocks().length + 1;

    const data = this.buildBlockData(type, title.trim(), body.trim());
    this.draftBlocks.update((list) => [...list, { id, type, order, data }]);
    this.blockForm.patchValue({ title: '', body: '' });
  }

  moveBlock(index: number, delta: -1 | 1): void {
    const nextIdx = index + delta;
    const list = [...this.draftBlocks()];
    if (nextIdx < 0 || nextIdx >= list.length) return;
    [list[index], list[nextIdx]] = [list[nextIdx], list[index]];
    this.draftBlocks.set(list.map((b, i) => ({ ...b, order: i + 1 })));
  }

  removeBlock(index: number): void {
    this.draftBlocks.update((list) =>
      list.filter((_, i) => i !== index).map((b, i) => ({ ...b, order: i + 1 })),
    );
  }

  async saveSelectedLesson(): Promise<void> {
    const lesson = this.selectedLesson();
    if (!lesson) return;
    const updated = await this.cms.saveLesson({
      ...lesson,
      contentBlocks: this.draftBlocks(),
    });
    this.selectedLesson.set(updated);
    this.feedback.set(`Lesson "${updated.title}" saved with ${updated.contentBlocks.length} blocks.`);
  }

  private buildBlockData(
    type: ContentBlockType,
    title: string,
    body: string,
  ): Record<string, unknown> {
    switch (type) {
      case 'code':
        return { language: title || 'typescript', code: body };
      case 'keyTakeaways':
        return { title: title || 'Key Takeaways', items: this.splitLines(body) };
      case 'stepByStep':
        return { title: title || 'Step-by-Step', steps: this.splitLines(body) };
      case 'visualization':
      case 'architectureDiagram':
        return { title, visualizationId: body };
      case 'quiz':
        return { title, quizId: body };
      case 'practiceProblem':
        return { title, problemSlug: body };
      case 'externalResource':
        return { title: title || 'Resource', url: body };
      case 'callout':
        return { title: title || 'Important Note', text: body };
      case 'heading':
        return { text: body, level: 2 };
      default:
        return { ...(title ? { title } : {}), text: body };
    }
  }

  private splitLines(raw: string): string[] {
    return raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
  }
}
