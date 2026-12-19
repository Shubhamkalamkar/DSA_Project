import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'av-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-auth-wrap">
        <section class="av-card av-auth-card">
          <h1>Sign in to AlgoVista</h1>
          <p class="av-subtitle">Continue your courses, visualizations, and practice history.</p>

          @if (errorMessage()) {
            <div class="av-error-banner" role="alert">{{ errorMessage() }}</div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="av-form" novalidate>
            <label class="av-field">
              <span>Email</span>
              <input
                type="email"
                formControlName="email"
                autocomplete="email"
                placeholder="you@example.com"
              />
              @if (form.controls.email.touched && form.controls.email.invalid) {
                <small class="av-field-error">Enter a valid email address.</small>
              }
            </label>

            <label class="av-field">
              <span>Password</span>
              <input
                type="password"
                formControlName="password"
                autocomplete="current-password"
                placeholder="Minimum 6 characters"
              />
              @if (form.controls.password.touched && form.controls.password.invalid) {
                <small class="av-field-error">Password must be at least 6 characters.</small>
              }
            </label>

            <div class="av-form-links">
              <a routerLink="/auth/forgot-password">Forgot password?</a>
            </div>

            <ion-button type="submit" expand="block" [disabled]="auth.busy()">
              {{ auth.busy() ? 'Signing in...' : 'Sign In' }}
            </ion-button>
          </form>

          <p class="av-auth-footer">
            New to AlgoVista?
            <a routerLink="/auth/register">Create an account</a>
          </p>
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-auth-wrap {
      display: flex;
      justify-content: center;
      padding-top: 2.5rem;
    }

    .av-auth-card {
      width: 100%;
      max-width: 440px;
      padding: 2rem;
      border-top: 4px solid var(--ion-color-primary);
      background: var(--av-gradient-hero), var(--av-bg-card);
    }

    h1 {
      margin: 0 0 0.35rem;
      font-size: 1.5rem;
    }

    .av-subtitle {
      margin: 0 0 1.5rem;
      color: var(--av-text-secondary);
      font-size: 0.95rem;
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

    .av-field input {
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      border: 1px solid var(--av-border-subtle);
      background: var(--av-bg-surface);
      color: var(--av-text-primary);
      font-size: 0.95rem;
    }

    .av-field-error {
      color: var(--ion-color-danger);
      font-size: 0.8rem;
      font-weight: 400;
    }

    .av-error-banner {
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      border-radius: 10px;
      border: 1px solid var(--ion-color-danger);
      color: var(--ion-color-danger);
      font-size: 0.9rem;
    }

    .av-form-links {
      display: flex;
      justify-content: flex-end;
      font-size: 0.875rem;
    }

    .av-auth-footer {
      margin: 1.25rem 0 0;
      text-align: center;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }
  `,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly auth = inject(AuthService);

  protected readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    this.errorMessage.set(null);
    try {
      await this.auth.login(this.form.getRawValue());
      const rawRedirect = this.route.snapshot.queryParamMap.get('redirect');
      const safeTarget =
        rawRedirect && rawRedirect.startsWith('/') && !rawRedirect.startsWith('//')
          ? rawRedirect
          : '/';
      await this.router.navigateByUrl(safeTarget);
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Unable to sign in. Check your credentials.',
      );
    }
  }
}
