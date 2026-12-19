import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { AuthService } from './core/auth';
import { App } from './app';

@Component({ standalone: true, template: '<p>Dummy</p>' })
class DummyRouteComponent {}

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
        provideRouter([
          { path: '', component: DummyRouteComponent },
          { path: 'categories', component: DummyRouteComponent },
        ]),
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

  it('handles hardware back navigation across routes, overlays, and double-back exit at Home', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await fixture.whenStable();

    await router.navigateByUrl('/categories');
    fixture.detectChanges();

    // 1. Overlay intercept takes precedence
    const intercept = (e: Event) => e.preventDefault();
    window.addEventListener('av-hardware-back', intercept);
    expect(fixture.componentInstance.handleHardwareBack()).toBe(true);
    expect(router.url).toBe('/categories');
    window.removeEventListener('av-hardware-back', intercept);

    // 2. Navigating back from /categories stays in app
    expect(fixture.componentInstance.handleHardwareBack()).toBe(true);

    // 3. On Home '/', first back shows toast & stays; second within 2s exits (returns false)
    await router.navigateByUrl('/');
    fixture.detectChanges();
    expect(fixture.componentInstance.handleHardwareBack()).toBe(true);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Press back again to exit');

    expect(fixture.componentInstance.handleHardwareBack()).toBe(false);
  });
});
