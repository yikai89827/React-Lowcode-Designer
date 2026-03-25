import { EventHandler, EventPayload } from '../types';

export class EventEngine {
  private handlers: Map<string, Set<EventHandler>> = new Map();

  on(event: string, handler: EventHandler): () => void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }

    this.handlers.get(event)!.add(handler);

    return () => {
      this.off(event, handler);
    };
  }

  off(event: string, handler: EventHandler): void {
    const eventHandlers = this.handlers.get(event);
    if (eventHandlers) {
      eventHandlers.delete(handler);
      if (eventHandlers.size === 0) {
        this.handlers.delete(event);
      }
    }
  }

  emit(event: string, payload?: any): void {
    const eventHandlers = this.handlers.get(event);
    if (eventHandlers) {
      const eventPayload: EventPayload = {
        source: 'event-engine',
        data: payload,
        timestamp: Date.now(),
      };

      eventHandlers.forEach(handler => {
        try {
          handler(eventPayload);
        } catch (error) {
          console.error(`Error in event handler for "${event}":`, error);
        }
      });
    }
  }

  once(event: string, handler: EventHandler): () => void {
    const onceHandler: EventHandler = payload => {
      this.off(event, onceHandler);
      handler(payload);
    };

    return this.on(event, onceHandler);
  }

  hasListeners(event: string): boolean {
    const eventHandlers = this.handlers.get(event);
    return !!eventHandlers && eventHandlers.size > 0;
  }

  getListenerCount(event: string): number {
    const eventHandlers = this.handlers.get(event);
    return eventHandlers ? eventHandlers.size : 0;
  }

  removeAllListeners(event?: string): void {
    if (event) {
      this.handlers.delete(event);
    } else {
      this.handlers.clear();
    }
  }

  getAllEvents(): string[] {
    return Array.from(this.handlers.keys());
  }
}
