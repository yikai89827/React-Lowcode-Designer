# 贡献指南

感谢你对 React Lowcode Designer 的兴趣！我们欢迎所有形式的贡献。

## 开发环境设置

1. 克隆仓库
```bash
git clone https://github.com/lowcode-designer/react-lowcode-designer.git
cd react-lowcode-designer
```

2. 安装依赖
```bash
pnpm install
```

3. 启动开发服务器
```bash
pnpm dev
```

## 项目结构

```
packages/
  core/         # 核心引擎
  designer/     # 设计器 UI
  renderer/     # 渲染引擎
  components/   # 组件库
  utils/        # 工具函数
playground/     # 开发调试
```

## 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat`: 新功能
- `fix`: 修复
- `docs`: 文档
- `style`: 代码格式
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建/工具

示例：
```
feat: 添加撤销重做功能
fix: 修复拖拽时组件错位问题
docs: 更新 API 文档
```

## 代码规范

- 使用 TypeScript 编写代码
- 遵循 ESLint 和 Prettier 配置
- 编写单元测试
- 保持代码简洁可读

## 提交 PR

1. Fork 仓库
2. 创建功能分支 (`git checkout -b feat/amazing-feature`)
3. 提交更改 (`git commit -m 'feat: add amazing feature'`)
4. 推送到分支 (`git push origin feat/amazing-feature`)
5. 创建 Pull Request

## 发布流程

1. 创建 changeset
```bash
pnpm changeset
```

2. 版本更新
```bash
pnpm version-packages
```

3. 发布
```bash
pnpm release
```

## 问题反馈

如有问题，请通过 [GitHub Issues](https://github.com/lowcode-designer/react-lowcode-designer/issues) 反馈。
