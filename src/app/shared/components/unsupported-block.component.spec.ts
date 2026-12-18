import { TestBed } from '@angular/core/testing';
import { UnsupportedBlockComponent } from './unsupported-block.component';

describe('UnsupportedBlockComponent', () => {
  it('renders a graceful fallback with the unknown block type name', async () => {
    await TestBed.configureTestingModule({
      imports: [UnsupportedBlockComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(UnsupportedBlockComponent);
    fixture.componentRef.setInput('blockType', 'customFutureWidget');
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Unsupported content block');
    expect(el.textContent).toContain('customFutureWidget');
  });
});
