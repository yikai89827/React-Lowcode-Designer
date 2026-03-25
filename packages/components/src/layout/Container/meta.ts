import { ComponentMeta } from '@lowcode-designer/core';
import { ContainerComponent } from './Container';

export const ContainerMeta: ComponentMeta = {
  type: 'Container',
  name: '容器',
  category: '布局组件',
  group: 'layout',
  icon: '📦',
  props: [
    {
      name: 'padding',
      title: '内边距',
      type: 'number',
      setter: 'number',
      defaultValue: 16,
    },
    {
      name: 'backgroundColor',
      title: '背景颜色',
      type: 'string',
      setter: 'color',
      defaultValue: '#ffffff',
    },
    {
      name: 'borderRadius',
      title: '圆角',
      type: 'number',
      setter: 'number',
      defaultValue: 4,
    },
  ],
  events: [],
  defaultProps: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 4,
  },
  defaultStyle: {
    width: '100%',
    height: 'auto',
    minHeight: '100px',
  },
  constraints: {
    allowChildren: true,
  },
  component: ContainerComponent,
};
