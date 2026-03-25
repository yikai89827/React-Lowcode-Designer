import { DragEventPayload, DragItem, DropTarget } from '../types';

type DragStartHandler = (payload: DragEventPayload) => void;
type DragMoveHandler = (payload: DragEventPayload) => void;
type DragEndHandler = (payload: DragEventPayload) => void;
type DropHandler = (payload: DragEventPayload) => void;

export class DragEngine {
  private isDragging = false;
  private dragItem: DragItem | null = null;
  private dropTarget: DropTarget | null = null;
  private position = { x: 0, y: 0 };

  private onDragStartHandlers: DragStartHandler[] = [];
  private onDragMoveHandlers: DragMoveHandler[] = [];
  private onDragEndHandlers: DragEndHandler[] = [];
  private onDropHandlers: DropHandler[] = [];

  startDrag(item: DragItem, position: { x: number; y: number }): void {
    this.isDragging = true;
    this.dragItem = item;
    this.position = position;

    const payload = this.createPayload();
    this.onDragStartHandlers.forEach(handler => handler(payload));
  }

  move(position: { x: number; y: number }): void {
    if (!this.isDragging) return;

    this.position = position;
    const payload = this.createPayload();
    this.onDragMoveHandlers.forEach(handler => handler(payload));
  }

  setDropTarget(target: DropTarget | null): void {
    this.dropTarget = target;
  }

  endDrag(): void {
    if (!this.isDragging) return;

    const payload = this.createPayload();
    this.onDragEndHandlers.forEach(handler => handler(payload));

    if (this.dropTarget && this.canDrop()) {
      this.onDropHandlers.forEach(handler => handler(payload));
    }

    this.reset();
  }

  onDragStart(handler: DragStartHandler): () => void {
    this.onDragStartHandlers.push(handler);
    return () => {
      const index = this.onDragStartHandlers.indexOf(handler);
      if (index !== -1) {
        this.onDragStartHandlers.splice(index, 1);
      }
    };
  }

  onDragMove(handler: DragMoveHandler): () => void {
    this.onDragMoveHandlers.push(handler);
    return () => {
      const index = this.onDragMoveHandlers.indexOf(handler);
      if (index !== -1) {
        this.onDragMoveHandlers.splice(index, 1);
      }
    };
  }

  onDragEnd(handler: DragEndHandler): () => void {
    this.onDragEndHandlers.push(handler);
    return () => {
      const index = this.onDragEndHandlers.indexOf(handler);
      if (index !== -1) {
        this.onDragEndHandlers.splice(index, 1);
      }
    };
  }

  onDrop(handler: DropHandler): () => void {
    this.onDropHandlers.push(handler);
    return () => {
      const index = this.onDropHandlers.indexOf(handler);
      if (index !== -1) {
        this.onDropHandlers.splice(index, 1);
      }
    };
  }

  getDragItem(): DragItem | null {
    return this.dragItem;
  }

  getDropTarget(): DropTarget | null {
    return this.dropTarget;
  }

  getPosition(): { x: number; y: number } {
    return { ...this.position };
  }

  isActive(): boolean {
    return this.isDragging;
  }

  private canDrop(): boolean {
    if (!this.dragItem || !this.dropTarget) return false;
    return this.dropTarget.accept.includes(this.dragItem.type);
  }

  private createPayload(): DragEventPayload {
    return {
      source: this.dragItem?.id || '',
      target: this.dropTarget?.id,
      data: {
        dragItem: this.dragItem!,
        dropTarget: this.dropTarget || undefined,
        position: this.position,
      },
      timestamp: Date.now(),
    };
  }

  private reset(): void {
    this.isDragging = false;
    this.dragItem = null;
    this.dropTarget = null;
    this.position = { x: 0, y: 0 };
  }
}
