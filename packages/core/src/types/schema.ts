export interface PageSchema {
  id: string;
  name: string;
  version: string;
  metadata: PageMetadata;
  components: ComponentNode[];
  variables: VariableSchema[];
  methods: MethodSchema[];
  lifecycle?: LifecycleSchema;
}

export interface PageMetadata {
  title: string;
  description?: string;
  author?: string;
  createdAt: number;
  updatedAt: number;
  canvas: CanvasConfig;
}

export interface CanvasConfig {
  width: number;
  height: number;
  backgroundColor?: string;
  layoutMode: 'absolute' | 'flex' | 'grid';
  device: 'pc' | 'pad' | 'phone';
}

export interface ComponentNode {
  id: string;
  type: string;
  name?: string;
  props: ComponentProps;
  style: ComponentStyle;
  events?: EventBinding[];
  conditions?: ConditionSchema[];
  children?: ComponentNode[];
  slots?: Record<string, ComponentNode[]>;
  dataBinding?: DataBindingSchema;
}

export interface ComponentProps {
  [key: string]: PropValue;
}

export type PropValue =
  | string
  | number
  | boolean
  | object
  | null
  | undefined
  | ExpressionValue
  | VariableBinding;

export interface ExpressionValue {
  type: 'expression';
  value: string;
}

export interface VariableBinding {
  type: 'variable';
  variableId: string;
  path?: string;
}

export interface ComponentStyle {
  position?: 'static' | 'relative' | 'absolute' | 'fixed';
  display?: string;
  width?: CSSValue;
  height?: CSSValue;
  margin?: SpacingValue;
  padding?: SpacingValue;
  border?: BorderValue;
  background?: BackgroundValue;
  typography?: TypographyValue;
  flex?: FlexValue;
  grid?: GridValue;
  custom?: Record<string, string>;
}

export type CSSValue =
  | string
  | number
  | { value: number; unit: 'px' | '%' | 'rem' | 'vw' | 'vh' | 'em' };

export interface SpacingValue {
  top?: CSSValue;
  right?: CSSValue;
  bottom?: CSSValue;
  left?: CSSValue;
}

export interface BorderValue {
  width?: CSSValue;
  style?: 'solid' | 'dashed' | 'dotted' | 'none';
  color?: string;
  radius?: CSSValue;
}

export interface BackgroundValue {
  color?: string;
  image?: string;
  size?: 'cover' | 'contain' | string;
  position?: string;
  repeat?: 'repeat' | 'no-repeat' | 'repeat-x' | 'repeat-y';
}

export interface TypographyValue {
  fontSize?: CSSValue;
  fontWeight?: 'normal' | 'bold' | 'lighter' | 'bolder' | number;
  fontFamily?: string;
  color?: string;
  lineHeight?: CSSValue;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textDecoration?: 'none' | 'underline' | 'line-through';
}

export interface FlexValue {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  alignContent?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'space-between' | 'space-around';
  gap?: CSSValue;
}

export interface GridValue {
  templateColumns?: string;
  templateRows?: string;
  gap?: CSSValue;
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  alignItems?: 'start' | 'end' | 'center' | 'stretch';
}

export interface EventBinding {
  id: string;
  eventName: string;
  actions: ActionSchema[];
  condition?: string;
}

export interface ActionSchema {
  id: string;
  type: ActionType;
  config: ActionConfig;
}

export type ActionType =
  | 'navigate'
  | 'openModal'
  | 'closeModal'
  | 'refresh'
  | 'submitForm'
  | 'fetchData'
  | 'setState'
  | 'custom'
  | 'script';

export interface ActionConfig {
  [key: string]: any;
}

export interface NavigateActionConfig extends ActionConfig {
  url: string;
  target?: '_self' | '_blank';
  params?: Record<string, string>;
}

export interface OpenModalActionConfig extends ActionConfig {
  modalId: string;
  data?: Record<string, any>;
}

export interface ConditionSchema {
  id: string;
  condition: string;
  action: 'show' | 'hide' | 'disable' | 'enable';
}

export interface DataBindingSchema {
  sourceId: string;
  dataPath?: string;
  transform?: string;
}

export interface VariableSchema {
  id: string;
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  defaultValue?: any;
  description?: string;
}

export interface MethodSchema {
  id: string;
  name: string;
  params: { name: string; type: string }[];
  body: string;
  description?: string;
}

export interface LifecycleSchema {
  onMount?: string;
  onUnmount?: string;
  onUpdate?: string;
}
