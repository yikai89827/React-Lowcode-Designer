# React Lowcode Designer - 项目立项文档

---

## 一、项目基本信息

### 项目名称
**React Lowcode Designer**（中文名：瑞低代码设计器）

### 项目 Slogan
> **"拖拽即创造，赋能每一个开发者"**

### 项目定位
一个**企业级、高扩展、零依赖**的 React 低代码可视化设计器，可嵌入任何后台管理系统，支持拖拽式页面搭建、组件化开发、Schema 驱动渲染。

---

## 二、完整功能清单

### 🎨 核心设计器功能

| 模块 | 功能点 | 优先级 |
|------|--------|--------|
| **画布编辑器** | 拖拽组件到画布 | P0 |
| | 组件自由布局（绝对定位/流式布局） | P0 |
| | 组件选中、多选、框选 | P0 |
| | 组件复制、粘贴、删除 | P0 |
| | 撤销/重做（Undo/Redo） | P0 |
| | 画布缩放、平移 | P1 |
| | 网格对齐、辅助线 | P1 |
| **组件面板** | 组件分类展示 | P0 |
| | 组件搜索 | P1 |
| | 自定义组件注册 | P0 |
| | 组件图标预览 | P1 |
| **属性配置面板** | 组件属性实时编辑 | P0 |
| | 表单式配置 | P0 |
| | 样式可视化编辑 | P0 |
| | 事件绑定配置 | P0 |
| | 条件渲染配置 | P1 |
| **大纲树** | 组件树形结构展示 | P0 |
| | 拖拽调整层级 | P0 |
| | 快速定位选中 | P0 |
| **工具栏** | 预览模式切换 | P0 |
| | 导入/导出 Schema | P0 |
| | 清空画布 | P0 |
| | 设备尺寸切换（PC/Pad/Phone） | P1 |

### 📦 组件库

| 组件类型 | 具体组件 | 优先级 |
|----------|----------|--------|
| **基础组件** | Button、Input、Select、Checkbox、Radio、Switch | P0 |
| | Text、Image、Icon、Link、Divider | P0 |
| **布局组件** | Container、Grid、Flex、Tabs、Card、Collapse | P0 |
| | Modal、Drawer、Popover | P1 |
| **表单组件** | Form、Form.Item、DatePicker、TimePicker | P0 |
| | Upload、RichText、Cascader | P1 |
| **数据展示** | Table、List、Tree、Pagination | P1 |
| | Chart（ECharts 封装） | P2 |
| **业务组件** | 用户选择器、部门选择器、地区选择器 | P2 |

### 🔧 高级功能

| 功能 | 描述 | 优先级 |
|------|------|--------|
| **数据源配置** | 静态数据、API 接口、变量绑定 | P1 |
| **表达式引擎** | 支持公式计算、条件表达式 | P1 |
| **事件系统** | 内置事件（跳转、弹窗、刷新等） | P0 |
| | 自定义事件动作 | P1 |
| **模板市场** | 页面模板保存与复用 | P2 |
| **版本管理** | Schema 版本快照 | P2 |
| **权限控制** | 组件级权限配置 | P2 |
| **国际化** | 多语言支持 | P2 |

### 🚀 渲染引擎

| 功能 | 描述 | 优先级 |
|------|------|--------|
| **Schema 渲染** | 根据 JSON Schema 渲染页面 | P0 |
| **表单联动** | 表单字段间联动逻辑 | P1 |
| **远程数据** | 异步数据加载与绑定 | P1 |
| **性能优化** | 虚拟滚动、懒加载 | P2 |

---

## 三、技术架构设计

### 技术栈选型

```
┌─────────────────────────────────────────────────────────────┐
│                        技术栈选型                            │
├─────────────────────────────────────────────────────────────┤
│  框架层    │  React 18 + TypeScript 5                       │
│  状态管理  │  Zustand（轻量）+ Immer（不可变数据）            │
│  拖拽引擎  │  dnd-kit（现代化拖拽库）                        │
│  样式方案  │  CSS Modules + CSS Variables（主题化）          │
│  构建工具  │  Vite（开发）+ Rollup（打包）                   │
│  测试框架  │  Vitest + @testing-library/react               │
│  文档工具  │  Storybook                                     │
└─────────────────────────────────────────────────────────────┘
```

### 架构分层设计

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

### 核心模块关系图

