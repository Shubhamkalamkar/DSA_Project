import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { AuthService } from '../../core/auth';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  const loginSpy = vi.fn().mockResolvedValue({
    uid: 'u1',
    email: 'learner@algovista.dev',
    displayName: 'Learner',
    photoURL: null,
    emailVerified: true,
    role: 'student',
  });

  beforeEach(async () => {
    loginSpy.mockClear();
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            busy: signal(false).asReadonly(),
            login: loginSpy,
          },
        },
      ],
    }).compileComponents();
  });

  it('does not call login when form is invalid', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    await fixture.whenStable();

    await fixture.componentInstance.onSubmit();
    expect(loginSpy).not.toHaveBeenCalled();
  });

  it('submits valid credentials and navigates home', async () => {
    const fixture = TestBed.createComponent(LoginPage);
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    fixture.componentInstance.form.setValue({
      email: 'learner@algovista.dev',
      password: 'Password123!',
    });

    await fixture.componentInstance.onSubmit();

    expect(loginSpy).toHaveBeenCalledWith({
      email: 'learner@algovista.dev',
      password: 'Password123!',
    });
    expect(navigateSpy).toHaveBeenCalledWith('/');
  });
});
