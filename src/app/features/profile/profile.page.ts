import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { catchError, combineLatest, map, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth';
import { SupportedLanguage } from '../../core/models';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { ThemeMode, ThemeService } from '../../core/services/theme.service';

interface ProfileActivityStats {
  enrolledCount: number;
  completedLessonsCount: number;
  bookmarkCount: number;
}

const EMPTY_STATS: ProfileActivityStats = {
  enrolledCount: 0,
  completedLessonsCount: 0,
  bookmarkCount: 0,
};

@Component({
  selector: 'av-profile-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton, IonIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-profile-page">
        <header class="av-card av-profile-hero">
          <div class="av-hero-identity">
            <div class="av-avatar" aria-hidden="true">
              @if (avatarPhoto()) {
                <img [src]="avatarPhoto()!" alt="" />
              } @else {
                <span>{{ initials() }}</span>
              }
            </div>

            <div class="av-identity-copy">
              <div class="av-identity-badges">
                <span class="av-pill">{{ roleLabel() }}</span>
                @if (memberSinceLabel()) {
                  <span class="av-mini-pill">Member since {{ memberSinceLabel() }}</span>
                }
              </div>
              <h1>{{ displayNameValue() }}</h1>
              <p class="av-muted">{{ auth.currentUser()?.email || 'Signed in learner' }}</p>
            </div>
          </div>

          <div class="av-hero-actions">
            @if (auth.canAccessAdmin()) {
              <ion-button size="small" fill="outline" routerLink="/admin">
                <ion-icon slot="start" name="construct-outline"></ion-icon>
                Admin CMS
              </ion-button>
            }
            <ion-button size="small" fill="outline" color="danger" type="button" (click)="onLogout()">
              Sign Out
            </ion-button>
          </div>
        </header>

        <section class="av-stats-row" aria-label="Learning activity summary">
          <a routerLink="/progress" class="av-card av-card-interactive av-stat-card">
            <span class="av-icon-badge" aria-hidden="true">
              <ion-icon name="school-outline"></ion-icon>
            </span>
            <div>
              <strong>{{ activityStats().enrolledCount }}</strong>
              <span>Enrolled Courses</span>
            </div>
          </a>

          <a routerLink="/progress" class="av-card av-card-interactive av-stat-card">
            <span class="av-icon-badge av-stat-success" aria-hidden="true">
              <ion-icon name="checkmark-circle-outline"></ion-icon>
            </span>
            <div>
              <strong>{{ activityStats().completedLessonsCount }}</strong>
              <span>Lessons Completed</span>
            </div>
          </a>

          <a routerLink="/bookmarks" class="av-card av-card-interactive av-stat-card">
            <span class="av-icon-badge av-icon-badge-accent" aria-hidden="true">
              <ion-icon name="bookmark-outline"></ion-icon>
            </span>
            <div>
              <strong>{{ activityStats().bookmarkCount }}</strong>
              <span>Saved Bookmarks</span>
            </div>
          </a>
        </section>

        <div class="av-profile-grid">
          <section class="av-card av-panel">
            <div class="av-panel-head">
              <h2>Account & Preferences</h2>
              <p class="av-muted">Customize your display name, theme appearance, and default coding language.</p>
            </div>

            @if (savedMessage()) {
              <div class="av-banner av-banner-success" role="status">{{ savedMessage() }}</div>
            }

            @if (errorMessage()) {
              <div class="av-banner av-banner-error" role="alert">{{ errorMessage() }}</div>
            }

            <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
              <label class="av-field">
                <span>Display Name</span>
                <input type="text" formControlName="displayName" placeholder="Your name" />
              </label>

              <div class="av-field">
                <span>Theme Appearance</span>
                <div class="av-choice-row" role="radiogroup" aria-label="Theme preference">
                  @for (opt of themeOptions; track opt.value) {
                    <button
                      type="button"
                      class="av-chip-btn"
                      [class.av-chip-active]="form.controls.theme.value === opt.value"
                      (click)="selectTheme(opt.value)"
                    >
                      {{ opt.label }}
                    </button>
                  }
                </div>
              </div>

              <div class="av-field">
                <span>Preferred Coding Language</span>
                <div class="av-choice-row" role="radiogroup" aria-label="Preferred language">
                  @for (lang of languageOptions; track lang.value) {
                    <button
                      type="button"
                      class="av-chip-btn"
                      [class.av-chip-active]="form.controls.preferredLanguage.value === lang.value"
                      (click)="form.controls.preferredLanguage.setValue(lang.value)"
                    >
                      {{ lang.label }}
                    </button>
                  }
                </div>
              </div>

              <div class="av-save-row">
                <ion-button type="submit" [disabled]="auth.busy() || form.invalid">
                  {{ auth.busy() ? 'Saving Changes...' : 'Save Preferences' }}
                </ion-button>
              </div>
            </form>
          </section>

          <aside class="av-card av-panel">
            <div class="av-panel-head">
              <h2>Quick Workspace</h2>
              <p class="av-muted">Jump back into your roadmap, saved notes, or coding practice.</p>
            </div>

            <div class="av-quick-links">
              <a routerLink="/progress" class="av-shortcut-item">
                <span class="av-icon-badge" aria-hidden="true">
                  <ion-icon name="rocket-outline"></ion-icon>
                </span>
                <div class="av-shortcut-copy">
                  <strong>Learning Progress</strong>
                  <span>Resume enrolled courses & track completion</span>
                </div>
                <span class="av-arrow-cue">→</span>
              </a>

              <a routerLink="/bookmarks" class="av-shortcut-item">
                <span class="av-icon-badge av-icon-badge-accent" aria-hidden="true">
                  <ion-icon name="bookmark-outline"></ion-icon>
                </span>
                <div class="av-shortcut-copy">
                  <strong>Saved Bookmarks</strong>
                  <span>Review bookmarked lessons & topics</span>
                </div>
                <span class="av-arrow-cue">→</span>
              </a>

              <a routerLink="/visualizations" class="av-shortcut-item">
                <span class="av-icon-badge" aria-hidden="true">
                  <ion-icon name="pulse-outline"></ion-icon>
                </span>
                <div class="av-shortcut-copy">
                  <strong>Visualization Hub</strong>
                  <span>Explore interactive DSA & architecture flows</span>
                </div>
                <span class="av-arrow-cue">→</span>
              </a>

              <a routerLink="/practice" class="av-shortcut-item">
                <span class="av-icon-badge av-icon-badge-accent" aria-hidden="true">
                  <ion-icon name="code-slash-outline"></ion-icon>
                </span>
                <div class="av-shortcut-copy">
                  <strong>Coding Practice</strong>
                  <span>Solve problems in {{ preferredLanguageLabel() }}</span>
                </div>
                <span class="av-arrow-cue">→</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </ion-content>
  `,
  styles: `
    .av-profile-page {
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }

    .av-profile-hero {
      background: var(--av-gradient-hero), var(--av-bg-card);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .av-hero-identity {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem;
      min-width: 0;
    }

    .av-avatar {
      width: 72px;
      height: 72px;
      border-radius: 22px;
      background: var(--av-gradient-brand);
      color: #ffffff;
      font-size: 1.55rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
      box-shadow: 0 12px 26px rgba(79, 70, 229, 0.35);
    }

    .av-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .av-identity-copy {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      min-width: 0;
    }

    .av-identity-badges,
    .av-hero-actions,
    .av-choice-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      align-items: center;
    }

    .av-identity-copy h1 {
      margin: 0.15rem 0 0;
      font-size: clamp(1.35rem, 2.8vw, 1.85rem);
      letter-spacing: -0.02em;
    }

    .av-muted {
      margin: 0;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 0.9rem;
    }

    .av-stat-card {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      text-decoration: none;
      color: inherit;
      padding: 1rem 1.15rem;
    }

    .av-stat-card strong {
      display: block;
      font-size: 1.45rem;
      line-height: 1.1;
    }

    .av-stat-card span {
      font-size: 0.82rem;
      color: var(--av-text-secondary);
    }

    .av-stat-success {
      background: rgba(16, 185, 129, 0.14);
      color: var(--ion-color-success);
    }

    .av-profile-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
      gap: 1.1rem;
      align-items: start;
    }

    .av-panel {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .av-panel-head h2 {
      margin: 0 0 0.2rem;
      font-size: 1.15rem;
    }

    .av-form,
    .av-quick-links {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .av-field input {
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-size: 0.94rem;
    }

    .av-save-row {
      margin-top: 0.25rem;
    }

    .av-shortcut-item {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.78rem 0.9rem;
      border-radius: 12px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: inherit;
      text-decoration: none;
      transition: border-color 150ms ease, transform 150ms ease;
    }

    .av-shortcut-item:hover {
      border-color: var(--ion-color-primary);
      transform: translateX(3px);
    }

    .av-shortcut-copy {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.12rem;
    }

    .av-shortcut-copy span {
      font-size: 0.8rem;
      color: var(--av-text-secondary);
    }

    .av-arrow-cue {
      font-weight: 700;
      color: var(--ion-color-primary-tint);
    }

    .av-banner {
      padding: 0.7rem 0.95rem;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .av-banner-success {
      border: 1px solid var(--ion-color-success);
      color: var(--ion-color-success);
      background: rgba(16, 185, 129, 0.08);
    }

    .av-banner-error {
      border: 1px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
      background: rgba(239, 68, 68, 0.08);
    }

    @media (max-width: 820px) {
      .av-profile-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class ProfilePage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly catalog = inject(CourseCatalogService, { optional: true });
  protected readonly auth = inject(AuthService);

  protected readonly savedMessage = signal<string | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly themeOptions: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];

  protected readonly languageOptions: { value: SupportedLanguage; label: string }[] = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
  ];

  readonly form = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    theme: ['system' as ThemeMode],
    preferredLanguage: ['javascript' as SupportedLanguage],
  });

  protected readonly activityStats = toSignal(
    toObservable(this.auth.currentUser).pipe(
      switchMap((user) => {
        if (!user || !this.catalog) {
          return of(EMPTY_STATS);
        }
        return combineLatest([
          this.catalog.watchMyEnrollments(),
          this.catalog.watchMyBookmarks(),
        ]).pipe(
          switchMap(([enrollments, bookmarks]) => {
            if (enrollments.length === 0) {
              return of({
                enrolledCount: 0,
                completedLessonsCount: 0,
                bookmarkCount: bookmarks.length,
              });
            }
            return combineLatest(
              enrollments.map((e) =>
                this.catalog!.watchMyCourseProgress(e.courseId).pipe(catchError(() => of([]))),
              ),
            ).pipe(
              map((courseProgressLists) => {
                const completedSet = new Set<string>();
                for (const list of courseProgressLists) {
                  for (const item of list) {
                    if (item.completionStatus === 'completed') {
                      completedSet.add(item.lessonId);
                    }
                  }
                }
                return {
                  enrolledCount: enrollments.length,
                  completedLessonsCount: completedSet.size,
                  bookmarkCount: bookmarks.length,
                };
              }),
            );
          }),
          catchError(() => of(EMPTY_STATS)),
        );
      }),
    ),
    { initialValue: EMPTY_STATS },
  );

  protected readonly displayNameValue = computed(
    () =>
      this.auth.profile()?.displayName ||
      this.auth.currentUser()?.displayName ||
      this.auth.currentUser()?.email?.split('@')[0] ||
      'AlgoVista Learner',
  );

  protected readonly avatarPhoto = computed(
    () => this.auth.profile()?.photoURL || this.auth.currentUser()?.photoURL || null,
  );

  protected readonly initials = computed(() => {
    const parts = this.displayNameValue().trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return this.displayNameValue().slice(0, 2).toUpperCase();
  });

  protected readonly roleLabel = computed(() =>
    (this.auth.role() ?? 'student').replaceAll('_', ' '),
  );

  protected readonly memberSinceLabel = computed(() => {
    const raw = this.auth.profile()?.createdAt;
    if (!raw) return null;
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  });

  protected readonly preferredLanguageLabel = computed(() => {
    const val = this.form.controls.preferredLanguage.value;
    return this.languageOptions.find((l) => l.value === val)?.label ?? 'JavaScript';
  });

  constructor() {
    effect(() => {
      const profile = this.auth.profile();
      const user = this.auth.currentUser();
      if (profile) {
        this.form.patchValue(
          {
            displayName: profile.displayName,
            theme: profile.preferences.theme,
            preferredLanguage: profile.preferences.preferredLanguage ?? 'javascript',
          },
          { emitEvent: false },
        );
      } else if (user?.displayName) {
        this.form.patchValue({ displayName: user.displayName }, { emitEvent: false });
      }
    });
  }

  protected selectTheme(mode: ThemeMode): void {
    this.form.controls.theme.setValue(mode);
    this.themeService.setTheme(mode);
  }

  async onSave(): Promise<void> {
    if (this.form.invalid) {
      return;
    }

    this.savedMessage.set(null);
    this.errorMessage.set(null);
    const { displayName, theme, preferredLanguage } = this.form.getRawValue();
    try {
      await this.auth.updateProfile({
        displayName,
        preferences: { theme, preferredLanguage },
      });
      this.themeService.setTheme(theme);
      this.savedMessage.set('Profile updated successfully.');
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Unable to save profile.',
      );
    }
  }

  async onLogout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigateByUrl('/auth/login');
  }
}
