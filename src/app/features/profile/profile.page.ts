import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth';
import { SupportedLanguage } from '../../core/models';
import { ThemeMode, ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'av-profile-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-profile-wrap">
        <section class="av-card av-profile-card">
          <div class="av-profile-header">
            <div>
              <h1>Your Profile</h1>
              <p class="av-muted">{{ auth.currentUser()?.email }}</p>
            </div>
            <span class="av-role-pill">{{ auth.role() ?? 'student' }}</span>
          </div>

          @if (savedMessage()) {
            <div class="av-success-banner" role="status">{{ savedMessage() }}</div>
          }

          @if (errorMessage()) {
            <div class="av-error-banner" role="alert">{{ errorMessage() }}</div>
          }

          <form [formGroup]="form" (ngSubmit)="onSave()" class="av-form">
            <label class="av-field">
              <span>Display Name</span>
              <input type="text" formControlName="displayName" />
            </label>

            <label class="av-field">
              <span>Theme Preference</span>
              <select formControlName="theme">
                <option value="system">System default</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>

            <label class="av-field">
              <span>Preferred Language</span>
              <select formControlName="preferredLanguage">
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </label>

            <div class="av-actions">
              <ion-button type="submit" [disabled]="auth.busy() || form.invalid">
                {{ auth.busy() ? 'Saving...' : 'Save Profile' }}
              </ion-button>
              <ion-button fill="outline" routerLink="/progress">Learning Progress</ion-button>
              <ion-button fill="outline" routerLink="/bookmarks">Bookmarks</ion-button>
              <ion-button fill="outline" color="danger" type="button" (click)="onLogout()">
                Sign Out
              </ion-button>
            </div>
          </form>
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-profile-wrap {
      display: flex;
      justify-content: center;
      padding-top: 2rem;
    }

    .av-profile-card {
      width: 100%;
      max-width: 560px;
      padding: 2rem;
    }

    .av-profile-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .av-profile-header h1 {
      margin: 0;
      font-size: 1.5rem;
    }

    .av-muted {
      margin: 0.25rem 0 0;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }

    .av-role-pill {
      padding: 0.3rem 0.75rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      text-transform: uppercase;
      background: rgba(79, 70, 229, 0.14);
      color: var(--ion-color-primary);
    }

    .av-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .av-field {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-size: 0.9rem;
      font-weight: 500;
    }

    .av-field input,
    .av-field select {
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-size: 0.95rem;
    }

    .av-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 0.5rem;
    }

    .av-success-banner {
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      border-radius: 10px;
      border: 1px solid var(--ion-color-success);
      color: var(--ion-color-success);
      font-size: 0.9rem;
    }

    .av-error-banner {
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      border-radius: 10px;
      border: 1px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
      font-size: 0.9rem;
    }
  `,
})
export class ProfilePage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  protected readonly auth = inject(AuthService);

  protected readonly savedMessage = signal<string | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    theme: ['system' as ThemeMode],
    preferredLanguage: ['javascript' as SupportedLanguage],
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
      this.savedMessage.set('Profile updated.');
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
