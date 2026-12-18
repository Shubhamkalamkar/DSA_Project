import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-unauthorized-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-empty-state
          icon="shield-checkmark-outline"
          title="Access Restricted"
          message="Your account does not have the verified role permissions required for this section."
        >
          <ion-button routerLink="/" class="av-back-home">Return to Home</ion-button>
        </av-empty-state>
      </div>
    </ion-content>
  `,
  styles: `
    .av-back-home {
      margin-top: 1rem;
    }
  `,
})
export class UnauthorizedPage {}