```
                    ┌─────────────────┐
                    │   Designer      │
                    │   (设计器入口)   │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│    Canvas     │   │  ComponentPanel│   │ PropertyPanel │
│   (画布编辑器) │   │   (组件面板)   │   │  (属性面板)   │
└───────┬───────┘   └───────────────┘   └───────────────┘
        │
        │  拖拽/选中/操作
        ▼
┌───────────────────────────────────────────────────────┐
│                    Engine (核心引擎)                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│  │DragMgr  │ │SelectMgr│ │HistoryMgr│ │EventMgr │     │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘     │
└───────────────────────────┬───────────────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ Schema Store  │
                    │  (数据存储)    │
                    └───────────────┘
```

---

## 四、目录结构

```
react-lowcode-designer/
├── .github/
│   └── workflows/              # GitHub Actions
│       └── ci.yml
├── .vscode/
│   └── settings.json
├── docs/                       # 文档
│   ├── guide/                  # 使用指南
│   ├── api/                    # API 文档
│   └── components/             # 组件文档
├── packages/                   # Monorepo 包管理
│   ├── core/                   # 核心包
│   │   ├── src/
│   │   │   ├── schema/         # Schema 定义与操作
│   │   │   ├── engine/         # 核心引擎
│   │   │   │   ├── drag/       # 拖拽引擎
│   │   │   │   ├── select/     # 选择引擎
│   │   │   │   ├── history/    # 历史记录
│   │   │   │   └── event/      # 事件系统
│   │   │   ├── store/          # 状态管理
│   │   │   ├── plugin/         # 插件系统
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── designer/               # 设计器包
│   │   ├── src/
│   │   │   ├── canvas/         # 画布组件
│   │   │   ├── panels/         # 面板组件
│   │   │   │   ├── ComponentPanel/
│   │   │   │   ├── PropertyPanel/
│   │   │   │   └── OutlinePanel/
│   │   │   ├── toolbar/        # 工具栏
│   │   │   ├── context/        # 上下文
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── renderer/               # 渲染器包
│   │   ├── src/
│   │   │   ├── render/         # 渲染核心
│   │   │   ├── hooks/          # 渲染钩子
│   │   │   ├── context/        # 渲染上下文
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── components/             # 组件库包
│   │   ├── src/
│   │   │   ├── basic/          # 基础组件
│   │   │   ├── layout/         # 布局组件
│   │   │   ├── form/           # 表单组件
│   │   │   ├── data/           # 数据展示组件
│   │   │   ├── register.ts     # 组件注册
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── utils/                  # 工具包
│       ├── src/
│       │   ├── helpers/
│       │   ├── validators/
│       │   └── index.ts
│       ├── package.json
│       └── tsconfig.json
│
├── playground/                 # 开发调试
│   ├── src/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   └── vite.config.ts
│
├── stories/                    # Storybook 文档
│   └── components/
│
├── .eslintrc.js
├── .prettierrc
├── .gitignore
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── README.md
```

---

## 五、核心数据结构（Schema）

### 1. 页面 Schema

```typescript
interface PageSchema {
  id: string;
  name: string;
  version: string;
  metadata: PageMetadata;
  components: ComponentNode[];
  variables: VariableSchema[];
  methods: MethodSchema[];
  lifecycle: LifecycleSchema;
}

interface PageMetadata {
  title: string;
  description?: string;
  author?: string;
  createdAt: number;
  updatedAt: number;
  canvas: CanvasConfig;
}

interface CanvasConfig {
  width: number;
  height: number;
  backgroundColor?: string;
  layoutMode: 'absolute' | 'flex' | 'grid';
  device: 'pc' | 'pad' | 'phone';
}
```

### 2. 组件节点 Schema

```typescript
interface ComponentNode {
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

interface ComponentProps {
  [key: string]: PropValue;
}

type PropValue = 
  | string 
  | number 
  | boolean 
  | object 
  | ExpressionValue 
  | VariableBinding;

interface ExpressionValue {
  type: 'expression';
  value: string;
}

interface VariableBinding {
  type: 'variable';
  variableId: string;
  path?: string;
}
```

### 3. 样式 Schema

```typescript
interface ComponentStyle {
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

type CSSValue = string | number | { value: number; unit: 'px' | '%' | 'rem' | 'vw' | 'vh' };
```

### 4. 事件绑定 Schema

