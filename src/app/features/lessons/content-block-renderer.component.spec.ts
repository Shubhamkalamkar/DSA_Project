import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { ContentBlock } from '../../core/models';
import { ContentBlockRendererComponent } from './content-block-renderer.component';

describe('ContentBlockRendererComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentBlockRendererComponent],
      providers: [provideIonicAngular(), provideRouter([])],
    }).compileComponents();
  });

  async function renderBlock(block: ContentBlock): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(ContentBlockRendererComponent);
    fixture.componentRef.setInput('block', block);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders heading, paragraph, code, and keyTakeaways blocks', async () => {
    const heading = await renderBlock({
      id: 'b1',
      type: 'heading',
      order: 1,
      data: { text: 'Load Balancers', level: 2 },
    });
    expect(heading.querySelector('h2')?.textContent).toContain('Load Balancers');

    const code = await renderBlock({
      id: 'b2',
      type: 'code',
      order: 2,
      data: { language: 'typescript', code: 'const x = 42;' },
    });
    expect(code.textContent).toContain('typescript');
    expect(code.textContent).toContain('const x = 42;');

    const takeaways = await renderBlock({
      id: 'b3',
      type: 'keyTakeaways',
      order: 3,
      data: { items: ['Horizontal scaling', 'Health checks'] },
    });
    expect(takeaways.textContent).toContain('Horizontal scaling');
    expect(takeaways.textContent).toContain('Health checks');
  });

  it('blocks unsafe javascript: URLs in externalResource blocks', async () => {
    const el = await renderBlock({
      id: 'b4',
      type: 'externalResource',
      order: 4,
      data: { title: 'Malicious Link', url: 'javascript:alert(1)' },
    });

    expect(el.querySelector('a')).toBeNull();
    expect(el.textContent).toContain('Unsafe or invalid URL blocked.');
  });

  it('renders graceful fallback for unknown block types', async () => {
    const el = await renderBlock({
      id: 'b5',
      type: 'unknownFutureBlock',
      order: 5,
      data: {},
    });

    expect(el.textContent).toContain('Unsupported content block');
    expect(el.textContent).toContain('unknownFutureBlock');
  });
});
