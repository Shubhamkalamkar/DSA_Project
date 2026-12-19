import { ContentStatus, TimestampISO } from './content-status.model';

export type DsaRendererType =
  | 'array'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'tree'
  | 'graph'
  | 'sorting'
  | 'recursion'
  | 'dp-table';

export type SystemDesignRendererType =
  | 'architecture-diagram'
  | 'request-flow'
  | 'load-balancer'
  | 'cache'
  | 'database'
  | 'message-queue';

export type VisualizationRendererType = DsaRendererType | SystemDesignRendererType;

export interface VisualizationEvent {
  id: string;
  type: string;
  explanation: string;
  codeLine?: number;
  payload?: Record<string, unknown>;
  indices?: number[];
}

export interface VisualizationSchema<TState = Record<string, unknown>> {
  schemaVersion: number;
  rendererType: VisualizationRendererType;
  initialState: TState;
  events: VisualizationEvent[];
  codeSnippet?: string;
  codeLanguage?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  category: string;
  group?: string;
  description?: string;
  position: { x: number; y: number };
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  kind?: 'http' | 'response' | 'event' | 'query' | 'cache' | 'message';
  bidirectional?: boolean;
}

export interface DiagramSchema {
  schemaVersion: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Visualization {
  id: string;
  courseId: string;
  topicId: string;
  lessonId?: string;
  title: string;
  rendererType: VisualizationRendererType;
  schemaVersion: number;
  initialState: Record<string, unknown>;
  events: VisualizationEvent[];
  codeSnippet?: string;
  codeLanguage?: string;
  explanation?: string;
  status: ContentStatus;
  version: number;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