```typescript
interface EventBinding {
  id: string;
  eventName: string;
  actions: ActionSchema[];
  condition?: string;
}

interface ActionSchema {
  id: string;
  type: ActionType;
  config: ActionConfig;
}

type ActionType = 
  | 'navigate'
  | 'openModal'
  | 'closeModal'
  | 'refresh'
  | 'submitForm'
  | 'fetchData'
  | 'setState'
  | 'custom'
  | 'script';

interface NavigateActionConfig {
  url: string;
  target?: '_self' | '_blank';
  params?: Record<string, string>;
}

interface OpenModalActionConfig {
  modalId: string;
  data?: Record<string, any>;
}
```

### 5. 数据源 Schema

```typescript
interface DataSourceSchema {
  id: string;
  name: string;
  type: 'static' | 'api' | 'variable';
  config: DataSourceConfig;
}

interface APIDataSourceConfig {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  params?: Record<string, string>;
  body?: any;
  dataPath?: string;
  transform?: string;
}
```

### 6. 组件注册 Schema

```typescript
interface ComponentMeta {
  type: string;
  name: string;
  category: string;
  icon: string;
  group: string;
  props: PropDefinition[];
  events: EventDefinition[];
  slots?: SlotDefinition[];
  defaultProps: Record<string, any>;
  defaultStyle: Record<string, any>;
  constraints?: ComponentConstraints;
}

interface PropDefinition {
  name: string;
  title: string;
  type: PropType;
  defaultValue?: any;
  options?: { label: string; value: any }[];
  setter: SetterType;
  visible?: boolean | string;
  disabled?: boolean | string;
}

type SetterType = 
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
  | 'function';
```

---

## 六、关键设计决策

### 1. 为什么选择 Zustand 而不是 Redux？

| 对比项 | Zustand | Redux |
|--------|---------|-------|
| 包体积 | 1KB | 7KB+ |
| 样板代码 | 极少 | 较多 |
| TypeScript 支持 | 原生优秀 | 需要 extra typing |
| 学习曲线 | 平缓 | 陡峭 |
| 性能 | 细粒度订阅 | 需要 selector 优化 |

**结论**：低代码设计器状态复杂但不需要时间旅行调试（我们有独立的 History 模块），Zustand 更轻量高效。

### 2. 为什么选择 dnd-kit 而不是 react-dnd？

| 对比项 | dnd-kit | react-dnd |
|--------|---------|-----------|
| 现代化 | React 18+ Hooks | 较老架构 |
| 无障碍 | 内置支持 | 需要额外处理 |
| 性能 | 优秀 | 一般 |
| 定制性 | 极高 | 中等 |
| 触摸支持 | 内置 | 需要后端 |

**结论**：dnd-kit 是目前最现代化的 React 拖拽库，API 设计优雅，性能优异。

### 3. 为什么采用 Monorepo？

- **模块解耦**：core/designer/renderer/components 可独立发布
- **版本管理**：各包独立版本，灵活升级
- **依赖共享**：共享工具和类型定义
- **开发体验**：统一构建、测试、发布流程

---

## 七、开发里程碑

### Phase 1：核心基础（2周）
- [ ] 项目初始化与工程配置
- [ ] Schema 类型定义
- [ ] 核心状态管理
- [ ] 基础拖拽引擎

### Phase 2：设计器核心（3周）
- [ ] 画布编辑器
- [ ] 组件面板
- [ ] 属性配置面板
- [ ] 大纲树
- [ ] 撤销/重做

### Phase 3：组件库（2周）
- [ ] 基础组件（Button/Input/Text等）
- [ ] 布局组件（Container/Grid/Flex等）
- [ ] 表单组件（Form/Input/Select等）
- [ ] 组件注册机制

### Phase 4：渲染引擎（2周）
- [ ] Schema 渲染器
- [ ] 事件系统
- [ ] 数据绑定
- [ ] 表达式引擎

### Phase 5：高级功能（3周）
- [ ] 数据源配置
- [ ] 模板系统
- [ ] 导入/导出
- [ ] 预览功能

### Phase 6：优化与文档（2周）
- [ ] 性能优化
- [ ] 单元测试
- [ ] 文档完善
- [ ] 示例项目

---

## 八、开源协议

MIT License

---

## 九、项目仓库

- GitHub: https://github.com/[your-username]/react-lowcode-designer
- 文档站点: https://lowcode-designer.dev
- NPM: @lowcode-designer/core, @lowcode-designer/designer, @lowcode-designer/renderer

---

*文档创建时间：2026-03-23*
