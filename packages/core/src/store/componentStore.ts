import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { ComponentMeta, ComponentRegistry } from '../types';

interface ComponentState {
  registry: ComponentRegistry;
  categories: string[];
}

interface ComponentActions {
  registerComponent: (meta: ComponentMeta) => void;
  unregisterComponent: (type: string) => void;
  getComponentMeta: (type: string) => ComponentMeta | undefined;
  getComponentsByCategory: (category: string) => ComponentMeta[];
  hasComponent: (type: string) => boolean;
}

const defaultComponents: ComponentRegistry = {};

export const useComponentStore = create<ComponentState & ComponentActions>()(
  immer((set, get) => ({
    registry: defaultComponents,
    categories: [],

    registerComponent: meta => {
      set(state => {
        state.registry[meta.type] = meta;
        if (!state.categories.includes(meta.category)) {
          state.categories.push(meta.category);
        }
      });
    },

    unregisterComponent: type => {
      set(state => {
        const meta = state.registry[type];
        if (meta) {
          delete state.registry[type];

          const hasOtherInCategory = Object.values(state.registry).some(
            c => c.category === meta.category
          );
          if (!hasOtherInCategory) {
            state.categories = state.categories.filter(
              c => c !== meta.category
            );
          }
        }
      });
    },

    getComponentMeta: type => {
      return get().registry[type];
    },

    getComponentsByCategory: category => {
      return Object.values(get().registry).filter(
        meta => meta.category === category
      );
    },

    hasComponent: type => {
      return !!get().registry[type];
    },
  }))
);

export const selectRegistry = (state: ComponentState & ComponentActions) =>
  state.registry;
export const selectCategories = (state: ComponentState & ComponentActions) =>
  state.categories;
