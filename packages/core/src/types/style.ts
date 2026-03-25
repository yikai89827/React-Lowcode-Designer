export interface StyleEditorConfig {
  groups: StyleGroup[];
}

export interface StyleGroup {
  name: string;
  title: string;
  properties: StyleProperty[];
}

export interface StyleProperty {
  name: string;
  title: string;
  type: 'dimension' | 'color' | 'select' | 'text' | 'number' | 'boolean';
  options?: { label: string; value: any }[];
  defaultValue?: any;
  min?: number;
  max?: number;
  step?: number;
  units?: string[];
}

export interface ThemeConfig {
  colors: Record<string, string>;
  fonts: Record<string, string>;
  spacing: Record<string, string>;
  breakpoints: Record<string, number>;
}
