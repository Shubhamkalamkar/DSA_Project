import { VisualizationEvent, VisualizationSchema } from '../../core/models';
import {
  VisualizationSnapshot,
  isSupportedRendererType,
} from './visualization-runtime.model';

export interface SchemaValidationOutcome {
  valid: boolean;
  errors: string[];
}

export function validateVisualizationSchema(
  schema: Partial<VisualizationSchema> | null | undefined,
): SchemaValidationOutcome {
  const errors: string[] = [];

  if (!schema || typeof schema !== 'object') {
    return { valid: false, errors: ['Visualization schema is missing.'] };
  }

  if (schema.schemaVersion !== 1) {
    errors.push(`Unsupported schemaVersion "${String(schema.schemaVersion)}". Expected version 1.`);
  }

  if (!isSupportedRendererType(schema.rendererType)) {
    errors.push(`Unsupported rendererType "${String(schema.rendererType)}".`);
  }

  if (!schema.initialState || typeof schema.initialState !== 'object' || Array.isArray(schema.initialState)) {
    errors.push('Visualization initialState must be a JSON object.');
  }

  if (!Array.isArray(schema.events)) {
    errors.push('Visualization events must be an array.');
  } else {
    for (let i = 0; i < schema.events.length; i += 1) {
      const evt = schema.events[i];
      if (!evt || typeof evt !== 'object') {
        errors.push(`Event at index ${i} is malformed.`);
        break;
      }
      if (typeof evt.id !== 'string' || !evt.id.trim()) {
        errors.push(`Event at index ${i} is missing an id.`);
        break;
      }
      if (typeof evt.type !== 'string' || !evt.type.trim()) {
        errors.push(`Event "${evt.id}" is missing a type.`);
        break;
      }
      if (typeof evt.explanation !== 'string' || !evt.explanation.trim()) {
        errors.push(`Event "${evt.id}" is missing an explanation.`);
        break;
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function computeSnapshotAtStep(
  schema: VisualizationSchema,
  stepIndex: number,
): VisualizationSnapshot {
  const clampedStep = Math.max(0, Math.min(stepIndex, schema.events.length));
  const state = deepClone(schema.initialState ?? {});
  const sortedSet = new Set<number>();
  const visitedNodes = new Set<string>();
  const pointers: Record<string, number> = {};
  const statusBadges: Record<string, string> = {};

  let activeIndices: number[] = [];
  let activeNodeIds: string[] = [];
  let activeEdgeIds: string[] = [];
  let activeEvent: VisualizationEvent | null = null;

  for (let i = 0; i < clampedStep; i += 1) {
    const evt = schema.events[i];
    activeEvent = evt;
    activeIndices = Array.isArray(evt.indices) ? [...evt.indices] : [];
    activeNodeIds = [];
    activeEdgeIds = [];

    applyEvent(evt, state, {
      sortedSet,
      visitedNodes,
      pointers,
      statusBadges,
      setActiveIndices: (idx) => {
        activeIndices = idx;
      },
      setActiveNodes: (ids) => {
        activeNodeIds = ids;
      },
      setActiveEdges: (ids) => {
        activeEdgeIds = ids;
      },
    });
  }

  return {
    stepIndex: clampedStep,
    totalSteps: schema.events.length,
    activeEvent,
    explanation:
      activeEvent?.explanation ?? 'Initial state. Press Play or Next Step to start the trace.',
    codeLine: activeEvent?.codeLine,
    state,
    activeIndices,
    sortedIndices: [...sortedSet],
    pointers: { ...pointers },
    activeNodeIds,
    visitedNodeIds: [...visitedNodes],
    activeEdgeIds,
    statusBadges: { ...statusBadges },
  };
}

interface EventReducerContext {
  sortedSet: Set<number>;
  visitedNodes: Set<string>;
  pointers: Record<string, number>;
  statusBadges: Record<string, string>;
  setActiveIndices: (indices: number[]) => void;
  setActiveNodes: (ids: string[]) => void;
  setActiveEdges: (ids: string[]) => void;
}

function applyEvent(
  evt: VisualizationEvent,
  state: Record<string, unknown>,
  ctx: EventReducerContext,
): void {
  const payload = evt.payload ?? {};
  const items = Array.isArray(state['items']) ? (state['items'] as unknown[]) : null;

  if (payload['metrics'] && typeof payload['metrics'] === 'object' && !Array.isArray(payload['metrics'])) {
    const existing =
      state['metrics'] && typeof state['metrics'] === 'object'
        ? (state['metrics'] as Record<string, unknown>)
        : {};
    state['metrics'] = { ...existing, ...(payload['metrics'] as Record<string, unknown>) };
  }

  if (typeof payload['auxLabel'] === 'string') {
    state['auxLabel'] = payload['auxLabel'];
  }
  if (Array.isArray(payload['auxItems'])) {
    state['auxItems'] = [...payload['auxItems']];
  }

  switch (evt.type) {
    case 'compare':
    case 'highlight': {
      const indices = evt.indices ?? readNumberArray(payload['indices']);
      ctx.setActiveIndices(indices);
      break;
    }
    case 'swap': {
      const indices = evt.indices ?? readNumberArray(payload['indices']);
      ctx.setActiveIndices(indices);
      if (items && indices.length >= 2) {
        const [a, b] = indices;
        if (a >= 0 && b >= 0 && a < items.length && b < items.length) {
          [items[a], items[b]] = [items[b], items[a]];
        }
      }
      break;
    }
    case 'set':
    case 'update': {
      const index = typeof payload['index'] === 'number' ? payload['index'] : evt.indices?.[0];
      if (items && typeof index === 'number' && index >= 0 && index < items.length) {
        items[index] = payload['value'];
        ctx.setActiveIndices([index]);
      }
      break;
    }
    case 'markSorted': {
      const indices = evt.indices ?? readNumberArray(payload['indices']);
      for (const idx of indices) {
        ctx.sortedSet.add(idx);
      }
      break;
    }
    case 'pointer': {
      const batch = payload['pointers'];
      if (batch && typeof batch === 'object' && !Array.isArray(batch)) {
        const nextActive: number[] = [];
        for (const [k, v] of Object.entries(batch as Record<string, unknown>)) {
          if (typeof v === 'number' && v >= 0) {
            ctx.pointers[k] = v;
            nextActive.push(v);
          } else if (v === null) {
            delete ctx.pointers[k];
          }
        }
        if (nextActive.length > 0) {
          ctx.setActiveIndices(nextActive);
        }
      } else {
        const name = typeof payload['name'] === 'string' ? payload['name'] : 'ptr';
        const index = typeof payload['index'] === 'number' ? payload['index'] : -1;
        if (index >= 0) {
          ctx.pointers[name] = index;
          ctx.setActiveIndices([index]);
        }
      }
      break;
    }
    case 'clearPointers': {
      for (const key of Object.keys(ctx.pointers)) {
        delete ctx.pointers[key];
      }
      break;
    }
    case 'push':
    case 'enqueue': {
      if (items && payload['value'] !== undefined) {
        items.push(payload['value']);
        ctx.setActiveIndices([items.length - 1]);
      }
      break;
    }
    case 'pop': {
      if (items && items.length > 0) {
        items.pop();
      }
      break;
    }
    case 'dequeue': {
      if (items && items.length > 0) {
        items.shift();
      }
      break;
    }
    case 'visitNode':
    case 'highlightNode': {
      const nodeId = typeof payload['nodeId'] === 'string' ? payload['nodeId'] : '';
      const nodeIds = readStringArray(payload['nodeIds']);
      const merged = nodeId ? [nodeId, ...nodeIds] : nodeIds;
      ctx.setActiveNodes(merged);
      for (const id of merged) {
        ctx.visitedNodes.add(id);
      }
      if (nodeId && typeof payload['badge'] === 'string') {
        ctx.statusBadges[nodeId] = payload['badge'];
      }
      break;
    }
    case 'highlightEdge':
    case 'highlightPath': {
      const edgeIds = readStringArray(payload['edgeIds']);
      const nodeIds = readStringArray(payload['nodeIds']);
      ctx.setActiveEdges(edgeIds);
      ctx.setActiveNodes(nodeIds);
      for (const id of nodeIds) {
        ctx.visitedNodes.add(id);
      }
      break;
    }
    case 'cacheHit':
    case 'cacheMiss': {
      const nodeId = typeof payload['nodeId'] === 'string' ? payload['nodeId'] : 'cache';
      ctx.setActiveNodes([nodeId]);
      ctx.statusBadges[nodeId] = evt.type === 'cacheHit' ? 'HIT' : 'MISS';
      ctx.setActiveEdges(readStringArray(payload['edgeIds']));
      break;
    }
    case 'setCell': {
      const grid = Array.isArray(state['grid']) ? (state['grid'] as unknown[]) : null;
      const row = typeof payload['row'] === 'number' ? payload['row'] : -1;
      const col = typeof payload['col'] === 'number' ? payload['col'] : -1;
      const targetRow = grid && row >= 0 && row < grid.length ? grid[row] : null;
      const rowCells = Array.isArray(targetRow)
        ? targetRow
        : targetRow && typeof targetRow === 'object' && Array.isArray((targetRow as { cells?: unknown }).cells)
          ? (targetRow as { cells: unknown[] }).cells
          : null;
      if (rowCells && col >= 0 && col < rowCells.length) {
        rowCells[col] = payload['value'];
        state['activeCell'] = { row, col };
      }
      break;
    }
    case 'pushFrame': {
      const frames = Array.isArray(state['frames']) ? (state['frames'] as unknown[]) : [];
      if (payload['frame'] !== undefined) {
        frames.push(payload['frame']);
        state['frames'] = frames;
      }
      break;
    }
    case 'popFrame': {
      const frames = Array.isArray(state['frames']) ? (state['frames'] as unknown[]) : [];
      frames.pop();
      state['frames'] = frames;
      break;
    }
    default:
      break;
  }
}

function readNumberArray(value: unknown): number[] {
  return Array.isArray(value)
    ? value.filter((item): item is number => typeof item === 'number')
    : [];
}

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
