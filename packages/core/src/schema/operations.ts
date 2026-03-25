import { ComponentNode, PageSchema } from '../types';

export interface SchemaOperation {
  type: 'add' | 'remove' | 'update' | 'move';
  targetId: string;
  data: any;
  previousData?: any;
}

export class SchemaOperations {
  private schema: PageSchema;

  constructor(schema: PageSchema) {
    this.schema = schema;
  }

  execute(operation: SchemaOperation): void {
    switch (operation.type) {
      case 'add':
        this.executeAdd(operation);
        break;
      case 'remove':
        this.executeRemove(operation);
        break;
      case 'update':
        this.executeUpdate(operation);
        break;
      case 'move':
        this.executeMove(operation);
        break;
    }
  }

  undo(operation: SchemaOperation): void {
    switch (operation.type) {
      case 'add':
        this.undoAdd(operation);
        break;
      case 'remove':
        this.undoRemove(operation);
        break;
      case 'update':
        this.undoUpdate(operation);
        break;
      case 'move':
        this.undoMove(operation);
        break;
    }
  }

  private executeAdd(operation: SchemaOperation): void {
    const { targetId, data } = operation;
    const component = data as ComponentNode;

    if (targetId === 'root') {
      this.schema.components.push(component);
    } else {
      const parent = this.findComponent(targetId);
      if (parent) {
        if (!parent.children) parent.children = [];
        parent.children.push(component);
      }
    }
  }

  private undoAdd(operation: SchemaOperation): void {
    const { data } = operation;
    const component = data as ComponentNode;
    this.removeComponentRecursive(this.schema.components, component.id);
  }

  private executeRemove(operation: SchemaOperation): void {
    const { targetId } = operation;
    const removed = this.removeComponentRecursive(
      this.schema.components,
      targetId
    );
    if (removed) {
      operation.previousData = removed;
    }
  }

  private undoRemove(operation: SchemaOperation): void {
    const { targetId, previousData } = operation;
    if (previousData) {
      const parentId = this.findParentId(targetId);
      if (parentId) {
        const parent = this.findComponent(parentId);
        if (parent && parent.children) {
          parent.children.push(previousData);
        }
      } else {
        this.schema.components.push(previousData);
      }
    }
  }

  private executeUpdate(operation: SchemaOperation): void {
    const { targetId, data } = operation;
    const component = this.findComponent(targetId);
    if (component) {
      operation.previousData = { ...component };
      Object.assign(component, data);
    }
  }

  private undoUpdate(operation: SchemaOperation): void {
    const { targetId, previousData } = operation;
    if (previousData) {
      const component = this.findComponent(targetId);
      if (component) {
        Object.assign(component, previousData);
      }
    }
  }

  private executeMove(operation: SchemaOperation): void {
    const { targetId, data } = operation;
    const { parentId, index } = data;

    const component = this.removeComponentRecursive(
      this.schema.components,
      targetId
    );
    if (component) {
      operation.previousData = {
        parentId: this.findParentId(targetId),
        index: this.findComponentIndex(targetId),
      };

      if (!parentId) {
        if (typeof index === 'number') {
          this.schema.components.splice(index, 0, component);
        } else {
          this.schema.components.push(component);
        }
      } else {
        const parent = this.findComponent(parentId);
        if (parent) {
          if (!parent.children) parent.children = [];
          if (typeof index === 'number') {
            parent.children.splice(index, 0, component);
          } else {
            parent.children.push(component);
          }
        }
      }
    }
  }

  private undoMove(operation: SchemaOperation): void {
    const { targetId, previousData } = operation;
    if (previousData) {
      const { parentId, index } = previousData;
      const component = this.removeComponentRecursive(
        this.schema.components,
        targetId
      );
      if (component) {
        if (!parentId) {
          this.schema.components.splice(index, 0, component);
        } else {
          const parent = this.findComponent(parentId);
          if (parent && parent.children) {
            parent.children.splice(index, 0, component);
          }
        }
      }
    }
  }

  private findComponent(id: string): ComponentNode | null {
    return this.findComponentRecursive(this.schema.components, id);
  }

  private findComponentRecursive(
    components: ComponentNode[],
    id: string
  ): ComponentNode | null {
    for (const component of components) {
      if (component.id === id) return component;
      if (component.children) {
        const found = this.findComponentRecursive(component.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  private removeComponentRecursive(
    components: ComponentNode[],
    id: string
  ): ComponentNode | null {
    const index = components.findIndex(c => c.id === id);
    if (index !== -1) {
      return components.splice(index, 1)[0];
    }
    for (const component of components) {
      if (component.children) {
        const removed = this.removeComponentRecursive(component.children, id);
        if (removed) return removed;
      }
    }
    return null;
  }

  private findParentId(id: string): string | null {
    return this.findParentIdRecursive(this.schema.components, id);
  }

  private findParentIdRecursive(
    components: ComponentNode[],
    id: string
  ): string | null {
    for (const component of components) {
      if (component.children) {
        if (component.children.some(c => c.id === id)) {
          return component.id;
        }
        const parentId = this.findParentIdRecursive(component.children, id);
        if (parentId) return parentId;
      }
    }
    return null;
  }

  private findComponentIndex(id: string): number {
    return this.schema.components.findIndex(c => c.id === id);
  }
}
