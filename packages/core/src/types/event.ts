export interface EventManager {
  on(event: string, handler: EventHandler): () => void;
  off(event: string, handler: EventHandler): void;
  emit(event: string, payload?: any): void;
  once(event: string, handler: EventHandler): () => void;
}

export type EventHandler = (payload?: any) => void;

export interface EventPayload {
  source: string;
  target?: string;
  data?: any;
  timestamp: number;
}

export interface DragEventPayload extends EventPayload {
  dragItem: DragItem;
  dropTarget?: DropTarget;
  position: { x: number; y: number };
}

export interface DragItem {
  id: string;
  type: string;
  data: any;
}

export interface DropTarget {
  id: string;
  type: string;
  accept: string[];
}

export interface SelectEventPayload extends EventPayload {
  selectedIds: string[];
  previousIds: string[];
}

export interface HistoryEventPayload extends EventPayload {
  action: 'undo' | 'redo' | 'push';
  canUndo: boolean;
  canRedo: boolean;
}
