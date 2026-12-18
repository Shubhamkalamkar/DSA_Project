import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';
import { catchError, of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { Bookmark } from '../../core/models';
import { BookmarkRepository } from '../../core/repositories';
import { CourseCatalogService } from '../../core/services/course-catalog.service';
import { EmptyStateComponent } from '../../shared/components';

@Component({
  selector: 'av-bookmarks-page',
  standalone: true,
  imports: [RouterLink, IonContent, IonButton, EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ion-content>
      <div class="av-container av-bookmarks">
        <h1>Bookmarks</h1>
        <p class="av-muted">Saved lessons, courses, visualizations, and coding problems.</p>

        @if (bookmarks().length === 0) {
          <av-empty-state
            icon="library-outline"
            title="No Bookmarks Yet"
            message="Bookmark lessons or problems while learning to find them quickly here."
          >
            <ion-button routerLink="/courses" class="av-mt">Browse Courses</ion-button>
          </av-empty-state>
        } @else {
          <ul class="av-bookmark-list">
            @for (bm of bookmarks(); track bm.id) {
              <li class="av-card av-bm-row">
                <div>
                  <span class="av-pill">{{ bm.contentType }}</span>
                  <strong>{{ bm.contentId }}</strong>
                  <p class="av-muted">Saved on {{ bm.createdAt }}</p>
                </div>
                <ion-button size="small" fill="outline" color="danger" (click)="remove(bm)">
                  Remove
                </ion-button>
              </li>
            }
          </ul>
        }
      </div>
    </ion-content>
  `,
  styles: `
    .av-bookmarks h1 {
      margin: 0 0 0.25rem;
    }

    .av-muted {
      color: var(--av-text-secondary);
      margin: 0 0 1rem;
      font-size: 0.9rem;
    }

    .av-bookmark-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .av-bm-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .av-pill {
      display: inline-block;
      margin-right: 0.5rem;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      padding: 0.2rem 0.5rem;
      border-radius: 999px;
      background: rgba(79, 70, 229, 0.12);
      color: var(--ion-color-primary);
    }

    .av-mt {
      margin-top: 1rem;
    }
  `,
})
export class BookmarksPage {
  private readonly catalog = inject(CourseCatalogService);
  private readonly bookmarkRepo = inject(BookmarkRepository);
  private readonly auth = inject(AuthService);

  protected readonly bookmarks = toSignal(
    this.catalog.watchMyBookmarks().pipe(catchError(() => of([] as Bookmark[]))),
    { initialValue: [] as Bookmark[] },
  );

  protected async remove(bm: Bookmark): Promise<void> {
    const user = this.auth.currentUser();
    if (!user) return;
    await this.bookmarkRepo.toggle(user.uid, bm.contentType, bm.contentId);
  }
}
