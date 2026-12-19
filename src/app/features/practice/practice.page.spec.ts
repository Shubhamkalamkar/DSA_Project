import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { CodingProblem } from '../../core/models';
import { ProblemRepository, QuizRepository } from '../../core/repositories';
import { PracticePage } from './practice.page';

describe('PracticePage', () => {
  const problems: CodingProblem[] = [
    {
      id: 'p1',
      title: 'Two Sum',
      slug: 'two-sum',
      platform: 'leetcode',
      description: 'Find pair.',
      difficulty: 'beginner',
      tags: ['array'],
      constraints: [],
      examples: [{ input: '[2,7],9', output: '[0,1]' }],
      supportedLanguages: ['javascript', 'python'],
      visualizationIds: [],
      status: 'published',
    },
    {
      id: 'p2',
      title: 'Compare the Triplets',
      slug: 'compare-the-triplets',
      platform: 'hackerrank',
      description: 'Compare ratings.',
      difficulty: 'intermediate',
      tags: ['warm-up'],
      constraints: [],
      examples: [{ input: '[5,6,7], [3,6,10]', output: '[1,1]' }],
      supportedLanguages: ['javascript'],
      visualizationIds: [],
      status: 'published',
    },
  ];

  it('switches between LeetCode and HackerRank tabs and filters Easy/Medium/Hard problems', async () => {
    await TestBed.configureTestingModule({
      imports: [PracticePage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        { provide: ProblemRepository, useValue: { listProblems: () => of(problems) } },
        { provide: QuizRepository, useValue: { listPublished: () => of([]) } },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(PracticePage);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('LeetCode (1)');
    expect(el.textContent).toContain('HackerRank (1)');
    expect(el.textContent).toContain('Two Sum');
    expect(el.textContent).toContain('Compare the Triplets');

    fixture.componentInstance['selectTab']('hackerrank');
    fixture.detectChanges();
    expect(el.textContent).toContain('Compare the Triplets');
    expect(el.textContent).not.toContain('Two Sum');

    fixture.componentInstance['selectTab']('all');
    fixture.componentInstance['difficultyFilter'].set('intermediate');
    fixture.detectChanges();
    expect(el.textContent).toContain('Compare the Triplets');
    expect(el.textContent).not.toContain('Two Sum');
  });
});
