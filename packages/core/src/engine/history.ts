import { HistoryEventPayload } from '../types';

export interface HistoryCommand {
  id: string;
  type: string;
  execute: () => void;
  undo: () => void;
  description?: string;
  timestamp: number;
  group?: string;
}

type HistoryChangeHandler = (payload: HistoryEventPayload) => void;

export class HistoryEngine {
  private commands: HistoryCommand[] = [];
  private currentIndex = -1;
  private maxSize = 100;

  private onChangeHandlers: HistoryChangeHandler[] = [];

  constructor(maxSize?: number) {
    if (maxSize) {
      this.maxSize = maxSize;
    }
  }

  push(command: HistoryCommand): void {
    if (this.currentIndex < this.commands.length - 1) {
      this.commands = this.commands.slice(0, this.currentIndex + 1);
    }

    this.commands.push(command);

    if (this.commands.length > this.maxSize) {
      this.commands.shift();
    } else {
      this.currentIndex++;
    }

    this.notifyChange('push');
  }

  undo(): boolean {
    if (!this.canUndo()) return false;

    const command = this.commands[this.currentIndex];
    command.undo();
    this.currentIndex--;

    this.notifyChange('undo');
    return true;
  }

  redo(): boolean {
    if (!this.canRedo()) return false;

    this.currentIndex++;
    const command = this.commands[this.currentIndex];
    command.execute();

    this.notifyChange('redo');
    return true;
  }

  canUndo(): boolean {
    return this.currentIndex >= 0;
  }

  canRedo(): boolean {
    return this.currentIndex < this.commands.length - 1;
  }

  clear(): void {
    this.commands = [];
    this.currentIndex = -1;
    this.notifyChange('push');
  }

  getHistory(): HistoryCommand[] {
    return [...this.commands];
  }

  getCurrentIndex(): number {
    return this.currentIndex;
  }

  getCommandCount(): number {
    return this.commands.length;
  }

  getCurrentCommand(): HistoryCommand | null {
    if (this.currentIndex >= 0 && this.currentIndex < this.commands.length) {
      return this.commands[this.currentIndex];
    }
    return null;
  }

  onChange(handler: HistoryChangeHandler): () => void {
    this.onChangeHandlers.push(handler);
    return () => {
      const index = this.onChangeHandlers.indexOf(handler);
      if (index !== -1) {
        this.onChangeHandlers.splice(index, 1);
      }
    };
  }

  private notifyChange(action: 'undo' | 'redo' | 'push'): void {
    const payload: HistoryEventPayload = {
      source: 'history-engine',
      action,
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      timestamp: Date.now(),
    };

    this.onChangeHandlers.forEach(handler => handler(payload));
  }
}

export function createCommand(
  type: string,
  execute: () => void,
  undo: () => void,
  description?: string,
  group?: string
): HistoryCommand {
  return {
    id: `cmd_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    execute,
    undo,
    description,
    timestamp: Date.now(),
    group,
  };
}
