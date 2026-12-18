import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonRouterOutlet,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  cloudOutline,
  codeSlashOutline,
  constructOutline,
  contrastOutline,
  gridOutline,
  layersOutline,
  libraryOutline,
  moonOutline,
  personCircleOutline,
  pulseOutline,
  shieldCheckmarkOutline,
  sunnyOutline,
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
    IonTitle,
    IonButtons,
    IonButton,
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

  constructor() {
    addIcons({
      cloudOutline,
      codeSlashOutline,
      constructOutline,
      contrastOutline,
      gridOutline,
      layersOutline,
      libraryOutline,
      moonOutline,
      personCircleOutline,
      pulseOutline,
      shieldCheckmarkOutline,
      sunnyOutline,
    });
  }
}
