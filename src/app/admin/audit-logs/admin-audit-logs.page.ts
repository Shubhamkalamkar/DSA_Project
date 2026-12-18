import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { EmptyStateComponent } from '../../shared/components';
import { AdminNavComponent } from '../components/admin-nav.component';
import { AdminCmsService } from '../services/admin-cms.service';

@Component({
  selector: 'av-admin-audit-logs-page',
  standalone: true,
  imports: [IonContent, AdminNavComponent, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container">
        <av-admin-nav />
        <h1>Audit Logs</h1>
        <p class="av-muted">Append-only trail of administrative and publishing actions.</p>

        @if (logs().length === 0) {
          <av-empty-state
            icon="shield-checkmark-outline"
            title="No Audit Events Yet"
            message="Privileged admin mutations (category saves, course revisions, status transitions, catalog seeding) are recorded here automatically."
          />
        } @else {
          <div class="av-card av-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Actor</th>
                  <th>Action</th>
                  <th>Entity</th>
                </tr>
              </thead>
              <tbody>
                @for (log of logs(); track log.id) {
                  <tr>
                    <td>{{ log.timestamp }}</td>
                    <td><code>{{ log.actorId }}</code></td>
                    <td><strong>{{ log.action }}</strong></td>
                    <td>{{ log.entityType }} / <code>{{ log.entityId }}</code></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </ion-content>
  `,
  styles: `
    h1 {
      margin: 0 0 0.25rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0 0 1rem;
    }

    .av-table-wrap {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      text-align: left;
      padding: 0.6rem 0.75rem;
      border-bottom: 1px solid var(--av-border-subtle);
      font-size: 0.88rem;
    }
  `,
})
export class AdminAuditLogsPage {
  private readonly cms = inject(AdminCmsService);

  protected readonly logs = toSignal(
    this.cms.listRecentAuditLogs(100).pipe(catchError(() => of([]))),
    { initialValue: [] },
  );
}
