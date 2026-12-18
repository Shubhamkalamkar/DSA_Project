import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular';
import { VisualizationSchema } from '../../core/models';
import { VisualizationPlayerComponent } from './visualization-player.component';

describe('VisualizationPlayerComponent', () => {
  const validSchema: VisualizationSchema = {
    schemaVersion: 1,
    rendererType: 'array',
    initialState: { items: [10, 20, 30] },
    events: [
      { id: 's1', type: 'compare', indices: [0, 1], codeLine: 1, explanation: 'Step 1 compare.' },
      { id: 's2', type: 'swap', indices: [0, 1], codeLine: 2, explanation: 'Step 2 swap.' },
    ],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualizationPlayerComponent],
      providers: [provideIonicAngular()],
    }).compileComponents();
  });

  it('steps forward, backward, resets, and adjusts playback speed', async () => {
    const fixture = TestBed.createComponent(VisualizationPlayerComponent);
    fixture.componentRef.setInput('schema', validSchema);
    fixture.componentRef.setInput('title', 'Array Trace');
    fixture.componentRef.setInput('codeSnippet', 'if (a[0] < a[1])\n  swap(0, 1)');
    await fixture.whenStable();

    const player = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('Step 0 / 2');

    player.nextStep();
    fixture.detectChanges();
    expect(player.currentStep()).toBe(1);
    expect(el.textContent).toContain('Step 1 compare.');

    player.nextStep();
    fixture.detectChanges();
    expect(player.currentStep()).toBe(2);
    expect(el.textContent).toContain('Step 2 swap.');

    player.prevStep();
    fixture.detectChanges();
    expect(player.currentStep()).toBe(1);

    player.setSpeed(2);
    expect(player.speed()).toBe(2);

    player.reset();
    fixture.detectChanges();
    expect(player.currentStep()).toBe(0);
  });

  it('handles play and pause cleanly', async () => {
    const fixture = TestBed.createComponent(VisualizationPlayerComponent);
    fixture.componentRef.setInput('schema', validSchema);
    await fixture.whenStable();

    vi.useFakeTimers();
    try {
      const player = fixture.componentInstance;
      player.play();
      expect(player.playing()).toBe(true);

      vi.advanceTimersByTime(1200);
      expect(player.currentStep()).toBe(1);

      player.pause();
      expect(player.playing()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('displays an explicit validation error for unsupported schemaVersion', async () => {
    const fixture = TestBed.createComponent(VisualizationPlayerComponent);
    fixture.componentRef.setInput('schema', {
      ...validSchema,
      schemaVersion: 42,
    });
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Unsupported schemaVersion "42"');
  });
});
