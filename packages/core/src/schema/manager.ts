import { ComponentNode, PageSchema } from '../types';

export class SchemaManager {
  private schema: PageSchema;

  constructor(schema?: PageSchema) {
    this.schema = schema || this.createDefaultSchema();
  }

  private createDefaultSchema(): PageSchema {
    return {
      id: this.generateId(),
      name: 'New Page',
      version: '1.0.0',
      metadata: {
        title: 'New Page',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        canvas: {
          width: 1920,
          height: 1080,
          layoutMode: 'absolute',
          device: 'pc',
        },
      },
      components: [],
      variables: [],
      methods: [],
    };
  }

  getSchema(): PageSchema {
    return this.schema;
  }

  setSchema(schema: PageSchema): void {
    this.schema = schema;
  }

  getComponents(): ComponentNode[] {
    return this.schema.components;
  }

  findComponent(id: string): ComponentNode | null {
    return this.findComponentRecursive(this.schema.components, id);
  }

  private findComponentRecursive(
    components: ComponentNode[],
    id: string
  ): ComponentNode | null {
    for (const component of components) {
      if (component.id === id) {
        return component;
      }
      if (component.children) {
        const found = this.findComponentRecursive(component.children, id);
        if (found) return found;
      }
      if (component.slots) {
        for (const slot of Object.values(component.slots)) {
          const found = this.findComponentRecursive(slot, id);
          if (found) return found;
        }
      }
    }
    return null;
  }

  addComponent(component: ComponentNode, parentId?: string): void {
    if (!parentId) {
      this.schema.components.push(component);
    } else {
      const parent = this.findComponent(parentId);
      if (parent) {
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(component);
      }
    }
    this.updateTimestamp();
  }

  removeComponent(id: string): ComponentNode | null {
    const result = this.removeComponentRecursive(this.schema.components, id);
    if (result) {
      this.updateTimestamp();
    }
    return result;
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
      if (component.slots) {
        for (const slot of Object.values(component.slots)) {
          const removed = this.removeComponentRecursive(slot, id);
          if (removed) return removed;
        }
      }
    }
    return null;
  }

  updateComponent(id: string, updates: Partial<ComponentNode>): void {
    const component = this.findComponent(id);
    if (component) {
      Object.assign(component, updates);
      this.updateTimestamp();
    }
  }

  moveComponent(
    id: string,
    targetParentId: string | null,
    index?: number
  ): void {
    const component = this.removeComponent(id);
    if (!component) return;

    if (!targetParentId) {
      if (typeof index === 'number') {
        this.schema.components.splice(index, 0, component);
      } else {
        this.schema.components.push(component);
      }
    } else {
      const parent = this.findComponent(targetParentId);
      if (parent) {
        if (!parent.children) {
          parent.children = [];
        }
        if (typeof index === 'number') {
          parent.children.splice(index, 0, component);
        } else {
          parent.children.push(component);
        }
      }
    }
    this.updateTimestamp();
  }

  duplicateComponent(id: string): ComponentNode | null {
    const component = this.findComponent(id);
    if (!component) return null;

    const duplicated = this.deepClone(component);
    duplicated.id = this.generateId();
    duplicated.name = `${component.name || component.type} Copy`;

    this.renumberIds(duplicated);

    return duplicated;
  }

  private deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  private renumberIds(component: ComponentNode): void {
    component.id = this.generateId();
    if (component.children) {
      component.children.forEach(child => this.renumberIds(child));
    }
    if (component.slots) {
      Object.values(component.slots).forEach(slot => {
        slot.forEach(child => this.renumberIds(child));
      });
    }
  }

  private generateId(): string {
    return `comp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private updateTimestamp(): void {
    this.schema.metadata.updatedAt = Date.now();
  }

  exportToJSON(): string {
    return JSON.stringify(this.schema, null, 2);
  }

  importFromJSON(json: string): void {
    try {
      const schema = JSON.parse(json) as PageSchema;
      this.schema = schema;
      this.updateTimestamp();
    } catch (error) {
      throw new Error('Invalid schema JSON');
    }
  }
}
