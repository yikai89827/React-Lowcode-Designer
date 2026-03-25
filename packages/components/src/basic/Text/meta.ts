import { ComponentMeta } from '@lowcode-designer/core';
import { TextComponent } from './Text';

export const TextMeta: ComponentMeta = {
  type: 'Text',
  name: '文本',
  category: '基础组件',
  group: 'basic',
  icon: '📝',
  props: [
    {
      name: 'content',
      title: '文本内容',
      type: 'string',
      setter: 'textarea',
      defaultValue: '这是一段文本',
    },
    {
      name: 'fontSize',
      title: '字体大小',
      type: 'number',
      setter: 'number',
      defaultValue: 14,
    },
    {
      name: 'color',
      title: '字体颜色',
      type: 'string',
      setter: 'color',
      defaultValue: '#262626',
    },
    {
      name: 'align',
      title: '对齐方式',
      type: 'string',
      setter: 'select',
      options: [
        { label: '左对齐', value: 'left' },
        { label: '居中', value: 'center' },
        { label: '右对齐', value: 'right' },
      ],
      defaultValue: 'left',
    },
  ],
  events: [],
  defaultProps: {
    content: '这是一段文本',
    fontSize: 14,
    color: '#262626',
    align: 'left',
  },
  defaultStyle: {
    width: 'auto',
    height: 'auto',
  },
  component: TextComponent,
};
