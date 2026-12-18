import { VisualizationSchema } from '../../core/models';
import {
  computeSnapshotAtStep,
  validateVisualizationSchema,
} from './visualization-state-engine';

describe('VisualizationStateEngine', () => {
  const arraySchema: VisualizationSchema<{ items: number[] }> = {
    schemaVersion: 1,
    rendererType: 'array',
    initialState: { items: [10, 20, 30, 40] },
    events: [
      {
        id: 'step-1',
        type: 'compare',
        indices: [0, 1],
        codeLine: 2,
        explanation: 'Compare first two values.',
      },
      {
        id: 'step-2',
        type: 'swap',
        indices: [0, 1],
        codeLine: 3,
        explanation: 'Swap values at indices 0 and 1.',
      },
    ],
  };

  it('validates supported schemas and rejects malformed events or unsupported schemaVersion', () => {
    expect(validateVisualizationSchema(arraySchema).valid).toBe(true);

    const badVersion = validateVisualizationSchema({ ...arraySchema, schemaVersion: 99 });
    expect(badVersion.valid).toBe(false);
    expect(badVersion.errors[0]).toContain('Unsupported schemaVersion');

    const malformedEvent = validateVisualizationSchema({
      ...arraySchema,
      events: [{ id: '', type: 'compare', explanation: '' }],
    });
    expect(malformedEvent.valid).toBe(false);
  });

  it('computes deterministic snapshots forward, backward, and on reset without mutating initialState', () => {
    const step0 = computeSnapshotAtStep(arraySchema, 0);
    expect(step0.state['items']).toEqual([10, 20, 30, 40]);

    const step1 = computeSnapshotAtStep(arraySchema, 1);
    expect(step1.activeIndices).toEqual([0, 1]);
    expect(step1.codeLine).toBe(2);
    expect(step1.state['items']).toEqual([10, 20, 30, 40]);

    const step2 = computeSnapshotAtStep(arraySchema, 2);
    expect(step2.state['items']).toEqual([20, 10, 30, 40]);

    // Step backward returns cleanly to step 1 without mutation leakage
    const backTo1 = computeSnapshotAtStep(arraySchema, 1);
    expect(backTo1.state['items']).toEqual([10, 20, 30, 40]);
    expect(arraySchema.initialState.items).toEqual([10, 20, 30, 40]);
  });

  it('supports stack push/pop and architecture path/cache events', () => {
    const stackSchema: VisualizationSchema<{ items: string[] }> = {
      schemaVersion: 1,
      rendererType: 'stack',
      initialState: { items: ['A'] },
      events: [
        { id: 's1', type: 'push', payload: { value: 'B' }, explanation: 'Push B' },
        { id: 's2', type: 'pop', explanation: 'Pop top' },
      ],
    };

    expect(computeSnapshotAtStep(stackSchema, 1).state['items']).toEqual(['A', 'B']);
    expect(computeSnapshotAtStep(stackSchema, 2).state['items']).toEqual(['A']);

    const sysSchema: VisualizationSchema = {
      schemaVersion: 1,
      rendererType: 'cache',
      initialState: { nodes: [], edges: [] },
      events: [
        {
          id: 'c1',
          type: 'cacheHit',
          payload: { nodeId: 'redis', edgeIds: ['e1'] },
          explanation: 'Redis hit',
        },
      ],
    };

    const snap = computeSnapshotAtStep(sysSchema, 1);
    expect(snap.activeNodeIds).toEqual(['redis']);
    expect(snap.activeEdgeIds).toEqual(['e1']);
    expect(snap.statusBadges['redis']).toBe('HIT');
  });
});
