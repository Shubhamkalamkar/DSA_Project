import { TestBed } from '@angular/core/testing';
import { ContentValidatorService } from './content-validator.service';

describe('ContentValidatorService', () => {
  let validator: ContentValidatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    validator = TestBed.inject(ContentValidatorService);
  });

  it('rejects courses with missing required fields, bad categoryId, or duplicate slug', () => {
    const result = validator.validateCourse(
      {
        id: 'c1',
        title: '',
        slug: 'complete-dsa',
        categoryId: 'missing-cat',
      },
      {
        knownCategoryIds: new Set(['cat-dsa']),
        existingSlugs: new Set(['complete-dsa']),
      },
    );

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Course title is required.');
    expect(result.errors).toContain('Referenced category "missing-cat" does not exist.');
    expect(result.errors).toContain('Duplicate course slug "complete-dsa".');
  });

  it('rejects lessons containing unsupported block types', () => {
    const result = validator.validateLesson({
      id: 'l1',
      courseId: 'c1',
      moduleId: 'm1',
      topicId: 't1',
      title: 'Intro',
      slug: 'intro',
      contentBlocks: [
        { id: 'b1', type: 'scriptTagHack', order: 1, data: {} },
      ],
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Unsupported content block type "scriptTagHack".');
  });

  it('validates visualization schemaVersion, rendererType, and events', () => {
    const valid = validator.validateVisualization({
      id: 'vis-1',
      title: 'Array Compare & Swap',
      schemaVersion: 1,
      rendererType: 'array',
      initialState: { items: [10, 20, 30, 40] },
      events: [
        { id: 'step-1', type: 'compare', indices: [0, 1], explanation: 'Compare values.' },
      ],
    });
    expect(valid.valid).toBe(true);

    const invalid = validator.validateVisualization({
      id: 'vis-2',
      title: 'Bad Vis',
      schemaVersion: 99,
      rendererType: 'array',
      initialState: {},
      events: [],
    });
    expect(invalid.valid).toBe(false);
  });
});
