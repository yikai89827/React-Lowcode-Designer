import { ComponentNode, PageSchema } from '../types';

export function traverseSchema(
  schema: PageSchema,
  callback: (component: ComponentNode, depth: number) => void
): void {
  const traverse = (components: ComponentNode[], depth: number) => {
    components.forEach(component => {
      callback(component, depth);
      if (component.children) {
        traverse(component.children, depth + 1);
      }
      if (component.slots) {
        Object.values(component.slots).forEach(slot => {
          traverse(slot, depth + 1);
        });
      }
    });
  };

  traverse(schema.components, 0);
}

export function findComponentById(
  schema: PageSchema,
  id: string
): ComponentNode | null {
  const find = (components: ComponentNode[]): ComponentNode | null => {
    for (const component of components) {
      if (component.id === id) return component;
      if (component.children) {
        const found = find(component.children);
        if (found) return found;
      }
      if (component.slots) {
        for (const slot of Object.values(component.slots)) {
          const found = find(slot);
          if (found) return found;
        }
      }
    }
    return null;
  };

  return find(schema.components);
}

export function getComponentPath(
  schema: PageSchema,
  id: string
): string[] {
  const path: string[] = [];

  const find = (components: ComponentNode[]): boolean => {
    for (const component of components) {
      path.push(component.id);
      if (component.id === id) return true;

      if (component.children && find(component.children)) return true;
      if (component.slots) {
        for (const slot of Object.values(component.slots)) {
          if (find(slot)) return true;
        }
      }

      path.pop();
    }
    return false;
  };

  find(schema.components);
  return path;
}

export function getAllComponentIds(schema: PageSchema): string[] {
  const ids: string[] = [];
  traverseSchema(schema, component => {
    ids.push(component.id);
  });
  return ids;
}

export function validateSchema(schema: unknown): schema is PageSchema {
  if (!schema || typeof schema !== 'object') return false;

  const s = schema as PageSchema;

  if (!s.id || typeof s.id !== 'string') return false;
  if (!s.name || typeof s.name !== 'string') return false;
  if (!Array.isArray(s.components)) return false;
  if (!Array.isArray(s.variables)) return false;

  return true;
}

export function cloneSchema(schema: PageSchema): PageSchema {
  return JSON.parse(JSON.stringify(schema));
}

export function generateId(prefix = 'comp'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function flattenComponents(
  components: ComponentNode[]
): ComponentNode[] {
  const result: ComponentNode[] = [];

  const flatten = (list: ComponentNode[]) => {
    list.forEach(component => {
      result.push(component);
      if (component.children) {
        flatten(component.children);
      }
      if (component.slots) {
        Object.values(component.slots).forEach(slot => {
          flatten(slot);
        });
      }
    });
  };

  flatten(components);
  return result;
}

export function getComponentDepth(
  components: ComponentNode[],
  id: string
): number {
  const findDepth = (list: ComponentNode[], targetId: string, depth: number): number => {
    for (const component of list) {
      if (component.id === targetId) return depth;
      if (component.children) {
        const found = findDepth(component.children, targetId, depth + 1);
        if (found !== -1) return found;
      }
      if (component.slots) {
        for (const slot of Object.values(component.slots)) {
          const found = findDepth(slot, targetId, depth + 1);
          if (found !== -1) return found;
        }
      }
    }
    return -1;
  };

  return findDepth(components, id, 0);
}
