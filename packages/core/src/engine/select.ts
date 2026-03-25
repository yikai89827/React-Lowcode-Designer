import { SelectEventPayload } from '../types';

type SelectionChangeHandler = (payload: SelectEventPayload) => void;

export class SelectEngine {
  private selectedIds: Set<string> = new Set();
  private isMultiSelect = false;

  private onChangeHandlers: SelectionChangeHandler[] = [];

  select(id: string, multi = false): void {
    const previousIds = Array.from(this.selectedIds);

    if (!multi) {
      this.selectedIds.clear();
    }

    this.selectedIds.add(id);
    this.isMultiSelect = multi;

    this.notifyChange(previousIds);
  }

  deselect(id: string): void {
    const previousIds = Array.from(this.selectedIds);

    this.selectedIds.delete(id);

    this.notifyChange(previousIds);
  }

  toggle(id: string, multi = false): void {
    const previousIds = Array.from(this.selectedIds);

    if (!multi) {
      this.selectedIds.clear();
      this.selectedIds.add(id);
    } else {
      if (this.selectedIds.has(id)) {
        this.selectedIds.delete(id);
      } else {
        this.selectedIds.add(id);
      }
    }

    this.notifyChange(previousIds);
  }

  selectAll(ids: string[]): void {
    const previousIds = Array.from(this.selectedIds);

    ids.forEach(id => this.selectedIds.add(id));

    this.notifyChange(previousIds);
  }

  clear(): void {
    const previousIds = Array.from(this.selectedIds);

    if (this.selectedIds.size > 0) {
      this.selectedIds.clear();
      this.notifyChange(previousIds);
    }
  }

  isSelected(id: string): boolean {
    return this.selectedIds.has(id);
  }

  getSelectedIds(): string[] {
    return Array.from(this.selectedIds);
  }

  getSelectedCount(): number {
    return this.selectedIds.size;
  }

  hasSelection(): boolean {
    return this.selectedIds.size > 0;
  }

  isMultiSelecting(): boolean {
    return this.isMultiSelect;
  }

  onChange(handler: SelectionChangeHandler): () => void {
    this.onChangeHandlers.push(handler);
    return () => {
      const index = this.onChangeHandlers.indexOf(handler);
      if (index !== -1) {
        this.onChangeHandlers.splice(index, 1);
      }
    };
  }

  private notifyChange(previousIds: string[]): void {
    const currentIds = Array.from(this.selectedIds);

    if (this.arraysEqual(previousIds, currentIds)) return;

    const payload: SelectEventPayload = {
      source: 'select-engine',
      selectedIds: currentIds,
      previousIds,
      timestamp: Date.now(),
    };

    this.onChangeHandlers.forEach(handler => handler(payload));
  }

  private arraysEqual(a: string[], b: string[]): boolean {
    if (a.length !== b.length) return false;
    const setA = new Set(a);
    const setB = new Set(b);
    if (setA.size !== setB.size) return false;
    for (const item of setA) {
      if (!setB.has(item)) return false;
    }
    return true;
  }
}
