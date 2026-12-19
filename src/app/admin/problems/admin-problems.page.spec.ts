import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { CodingProblem } from '../../core/models';
import { AdminCmsService } from '../services/admin-cms.service';
import { AdminProblemsPage } from './admin-problems.page';

describe('AdminProblemsPage', () => {
  it('lists problems with Easy/Medium/Hard labels and saves new LeetCode problem', async () => {
    const mockProblem: CodingProblem = {
      id: 'prob-1',
      title: 'Two Sum',
      slug: 'two-sum',
      description: 'Find pair sum.',
      difficulty: 'beginner',
      tags: ['array'],
      constraints: ['2 <= nums.length'],
      examples: [{ input: '[2,7], 9', output: '[0,1]' }],
      supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
      visualizationIds: [],
      status: 'published',
    };

    const saveProblem = vi.fn(async (p: CodingProblem) => p);

    await TestBed.configureTestingModule({
      imports: [AdminProblemsPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            currentUser: signal({ uid: 'a1' }).asReadonly(),
            hasPermission: () => true,
          },
        },
        {
          provide: AdminCmsService,
          useValue: {
            listAllProblems: () => of([mockProblem]),
            saveProblem,
            slugify: (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            createId: (p: string) => `${p}-new`,
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(AdminProblemsPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Two Sum');
    expect(el.textContent).toContain('Easy');

    fixture.componentInstance['loadLeetCodePreset']();
    await fixture.componentInstance['onSave']();
    expect(saveProblem).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Best Time to Buy and Sell Stock',
        slug: 'best-time-to-buy-and-sell-stock',
        platform: 'leetcode',
        difficulty: 'beginner',
        status: 'published',
      }),
    );

    fixture.componentInstance['loadHackerRankPreset']();
    await fixture.componentInstance['onSave']();
    expect(saveProblem).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Mini-Max Sum',
        platform: 'hackerrank',
        difficulty: 'beginner',
        status: 'published',
      }),
    );
  });
});
