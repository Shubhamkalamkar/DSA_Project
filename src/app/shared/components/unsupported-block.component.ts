import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'av-unsupported-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="av-unsupported-block av-card" role="note">
      <strong>Unsupported content block:</strong>
      <code>{{ blockType() }}</code>
      <p>
        This block type requires an updated renderer version and cannot be displayed right now.
      </p>
    </aside>
  `,
  styles: `
    .av-unsupported-block {
      border-left: 4px solid var(--ion-color-warning);
      font-size: 0.925rem;
    }

    p {
      margin: 0.4rem 0 0;
      color: var(--av-text-secondary);
    }
  `,
})
export class UnsupportedBlockComponent {
  readonly blockType = input.required<string>();
}
