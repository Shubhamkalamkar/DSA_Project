import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
    document.documentElement.classList.remove('av-theme-light', 'av-theme-dark');
  });

  it('defaults to system mode', () => {
    expect(service.mode()).toBe('system');
  });

  it('applies dark and light theme classes on documentElement', () => {
    service.setTheme('dark');
    expect(document.documentElement.classList.contains('av-theme-dark')).toBe(true);
    expect(document.documentElement.classList.contains('av-theme-light')).toBe(false);

    service.toggleTheme();
    expect(service.mode()).toBe('light');
    expect(document.documentElement.classList.contains('av-theme-light')).toBe(true);
    expect(document.documentElement.classList.contains('av-theme-dark')).toBe(false);
  });
});
