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
      title: 'Merge Intervals',
      slug: 'merge-intervals',
      description: 'Merge intervals.',
      difficulty: 'intermediate',
      tags: ['greedy'],
      constraints: [],
      examples: [{ input: '[[1,3]]', output: '[[1,3]]' }],
      supportedLanguages: ['javascript'],
      visualizationIds: [],
      status: 'published',
    },
  ];

  it('displays Easy/Medium/Hard counts and filters problems dynamically', async () => {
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
    expect(el.textContent).toContain('Two Sum');
    expect(el.textContent).toContain('Merge Intervals');
    expect(el.textContent).toContain('Easy');
    expect(el.textContent).toContain('Medium');

    fixture.componentInstance['difficultyFilter'].set('intermediate');
    fixture.detectChanges();
    expect(el.textContent).toContain('Merge Intervals');
    expect(el.textContent).not.toContain('Two Sum');
  });
});
