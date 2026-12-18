import { DestroyRef, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NetworkStatusService {
  private readonly destroyRef = inject(DestroyRef);

  private readonly _online = signal(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  readonly online = this._online.asReadonly();

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const onOnline = () => this._online.set(true);
    const onOffline = () => this._online.set(false);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    });
  }
}
