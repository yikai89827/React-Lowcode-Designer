import { ComponentMeta } from '@lowcode-designer/core';
import { ButtonComponent } from './Button';

export const ButtonMeta: ComponentMeta = {
  type: 'Button',
  name: '按钮',
  category: '基础组件',
  group: 'basic',
  icon: '🔘',
  props: [
    {
      name: 'text',
      title: '按钮文字',
      type: 'string',
      setter: 'input',
      defaultValue: '按钮',
    },
    {
      name: 'type',
      title: '按钮类型',
      type: 'string',
      setter: 'select',
      options: [
        { label: '默认', value: 'default' },
        { label: '主要', value: 'primary' },
        { label: '成功', value: 'success' },
        { label: '警告', value: 'warning' },
        { label: '危险', value: 'danger' },
      ],
      defaultValue: 'default',
    },
    {
      name: 'size',
      title: '按钮尺寸',
      type: 'string',
      setter: 'select',
      options: [
        { label: '小', value: 'small' },
        { label: '中', value: 'medium' },
        { label: '大', value: 'large' },
      ],
      defaultValue: 'medium',
    },
    {
      name: 'disabled',
      title: '禁用',
      type: 'boolean',
      setter: 'switch',
      defaultValue: false,
    },
  ],
  events: [
    {
      name: 'onClick',
      title: '点击事件',
      params: [{ name: 'event', type: 'MouseEvent' }],
    },
  ],
  defaultProps: {
    text: '按钮',
    type: 'default',
    size: 'medium',
    disabled: false,
  },
  defaultStyle: {
    width: 'auto',
    height: 'auto',
  },
  component: ButtonComponent,
};
