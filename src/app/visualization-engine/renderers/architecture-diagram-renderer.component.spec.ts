import { TestBed } from '@angular/core/testing';
import { computeSnapshotAtStep } from '../core/visualization-state-engine';
import { VisualizationSchema } from '../../core/models';
import { ArchitectureDiagramRendererComponent } from './architecture-diagram-renderer.component';

describe('ArchitectureDiagramRendererComponent', () => {
  const lbSchema: VisualizationSchema = {
    schemaVersion: 1,
    rendererType: 'load-balancer',
    initialState: {
      nodes: [
        {
          id: 'client',
          label: 'Browser',
          category: 'client',
          description: 'Sends HTTP traffic',
          position: { x: 80, y: 160 },
        },
        {
          id: 'lb',
          label: 'Load Balancer',
          category: 'network',
          description: 'Distributes incoming requests',
          position: { x: 320, y: 160 },
        },
      ],
      edges: [{ id: 'e1', from: 'client', to: 'lb', label: 'HTTPS Request', kind: 'http' }],
    },
    events: [
      {
        id: 'step-1',
        type: 'highlightPath',
        payload: { edgeIds: ['e1'], nodeIds: ['client', 'lb'] },
        explanation: 'Request enters Load Balancer.',
      },
    ],
  };

  it('renders nodes, edges, zoom controls, and inspects selected node', async () => {
    const fixture = TestBed.createComponent(ArchitectureDiagramRendererComponent);
    fixture.componentRef.setInput('snapshot', computeSnapshotAtStep(lbSchema, 1));
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Browser');
    expect(el.textContent).toContain('Load Balancer');
    expect(el.textContent).toContain('HTTPS Request');
    expect(el.querySelectorAll('.av-arch-edge-active').length).toBe(1);

    fixture.componentInstance.adjustZoom(0.15);
    expect(fixture.componentInstance.zoom()).toBe(1.15);
    fixture.componentInstance.resetZoom();
    expect(fixture.componentInstance.zoom()).toBe(1);

    fixture.componentInstance.selectedNodeId.set('lb');
    fixture.detectChanges();
    expect(el.textContent).toContain('Distributes incoming requests');
  });
});
