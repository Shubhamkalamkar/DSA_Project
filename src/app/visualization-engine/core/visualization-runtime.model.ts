import {
  DiagramEdge,
  DiagramNode,
  VisualizationEvent,
  VisualizationRendererType,
} from '../../core/models';

export interface VisualizationSnapshot {
  stepIndex: number;
  totalSteps: number;
  activeEvent: VisualizationEvent | null;
  explanation: string;
  codeLine?: number;
  state: Record<string, unknown>;
  activeIndices: number[];
  sortedIndices: number[];
  pointers: Record<string, number>;
  activeNodeIds: string[];
  visitedNodeIds: string[];
  activeEdgeIds: string[];
  statusBadges: Record<string, string>;
}

export interface LinearItem {
  id: string;
  label: string;
  nextId?: string | null;
}

export interface GraphNodeItem {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdgeItem {
  id: string;
  from: string;
  to: string;
  weight?: string;
}

export interface ArchitectureState {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export const SUPPORTED_RENDERER_TYPES: readonly VisualizationRendererType[] = [
  'array',
  'linked-list',
  'stack',
  'queue',
  'tree',
  'graph',
  'sorting',
  'recursion',
  'dp-table',
  'architecture-diagram',
  'request-flow',
  'load-balancer',
  'cache',
  'database',
  'message-queue',
];

export function isSupportedRendererType(value: unknown): value is VisualizationRendererType {
  return typeof value === 'string' && (SUPPORTED_RENDERER_TYPES as readonly string[]).includes(value);
}
