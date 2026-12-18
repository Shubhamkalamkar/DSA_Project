import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { AuthService } from './core/auth';
import { App } from './app';

describe('App', () => {
  let isAuthenticatedSig = signal(false);
  let canAccessAdminSig = signal(false);

  beforeEach(async () => {
    isAuthenticatedSig = signal(false);
    canAccessAdminSig = signal(false);

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            isAuthenticated: isAuthenticatedSig.asReadonly(),
            canAccessAdmin: canAccessAdminSig.asReadonly(),
          },
        },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders Sign In when signed out and shows Profile/Admin for admin roles', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('AlgoVista');
    expect(compiled.textContent).toContain('Learn');
    expect(compiled.textContent).toContain('Visualize');
    expect(compiled.textContent).toContain('Practice');
    expect(compiled.textContent).toContain('Sign In');
    expect(compiled.textContent).not.toContain('Admin');

    isAuthenticatedSig.set(true);
    canAccessAdminSig.set(true);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.textContent).toContain('Profile');
    expect(compiled.textContent).toContain('Admin');
    expect(compiled.textContent).not.toContain('Sign In');
  });
});
