import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

@Component({
  selector: 'av-empty-state',
  standalone: true,
  imports: [IonIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="av-empty-state av-card">
      <ion-icon [name]="icon()" aria-hidden="true" class="av-empty-icon"></ion-icon>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
      <ng-content></ng-content>
    </div>
  `,
  styles: `
    .av-empty-state {
      text-align: center;
      padding: 2.5rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
    }

    .av-empty-icon {
      font-size: 2.5rem;
      color: var(--ion-color-primary);
    }

    h3 {
      margin: 0.25rem 0 0;
      font-size: 1.125rem;
      font-weight: 600;
    }

    p {
      margin: 0;
      max-width: 46ch;
      color: var(--av-text-secondary);
      line-height: 1.5;
    }
  `,
})
export class EmptyStateComponent {
  readonly icon = input<string>('layers-outline');
  readonly title = input.required<string>();
  readonly message = input.required<string>();
}
