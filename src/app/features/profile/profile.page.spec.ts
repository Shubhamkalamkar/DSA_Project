import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { ProfilePage } from './profile.page';

describe('ProfilePage', () => {
  it('renders user identity, activity stats, and updates preferences', async () => {
    const updateProfile = vi.fn().mockResolvedValue(undefined);

    await TestBed.configureTestingModule({
      imports: [ProfilePage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            currentUser: signal({
              uid: 'u1',
              email: 'shubham@algovista.dev',
              displayName: 'Shubham',
              photoURL: null,
              emailVerified: true,
            }).asReadonly(),
            profile: signal({
              uid: 'u1',
              email: 'shubham@algovista.dev',
              displayName: 'Shubham Kalamkar',
              photoURL: null,
              role: 'super_admin' as const,
              subscriptionTier: 'free' as const,
              createdAt: '2026-12-18T00:00:00.000Z',
              updatedAt: '2026-12-18T00:00:00.000Z',
              preferences: {
                theme: 'dark' as const,
                preferredLanguage: 'python' as const,
              },
            }).asReadonly(),
            role: signal('super_admin' as const).asReadonly(),
            busy: signal(false).asReadonly(),
            canAccessAdmin: signal(true).asReadonly(),
            updateProfile,
            logout: vi.fn().mockResolvedValue(undefined),
          },
        },
        {
          provide: CourseCatalogService,
          useValue: {
            watchMyEnrollments: () => of([{ id: 'e1', userId: 'u1', courseId: 'c1', enrolledAt: '', status: 'active' }]),
            watchMyBookmarks: () => of([{ id: 'b1', userId: 'u1', contentType: 'lesson', contentId: 'l1', createdAt: '' }]),
            watchMyCourseProgress: () =>
              of([{ id: 'p1', userId: 'u1', courseId: 'c1', moduleId: 'm1', topicId: 't1', lessonId: 'l1', completionStatus: 'completed', lastAccessedAt: '' }]),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProfilePage);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Shubham Kalamkar');
    expect(el.textContent).toContain('super admin');
    expect(el.textContent).toContain('Admin CMS');
    expect(el.textContent).toContain('Enrolled Courses');
    expect(el.textContent).toContain('Lessons Completed');
    expect(el.textContent).toContain('Saved Bookmarks');

    await fixture.componentInstance.onSave();
    expect(updateProfile).toHaveBeenCalledWith({
      displayName: 'Shubham Kalamkar',
      preferences: { theme: 'dark', preferredLanguage: 'python' },
    });
  });
});
