import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { AuthService } from '../../core/auth';

function passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  if (password && confirm && password !== confirm) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'av-register-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, IonContent, IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-auth-wrap">
        <section class="av-card av-auth-card">
          <h1>Create your AlgoVista account</h1>
          <p class="av-subtitle">Track learning progress, bookmarks, quizzes, and coding practice.</p>

          @if (errorMessage()) {
            <div class="av-error-banner" role="alert">{{ errorMessage() }}</div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="av-form" novalidate>
            <label class="av-field">
              <span>Full Name</span>
              <input
                type="text"
                formControlName="displayName"
                autocomplete="name"
                placeholder="Your name"
              />
              @if (form.controls.displayName.touched && form.controls.displayName.invalid) {
                <small class="av-field-error">Name must be at least 2 characters.</small>
              }
            </label>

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
                autocomplete="new-password"
                placeholder="Minimum 8 characters"
              />
              @if (form.controls.password.touched && form.controls.password.invalid) {
                <small class="av-field-error">Password must be at least 8 characters.</small>
              }
            </label>

            <label class="av-field">
              <span>Confirm Password</span>
              <input
                type="password"
                formControlName="confirmPassword"
                autocomplete="new-password"
                placeholder="Re-enter password"
              />
              @if (form.controls.confirmPassword.touched && form.hasError('passwordMismatch')) {
                <small class="av-field-error">Passwords do not match.</small>
              }
            </label>

            <ion-button type="submit" expand="block" [disabled]="auth.busy()">
              {{ auth.busy() ? 'Creating account...' : 'Create Account' }}
            </ion-button>
          </form>

          <p class="av-auth-footer">
            Already have an account?
            <a routerLink="/auth/login">Sign in</a>
          </p>
        </section>
      </div>
    </ion-content>
  `,
  styles: `
    .av-auth-wrap {
      display: flex;
      justify-content: center;
      padding-top: 2rem;
    }

    .av-auth-card {
      width: 100%;
      max-width: 460px;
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

    .av-auth-footer {
      margin: 1.25rem 0 0;
      text-align: center;
      color: var(--av-text-secondary);
      font-size: 0.9rem;
    }
  `,
})
export class RegisterPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group(
    {
      displayName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatchValidator },
  );

  async onSubmit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }

    this.errorMessage.set(null);
    const { displayName, email, password } = this.form.getRawValue();
    try {
      await this.auth.register({ displayName, email, password });
      await this.router.navigateByUrl('/');
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Unable to create account right now.',
      );
    }
  }
}
