import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonButton } from '@ionic/angular';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'av-admin-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IonButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="av-admin-nav av-card" aria-label="Admin CMS Navigation">
      <ion-button
        size="small"
        fill="clear"
        routerLink="/admin"
        [routerLinkActiveOptions]="{ exact: true }"
        routerLinkActive="av-admin-active"
      >
        Dashboard
      </ion-button>
      <ion-button
        size="small"
        fill="clear"
        routerLink="/admin/categories"
        routerLinkActive="av-admin-active"
      >
        Categories
      </ion-button>
      <ion-button
        size="small"
        fill="clear"
        routerLink="/admin/courses"
        routerLinkActive="av-admin-active"
      >
        Courses
      </ion-button>
      <ion-button
        size="small"
        fill="clear"
        routerLink="/admin/visualizations"
        routerLinkActive="av-admin-active"
      >
        Visualizations
      </ion-button>
      <ion-button
        size="small"
        fill="clear"
        routerLink="/admin/problems"
        routerLinkActive="av-admin-active"
      >
        Problems
      </ion-button>
      @if (auth.hasPermission('audit:read')) {
        <ion-button
          size="small"
          fill="clear"
          routerLink="/admin/audit-logs"
          routerLinkActive="av-admin-active"
        >
          Audit Logs
        </ion-button>
      }
    </nav>
  `,
  styles: `
    .av-admin-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      padding: 0.5rem 0.75rem;
      margin-bottom: 1.25rem;
      max-width: 100%;
    }

    @media (max-width: 640px) {
      .av-admin-nav {
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .av-admin-nav ion-button {
        flex-shrink: 0;
      }
    }

    .av-admin-active {
      font-weight: 700;
      --color: var(--ion-color-primary);
    }
  `,
})
export class AdminNavComponent {
  protected readonly auth = inject(AuthService);
}
