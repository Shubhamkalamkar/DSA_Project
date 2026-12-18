import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService, AuthUser } from '../../core/auth';
import { Quiz, QuizQuestion } from '../../core/models';
import { QuizAttemptResult, QuizRepository } from '../../core/repositories';
import { QuizPlayerPage } from './quiz-player.page';

describe('QuizPlayerPage', () => {
  const mockQuiz: Quiz = {
    id: 'quiz-1',
    courseId: 'c1',
    topicId: 't1',
    title: 'Load Balancing Check',
    description: 'Short quiz',
    questionCount: 1,
    status: 'published',
  };

  const mockQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      quizId: 'quiz-1',
      type: 'single_choice',
      question: 'Why use health checks?',
      options: ['Detect failed servers', 'Encrypt SQL'],
      explanation: 'Health checks remove crashed instances from rotation.',
      difficulty: 'beginner',
      displayOrder: 1,
    },
  ];

  const submitSpy = vi.fn(
    async (): Promise<QuizAttemptResult> => ({
      quizId: 'quiz-1',
      totalQuestions: 1,
      correctCount: 1,
      scorePercent: 100,
      submittedAt: '2026-12-18T00:00:00.000Z',
      questionOutcomes: { q1: true },
    }),
  );

  it('renders questions, records selection, and displays submitted score', async () => {
    submitSpy.mockClear();
    const userSig = signal<AuthUser | null>({
      uid: 'u1',
      email: 'student@algovista.dev',
      displayName: 'Student',
      photoURL: null,
      emailVerified: true,
      role: 'student',
    });

    await TestBed.configureTestingModule({
      imports: [QuizPlayerPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ quizId: 'quiz-1' })) },
        },
        {
          provide: AuthService,
          useValue: { currentUser: userSig.asReadonly() },
        },
        {
          provide: QuizRepository,
          useValue: {
            getById: () => of(mockQuiz),
            listQuestions: () => of(mockQuestions),
            submitAttempt: submitSpy,
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(QuizPlayerPage);
    await fixture.whenStable();

    const page = fixture.componentInstance;
    page.selectOption('q1', 0);
    await page.submitQuiz();
    fixture.detectChanges();

    expect(submitSpy).toHaveBeenCalledWith('u1', 'quiz-1', { q1: [0] });
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Score: 100%');
  });
});
