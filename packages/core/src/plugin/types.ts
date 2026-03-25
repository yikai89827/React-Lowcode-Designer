import { ComponentMeta } from '../types';

export interface Plugin {
  name: string;
  version: string;
  description?: string;
  install: (context: PluginContext) => void;
  uninstall?: (context: PluginContext) => void;
}

export interface PluginContext {
  registerComponent: (meta: ComponentMeta) => void;
  unregisterComponent: (type: string) => void;
  registerSetter: (type: string, setter: SetterComponent) => void;
  registerAction: (type: string, action: ActionHandler) => void;
  getSchema: () => any;
  setSchema: (schema: any) => void;
  on: (event: string, handler: Function) => () => void;
  emit: (event: string, payload?: any) => void;
}

export type SetterComponent = React.ComponentType<SetterProps>;

export interface SetterProps {
  value: any;
  onChange: (value: any) => void;
  disabled?: boolean;
  options?: any[];
}

export type ActionHandler = (config: any, context: ActionContext) => void;

export interface ActionContext {
  getVariable: (name: string) => any;
  setVariable: (name: string, value: any) => void;
  getComponentRef: (id: string) => any;
  navigate: (url: string) => void;
  openModal: (modalId: string, data?: any) => void;
  closeModal: (modalId?: string) => void;
  fetchData: (url: string, options?: RequestInit) => Promise<any>;
}

export interface PluginAPI {
  use: (plugin: Plugin) => void;
  unuse: (name: string) => void;
  has: (name: string) => boolean;
  get: (name: string) => Plugin | undefined;
  list: () => Plugin[];
}
