<div align="center">

# React Lowcode Designer

**拖拽即创造，赋能每一个开发者**

[![npm version](https://img.shields.io/npm/v/@lowcode-designer/core.svg)](https://www.npmjs.com/package/@lowcode-designer/core)
[![license](https://img.shields.io/github/license/lowcode-designer/react-lowcode-designer)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/lowcode-designer/react-lowcode-designer)](https://github.com/lowcode-designer/react-lowcode-designer/stargazers)
[![Build Status](https://img.shields.io/github/actions/workflow/status/lowcode-designer/react-lowcode-designer/ci.yml?branch=main)](https://github.com/lowcode-designer/react-lowcode-designer/actions)

[在线演示](https://lowcode-designer.dev) · [文档](https://lowcode-designer.dev/docs) · [更新日志](CHANGELOG.md) · [贡献指南](CONTRIBUTING.md)

</div>

---

## ✨ 特性

- 🚀 **零依赖设计** - 核心引擎不依赖任何 UI 框架，可嵌入任何 React 项目
- 🎨 **可视化拖拽** - 所见即所得的页面搭建体验，支持组件拖拽、嵌套、布局
- 📦 **丰富的组件库** - 内置 30+ 常用组件，支持自定义组件扩展
- 🔧 **Schema 驱动** - JSON Schema 描述页面结构，支持导入导出、版本管理
- 🎯 **高扩展性** - 插件化架构，支持自定义组件、属性编辑器、事件动作
- 📱 **响应式设计** - 支持 PC/Pad/Phone 多端预览与适配
- 🔗 **数据绑定** - 支持静态数据、API 接口、变量绑定、表达式计算
- ⚡ **高性能** - 虚拟滚动、懒加载、细粒度状态订阅

## 📸 预览

![设计器预览](./docs/assets/preview.png)

## 📦 安装

```bash
# 使用 npm
npm install @lowcode-designer/core @lowcode-designer/designer @lowcode-designer/renderer

# 使用 yarn
yarn add @lowcode-designer/core @lowcode-designer/designer @lowcode-designer/renderer

# 使用 pnpm
pnpm add @lowcode-designer/core @lowcode-designer/designer @lowcode-designer/renderer
```

## 🚀 快速开始

### 设计器使用

```tsx
import { Designer } from '@lowcode-designer/designer';
import '@lowcode-designer/designer/dist/style.css';

function App() {
  const handleSave = (schema) => {
    console.log('保存 Schema:', schema);
  };

  return (
    <div style={{ height: '100vh' }}>
      <Designer onSave={handleSave} />
    </div>
  );
}
```

### 渲染器使用

```tsx
import { Renderer } from '@lowcode-designer/renderer';

const schema = {
  id: 'page-1',
  components: [
    {
      id: 'button-1',
      type: 'Button',
      props: { text: '点击我', type: 'primary' },
      style: { width: 120, height: 40 }
    }
  ]
};

function PreviewPage() {
  return <Renderer schema={schema} />;
}
```

### 自定义组件注册

```tsx
import { registerComponent } from '@lowcode-designer/core';

registerComponent({
  type: 'CustomButton',
  name: '自定义按钮',
  category: 'basic',
  icon: 'button-icon',
  props: [
    { name: 'text', title: '按钮文字', type: 'string', setter: 'input' },
    { name: 'type', title: '按钮类型', type: 'string', setter: 'select', options: [
      { label: '主要', value: 'primary' },
      { label: '默认', value: 'default' }
    ]}
  ],
  defaultProps: { text: '按钮', type: 'default' },
  component: CustomButtonComponent
});
```

## 🏗️ 架构

```
┌────────────────────────────────────────────────────────────────┐
│                        应用层 (Application)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  设计器入口   │  │  预览器入口   │  │  渲染器入口   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
├────────────────────────────────────────────────────────────────┤
│                        展示层 (Presentation)                    │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│  │  画布编辑器 │ │  组件面板   │ │  属性面板   │ │  大纲树    │  │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
├────────────────────────────────────────────────────────────────┤
│                        业务层 (Business)                        │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│  │  拖拽管理器 │ │  选择管理器 │ │  历史管理器 │ │  事件管理器 │  │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
├────────────────────────────────────────────────────────────────┤
│                        核心层 (Core)                            │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│  │  Schema引擎 │ │  组件注册表 │ │  插件系统   │ │  表达式引擎 │  │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
├────────────────────────────────────────────────────────────────┤
│                        基础层 (Infrastructure)                  │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐  │
│  │  状态管理   │ │  工具函数   │ │  类型定义   │ │  常量配置   │  │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

## 📚 包说明

| 包名 | 描述 |
|------|------|
| `@lowcode-designer/core` | 核心引擎，包含 Schema 管理、状态管理、插件系统 |
| `@lowcode-designer/designer` | 设计器组件，包含画布、面板、工具栏 |
| `@lowcode-designer/renderer` | 渲染器，将 Schema 渲染为真实页面 |
| `@lowcode-designer/components` | 内置组件库 |

## 🔗 链接

- [快速开始](https://lowcode-designer.dev/docs/getting-started)
- [组件文档](https://lowcode-designer.dev/docs/components)
- [API 参考](https://lowcode-designer.dev/docs/api)
- [示例项目](https://github.com/lowcode-designer/examples)

## 🤝 贡献

我们欢迎所有形式的贡献，包括但不限于：

- 提交 Issue 报告 Bug 或提出新功能建议
- 提交 Pull Request 修复 Bug 或添加新功能
- 完善文档
- 分享使用经验

请阅读 [贡献指南](CONTRIBUTING.md) 了解更多。

## 📄 许可证

[MIT License](LICENSE)

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=lowcode-designer/react-lowcode-designer&type=Date)](https://star-history.com/#lowcode-designer/react-lowcode-designer&Date)

---

<div align="center">

**如果这个项目对你有帮助，请给一个 ⭐️ 支持一下！**

Made with ❤️ by [Your Name]

</div>
