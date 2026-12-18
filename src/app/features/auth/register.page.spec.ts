import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { AuthService } from '../../core/auth';
import { RegisterPage } from './register.page';

describe('RegisterPage', () => {
  const registerSpy = vi.fn().mockResolvedValue({
    uid: 'u2',
    email: 'new@algovista.dev',
    displayName: 'New User',
    photoURL: null,
    emailVerified: false,
    role: 'student',
  });

  beforeEach(async () => {
    registerSpy.mockClear();
    await TestBed.configureTestingModule({
      imports: [RegisterPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            busy: signal(false).asReadonly(),
            register: registerSpy,
          },
        },
      ],
    }).compileComponents();
  });

  it('rejects mismatched passwords', async () => {
    const fixture = TestBed.createComponent(RegisterPage);
    fixture.componentInstance.form.setValue({
      displayName: 'New User',
      email: 'new@algovista.dev',
      password: 'Password123!',
      confirmPassword: 'DifferentPassword!',
    });

    expect(fixture.componentInstance.form.hasError('passwordMismatch')).toBe(true);
    await fixture.componentInstance.onSubmit();
    expect(registerSpy).not.toHaveBeenCalled();
  });

  it('registers valid user and navigates home', async () => {
    const fixture = TestBed.createComponent(RegisterPage);
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    fixture.componentInstance.form.setValue({
      displayName: 'New User',
      email: 'new@algovista.dev',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    });

    await fixture.componentInstance.onSubmit();

    expect(registerSpy).toHaveBeenCalledWith({
      displayName: 'New User',
      email: 'new@algovista.dev',
      password: 'Password123!',
    });
    expect(navigateSpy).toHaveBeenCalledWith('/');
  });
});
