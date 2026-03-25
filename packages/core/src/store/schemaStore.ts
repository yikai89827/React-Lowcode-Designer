import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { PageSchema, ComponentNode } from '../types';
import { SchemaManager } from '../schema';
import { generateId } from '../schema/utils';

interface SchemaState {
  schema: PageSchema;
  selectedIds: string[];
  isDragging: boolean;
  dragItem: { type: string; data: any } | null;
}

interface SchemaActions {
  setSchema: (schema: PageSchema) => void;
  addComponent: (component: ComponentNode, parentId?: string) => void;
  removeComponent: (id: string) => void;
  updateComponent: (id: string, updates: Partial<ComponentNode>) => void;
  moveComponent: (
    id: string,
    targetParentId: string | null,
    index?: number
  ) => void;
  duplicateComponent: (id: string) => void;
  selectComponent: (id: string, multi?: boolean) => void;
  deselectComponent: (id: string) => void;
  clearSelection: () => void;
  setDragItem: (item: { type: string; data: any } | null) => void;
  setIsDragging: (isDragging: boolean) => void;
}

const createDefaultSchema = (): PageSchema => ({
  id: generateId('page'),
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
});

const findComponentRecursive = (
  components: ComponentNode[],
  id: string
): ComponentNode | null => {
  for (const component of components) {
    if (component.id === id) return component;
    if (component.children) {
      const found = findComponentRecursive(component.children, id);
      if (found) return found;
    }
  }
  return null;
};

const removeComponentRecursive = (
  components: ComponentNode[],
  id: string
): ComponentNode | null => {
  const index = components.findIndex(c => c.id === id);
  if (index !== -1) {
    return components.splice(index, 1)[0];
  }
  for (const component of components) {
    if (component.children) {
      const removed = removeComponentRecursive(component.children, id);
      if (removed) return removed;
    }
  }
  return null;
};

export const useSchemaStore = create<SchemaState & SchemaActions>()(
  immer((set, get) => ({
    schema: createDefaultSchema(),
    selectedIds: [],
    isDragging: false,
    dragItem: null,

    setSchema: schema => {
      set(state => {
        state.schema = schema;
      });
    },

    addComponent: (component, parentId) => {
      set(state => {
        if (!parentId) {
          state.schema.components.push(component);
        } else {
          const parent = findComponentRecursive(
            state.schema.components,
            parentId
          );
          if (parent) {
            if (!parent.children) parent.children = [];
            parent.children.push(component);
          }
        }
        state.schema.metadata.updatedAt = Date.now();
      });
    },

    removeComponent: id => {
      set(state => {
        removeComponentRecursive(state.schema.components, id);
        state.selectedIds = state.selectedIds.filter(sid => sid !== id);
        state.schema.metadata.updatedAt = Date.now();
      });
    },

    updateComponent: (id, updates) => {
      set(state => {
        const component = findComponentRecursive(state.schema.components, id);
        if (component) {
          Object.assign(component, updates);
          state.schema.metadata.updatedAt = Date.now();
        }
      });
    },

    moveComponent: (id, targetParentId, index) => {
      set(state => {
        const component = removeComponentRecursive(
          state.schema.components,
          id
        );
        if (!component) return;

        if (!targetParentId) {
          if (typeof index === 'number') {
            state.schema.components.splice(index, 0, component);
          } else {
            state.schema.components.push(component);
          }
        } else {
          const parent = findComponentRecursive(
            state.schema.components,
            targetParentId
          );
          if (parent) {
            if (!parent.children) parent.children = [];
            if (typeof index === 'number') {
              parent.children.splice(index, 0, component);
            } else {
              parent.children.push(component);
            }
          }
        }
        state.schema.metadata.updatedAt = Date.now();
      });
    },

    duplicateComponent: id => {
      set(state => {
        const component = findComponentRecursive(state.schema.components, id);
        if (!component) return;

        const duplicated = JSON.parse(JSON.stringify(component));
        duplicated.id = generateId();
        duplicated.name = `${component.name || component.type} Copy`;

        const renumberIds = (comp: ComponentNode) => {
          comp.id = generateId();
          if (comp.children) {
            comp.children.forEach(renumberIds);
          }
        };
        renumberIds(duplicated);

        const parentId = findParentId(state.schema.components, id);
        if (!parentId) {
          const index = state.schema.components.findIndex(c => c.id === id);
          state.schema.components.splice(index + 1, 0, duplicated);
        } else {
          const parent = findComponentRecursive(
            state.schema.components,
            parentId
          );
          if (parent && parent.children) {
            const index = parent.children.findIndex(c => c.id === id);
            parent.children.splice(index + 1, 0, duplicated);
          }
        }
        state.schema.metadata.updatedAt = Date.now();
      });
    },

    selectComponent: (id, multi = false) => {
      set(state => {
        if (!multi) {
          state.selectedIds = [id];
        } else {
          if (!state.selectedIds.includes(id)) {
            state.selectedIds.push(id);
          }
        }
      });
    },

    deselectComponent: id => {
      set(state => {
        state.selectedIds = state.selectedIds.filter(sid => sid !== id);
      });
    },

    clearSelection: () => {
      set(state => {
        state.selectedIds = [];
      });
    },

    setDragItem: item => {
      set(state => {
        state.dragItem = item;
      });
    },

    setIsDragging: isDragging => {
      set(state => {
        state.isDragging = isDragging;
      });
    },
  }))
);

const findParentId = (
  components: ComponentNode[],
  id: string
): string | null => {
  for (const component of components) {
    if (component.children) {
      if (component.children.some(c => c.id === id)) {
        return component.id;
      }
      const parentId = findParentId(component.children, id);
      if (parentId) return parentId;
    }
  }
  return null;
};

export const selectSchema = (state: SchemaState & SchemaActions) =>
  state.schema;
export const selectSelectedIds = (state: SchemaState & SchemaActions) =>
  state.selectedIds;
export const selectIsDragging = (state: SchemaState & SchemaActions) =>
  state.isDragging;
export const selectDragItem = (state: SchemaState & SchemaActions) =>
  state.dragItem;
