# My Vue 3 Project

这是一个基于 Vue 3 + TypeScript + Vite 构建的现代化前端项目模板。集成了 Ant Design Vue 组件库，并展示了 Vue 3 Composition API 的多种核心用法。

## 🛠 技术栈

- **核心框架**: [Vue 3](https://vuejs.org/) (Script Setup + Composition API)
- **构建工具**: [Vite](https://vitejs.dev/)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **UI 组件库**: [Ant Design Vue](https://www.antdv.com/)
- **路由**: [Vue Router](https://router.vuejs.org/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/)
- **测试**:
  - 单元测试: [Vitest](https://vitest.dev/)
  - E2E 测试: [Playwright](https://playwright.dev/)
- **代码规范**: ESLint + Prettier

## ✨ 功能特性

本项目不仅仅是一个空模板，还包含了一些 Vue 3 核心概念的最佳实践示例：

### 1. 现代化布局与导航
- 使用 **Ant Design Vue** 的 `Tabs` 组件实现了顶部的页面导航。
- 响应式布局设计，适配宽屏显示，不再受限于移动端宽度。

### 2. 核心概念演示
- **Dashboard (首页)**:
  - 基础计数器 (`ref`)
  - 对象状态管理与修改
  - DOM 引用操作 (`Template Refs`) 的实际应用
  - 现代化卡片式 UI 设计
- **关于页 (About)**:
  - 深度对比 `ref` 与 `reactive` 在处理复杂嵌套对象时的差异。
  - 直观的左右分栏代码与效果对照。
- **联系页 (Contact)**:
  - 演示 `computed` 计算属性的高级用法（Getter & Setter）。
  - 实现了全名与姓/名的双向自动同步编辑器。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 代码检查与修复

```bash
npm run lint
```

## 🧪 测试

### 运行单元测试

```bash
npm run test:unit
```

### 运行端到端 (E2E) 测试

```bash
# 首次运行需安装浏览器
npx playwright install

# 运行测试
npm run test:e2e
```

## 📂 目录结构

```
src/
├── assets/          # 静态资源 (CSS, Images)
├── components/      # 公共组件
├── router/          # 路由配置
├── stores/          # Pinia 状态管理
├── views/           # 页面视图
│   ├── HomeView.vue    # 首页 (Dashboard)
│   ├── AboutView.vue   # 关于页 (Ref vs Reactive)
│   └── ContactView.vue # 联系页 (Computed Get/Set)
├── App.vue          # 根组件 (包含 Antd 导航)
└── main.ts          # 入口文件
```

## 📝 推荐 IDE 设置

- [VS Code](https://code.visualstudio.com/)
- 插件: [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (Volar)
