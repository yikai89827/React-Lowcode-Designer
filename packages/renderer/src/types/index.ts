export interface RenderContext {
  schema: any;
  variables: Record<string, any>;
  setVariable: (name: string, value: any) => void;
  getVariable: (name: string) => any;
}

export interface RenderProps {
  node: any;
  context: RenderContext;
}
