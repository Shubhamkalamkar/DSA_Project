import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import {
  IonApp,
  IonHeader,
  IonIcon,
  IonRouterOutlet,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  albumsOutline,
  arrowForwardOutline,
  bookOutline,
  bookmarkOutline,
  browsersOutline,
  checkmarkCircleOutline,
  chevronDownOutline,
  chevronForwardOutline,
  cloudOutline,
  codeSlashOutline,
  compassOutline,
  constructOutline,
  contrastOutline,
  contractOutline,
  cubeOutline,
  expandOutline,
  flameOutline,
  funnelOutline,
  gitNetworkOutline,
  globeOutline,
  gridOutline,
  hardwareChipOutline,
  homeOutline,
  layersOutline,
  libraryOutline,
  logInOutline,
  moonOutline,
  personCircleOutline,
  playCircleOutline,
  pulseOutline,
  rocketOutline,
  schoolOutline,
  searchOutline,
  serverOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  sunnyOutline,
  timeOutline,
} from 'ionicons/icons';
import { AuthService } from './core/auth';
import { NetworkStatusService } from './core/services/network-status.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonHeader,
    IonToolbar,
    IonIcon,
    IonRouterOutlet,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly auth = inject(AuthService);
  protected readonly network = inject(NetworkStatusService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly splashVisible = signal(false);
  protected readonly splashFading = signal(false);
  protected readonly exitHintVisible = signal(false);

  private navDepth = 0;
  private lastNavigationTrigger: string | undefined;
  private handlingHardwareBack = false;
  private lastBackPressAt = 0;
  private exitHintTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    const isBrowserRuntime =
      typeof window !== 'undefined' &&
      typeof navigator !== 'undefined' &&
      !navigator.userAgent.toLowerCase().includes('jsdom');

    if (isBrowserRuntime) {
      this.splashVisible.set(true);
      const fadeTimer = setTimeout(() => this.splashFading.set(true), 850);
      const hideTimer = setTimeout(() => this.splashVisible.set(false), 1200);
      this.destroyRef.onDestroy(() => {
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      });
    }

    const startSub = this.router.events
      .pipe(filter((evt): evt is NavigationStart => evt instanceof NavigationStart))
      .subscribe((evt) => {
        this.lastNavigationTrigger = evt.navigationTrigger;
      });

    const endSub = this.router.events
      .pipe(filter((evt): evt is NavigationEnd => evt instanceof NavigationEnd))
      .subscribe(() => {
        if (this.handlingHardwareBack) {
          this.handlingHardwareBack = false;
          return;
        }
        if (this.lastNavigationTrigger === 'popstate') {
          this.navDepth = Math.max(0, this.navDepth - 1);
        } else if (this.lastNavigationTrigger === 'imperative') {
          this.navDepth += 1;
        }
      });

    if (typeof window !== 'undefined') {
      (window as Window & { __avHandleHardwareBack?: () => boolean }).__avHandleHardwareBack = () =>
        this.handleHardwareBack();
    }

    this.destroyRef.onDestroy(() => {
      startSub.unsubscribe();
      endSub.unsubscribe();
      if (this.exitHintTimer !== null) {
        clearTimeout(this.exitHintTimer);
      }
      if (typeof window !== 'undefined') {
        delete (window as Window & { __avHandleHardwareBack?: () => boolean })
          .__avHandleHardwareBack;
      }
    });
    addIcons({
      albumsOutline,
      arrowForwardOutline,
      bookOutline,
      bookmarkOutline,
      browsersOutline,
      checkmarkCircleOutline,
      chevronDownOutline,
      chevronForwardOutline,
      cloudOutline,
      codeSlashOutline,
      compassOutline,
      constructOutline,
      contrastOutline,
      contractOutline,
      cubeOutline,
      expandOutline,
      flameOutline,
      funnelOutline,
      gitNetworkOutline,
      globeOutline,
      gridOutline,
      hardwareChipOutline,
      homeOutline,
      layersOutline,
      libraryOutline,
      logInOutline,
      moonOutline,
      personCircleOutline,
      playCircleOutline,
      pulseOutline,
      rocketOutline,
      schoolOutline,
      searchOutline,
      serverOutline,
      shieldCheckmarkOutline,
      sparklesOutline,
      sunnyOutline,
      timeOutline,
    });
  }

  handleHardwareBack(): boolean {
    if (typeof window !== 'undefined') {
      const overlayEvent = new CustomEvent('av-hardware-back', { cancelable: true });
      const notCanceled = window.dispatchEvent(overlayEvent);
      if (!notCanceled) {
        return true;
      }
    }

    const path = this.router.url.split('?')[0].split('#')[0] || '/';
    if (path !== '/') {
      this.handlingHardwareBack = true;
      if (this.navDepth > 0) {
        this.navDepth -= 1;
        this.location.back();
      } else {
        void this.router.navigateByUrl('/');
      }
      return true;
    }

    const now = Date.now();
    if (now - this.lastBackPressAt < 2000) {
      this.exitHintVisible.set(false);
      return false;
    }

    this.lastBackPressAt = now;
    this.exitHintVisible.set(true);
    if (this.exitHintTimer !== null) {
      clearTimeout(this.exitHintTimer);
    }
    this.exitHintTimer = setTimeout(() => {
      this.exitHintVisible.set(false);
    }, 2000);
    return true;
  }
}
