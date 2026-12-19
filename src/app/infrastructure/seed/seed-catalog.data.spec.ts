import { TestBed } from '@angular/core/testing';
import { ContentValidatorService } from '../../core/services/content-validator.service';
import { INITIAL_SEED_CATALOG } from './seed-catalog.data';

describe('INITIAL_SEED_CATALOG', () => {
  it('contains all 12 initial categories and valid courses, lessons, and visualizations', () => {
    TestBed.configureTestingModule({});
    const validator = TestBed.inject(ContentValidatorService);

    expect(INITIAL_SEED_CATALOG.categories.length).toBe(12);
    expect(INITIAL_SEED_CATALOG.courses.length).toBe(3);

    const dsaModules = INITIAL_SEED_CATALOG.modules.filter((m) => m.courseId === 'course-dsa-roadmap');
    const dsaLessons = INITIAL_SEED_CATALOG.lessons.filter((l) => l.courseId === 'course-dsa-roadmap');
    const dsaVisualizations = INITIAL_SEED_CATALOG.visualizations.filter((v) => v.courseId === 'course-dsa-roadmap');

    expect(dsaModules.length).toBe(20);
    expect(dsaLessons.length).toBeGreaterThanOrEqual(20);
    expect(INITIAL_SEED_CATALOG.visualizations.length).toBeGreaterThanOrEqual(20);
    expect(INITIAL_SEED_CATALOG.problems.length).toBeGreaterThanOrEqual(8);
    expect(dsaVisualizations.every((v) => Boolean(v.codeSnippet && v.events.length >= 3))).toBe(true);

    const categoryIds = new Set(INITIAL_SEED_CATALOG.categories.map((c) => c.id));
    const slugs = new Set<string>();

    for (const cat of INITIAL_SEED_CATALOG.categories) {
      expect(validator.validateCategory(cat).valid).toBe(true);
    }

    for (const course of INITIAL_SEED_CATALOG.courses) {
      const res = validator.validateCourse(course, {
        knownCategoryIds: categoryIds,
        existingSlugs: slugs,
      });
      expect(res.valid).toBe(true);
      slugs.add(course.slug);
    }

    for (const lesson of INITIAL_SEED_CATALOG.lessons) {
      expect(validator.validateLesson(lesson).valid).toBe(true);
    }

    for (const vis of INITIAL_SEED_CATALOG.visualizations) {
      expect(validator.validateVisualization(vis).valid).toBe(true);
    }

    // Firestore rejects arrays nested directly inside arrays
    const assertNoNestedArrays = (value: unknown, insideArray = false, path = 'root'): void => {
      if (Array.isArray(value)) {
        if (insideArray) {
          throw new Error(`Nested array found at ${path}`);
        }
        value.forEach((item, idx) => assertNoNestedArrays(item, true, `${path}[${idx}]`));
        return;
      }
      if (value && typeof value === 'object') {
        for (const [k, v] of Object.entries(value)) {
          assertNoNestedArrays(v, false, `${path}.${k}`);
        }
      }
    };

    expect(() => assertNoNestedArrays(INITIAL_SEED_CATALOG)).not.toThrow();
  });
});
