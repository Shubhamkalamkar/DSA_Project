import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'av-forgot-password-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-auth-wrap">
        <section class="av-card av-auth-card">
          <h1>Reset your password</h1>
          <p class="av-subtitle">
            Enter your account email and we will send you a password reset link.
          </p>

          @if (sent()) {
            <div class="av-success-banner" role="status">
              If an account exists for that email, a password reset link has been sent.
            </div>
          }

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

            <ion-button type="submit" expand="block" [disabled]="auth.busy()">
              {{ auth.busy() ? 'Sending...' : 'Send Reset Link' }}
            </ion-button>
          </form>

          <p class="av-auth-footer">
            Remembered your password?
            <a routerLink="/auth/login">Back to Sign In</a>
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

    .av-auth-footer {
      margin: 1.25rem 0 0;
      text-align: center;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }
  `,
})
export class ForgotPasswordPage {
  private readonly fb = inject(FormBuilder);
  protected readonly auth = inject(AuthService);

  protected readonly sent = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  async onSubmit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    this.errorMessage.set(null);
    this.sent.set(false);
    try {
      await this.auth.sendPasswordReset(this.form.controls.email.value);
      this.sent.set(true);
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Could not send reset email.',
      );
    }
  }
}
