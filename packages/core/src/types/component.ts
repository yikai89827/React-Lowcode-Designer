import { ComponentNode } from './schema';

export interface ComponentMeta {
  type: string;
  name: string;
  category: string;
  icon?: string;
  group: string;
  props: PropDefinition[];
  events: EventDefinition[];
  slots?: SlotDefinition[];
  defaultProps: Record<string, any>;
  defaultStyle: Record<string, any>;
  constraints?: ComponentConstraints;
}

export interface PropDefinition {
  name: string;
  title: string;
  type: PropType;
  defaultValue?: any;
  options?: { label: string; value: any }[];
  setter: SetterType;
  visible?: boolean | string;
  disabled?: boolean | string;
  description?: string;
}

export type PropType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'object'
  | 'array'
  | 'function'
  | 'node';

export type SetterType =
  | 'input'
  | 'textarea'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'color'
  | 'slider'
  | 'expression'
  | 'json'
  | 'function'
  | 'image'
  | 'icon'
  | 'date'
  | 'time'
  | 'datetime'
  | 'array'
  | 'object';

export interface EventDefinition {
  name: string;
  title: string;
  description?: string;
  params?: { name: string; type: string; description?: string }[];
}

export interface SlotDefinition {
  name: string;
  title: string;
  description?: string;
  allowComponents?: string[];
  maxCount?: number;
}

export interface ComponentConstraints {
  allowChildren?: boolean;
  allowIn?: string[];
  allowOut?: string[];
  maxChildren?: number;
  minChildren?: number;
  requiredParent?: string;
  forbiddenParent?: string[];
}

export interface ComponentRegistry {
  [type: string]: ComponentMeta;
}

export interface ComponentInstance {
  id: string;
  meta: ComponentMeta;
  node: ComponentNode;
}
