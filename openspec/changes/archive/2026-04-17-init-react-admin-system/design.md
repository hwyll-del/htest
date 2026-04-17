## Context

从零搭建一个 React 后台管理系统。项目根目录为 `/Users/hwy/Desktop/Htest`，当前为空项目（仅含 openspec 配置）。系统整体规划三个模块：用户管理、部门管理、分公司管理，三者构成组织架构层级关系。

## Goals / Non-Goals

**Goals:**
- 搭建可复用的项目脚手架，后续两个模块可直接在此基础开发
- 完成用户管理模块的完整 CRUD 功能
- 抽象通用组件（ProTable），降低后续模块开发成本
- 使用 Mock 数据，解耦前后端开发

**Non-Goals:**
- 不做登录页和鉴权系统
- 不做仪表盘（Dashboard）
- 不做部门管理和分公司管理
- 不做权限控制（RBAC）
- 不做国际化（i18n）

## Decisions

### 1. 构建工具：Vite

**选择:** Vite 5+
**替代方案:** CRA（已停止维护）、Next.js（SSR 对后台管理系统不必要）
**理由:** 开发启动快、HMR 速度快、配置简洁、社区生态成熟。

### 2. UI 框架：Ant Design 5+

**选择:** Ant Design 5+
**替代方案:** Material UI、Arco Design
**理由:** 国内后台管理系统事实标准，组件覆盖全面（Table、Form、Modal、Drawer 等），后续两个模块可直接复用。

### 3. 状态管理：Zustand

**选择:** Zustand
**替代方案:** Redux Toolkit、Jotai、MobX
**理由:** 轻量、API 简洁、TypeScript 友好。后台管理系统的状态以服务端数据为主，不需要重量级状态管理。

### 4. 路由：React Router v6

**选择:** React Router v6
**理由:** 标准 React 路由方案，支持嵌套路由、懒加载。侧边栏菜单与路由配置统一管理。

### 5. Mock 方案：MSW (Mock Service Worker)

**选择:** MSW
**替代方案:** json-server、hardhat、自定义 mock 中间件
**理由:** 拦截网络请求，不侵入业务代码；开发/生产环境可无缝切换；支持 REST 和 GraphQL。

### 6. HTTP 请求：Axios

**选择:** Axios
**理由:** 拦截器机制便于统一处理请求头和响应；取消请求支持；社区标准。

### 7. 通用表格组件：自研 ProTable

**选择:** 基于 Ant Design Table 封装 ProTable
**理由:** 统一分页、搜索、筛选的交互模式。用户管理、部门管理、分公司管理三个模块的列表页结构高度相似，抽象一次即可复用三次。ProTable 通过 props 配置化，不引入第三方 ProComponents（过重）。

### 8. 目录结构

```
src/
├── api/                  # 接口定义（按模块分文件）
│   ├── request.ts        # Axios 实例 + 拦截器
│   └── user.ts           # 用户相关接口
├── components/           # 公共组件
│   ├── Layout/           # 布局组件
│   │   ├── index.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── ProTable/         # 通用表格
│       ├── index.tsx
│       └── types.ts
├── hooks/                # 自定义 hooks
├── mocks/                # MSW mock 数据
│   ├── browser.ts
│   ├── handlers/
│   │   └── user.ts
│   └── data/
│       └── user.ts
├── pages/                # 页面（按模块分目录）
│   └── user/
│       ├── index.tsx     # 用户列表页
│       └── UserForm.tsx  # 新增/编辑表单（Modal/Drawer）
├── router/               # 路由配置
│   └── index.tsx
├── store/                # Zustand stores
├── types/                # 全局 TypeScript 类型
├── utils/                # 工具函数
├── App.tsx
└── main.tsx
```

### 9. 布局方案

```
┌──────────────────────────────────────────────┐
│  Header (系统标题 + 折叠按钮)                  │
├──────────┬───────────────────────────────────┤
│          │                                   │
│ Sidebar  │        Content Area               │
│          │                                   │
│ 用户管理  │   (由 React Router 渲染)           │
│ 部门管理  │                                   │
│ 分公司管理│                                   │
│          │                                   │
└──────────┴───────────────────────────────────┘
```

- 使用 Ant Design 的 Layout 组件（Layout + Sider + Header + Content）
- Sidebar 可折叠
- 未开发模块的菜单项置灰并标注"即将上线"

## Risks / Trade-offs

- **[MSW 拦截网络请求]** → 需确保 mock 数据结构尽量贴合真实 API，减少后续对接成本。Mock handler 中使用与后端约定一致的 URL 和数据格式。
- **[ProTable 过度抽象]** → 仅封装三个模块的共同模式（列配置 + 分页 + 搜索），不做万能表格。保持简单，遇到特殊需求直接用 Ant Design Table。
- **[无鉴权]** → 本期不处理，但路由结构预留了 `<AuthRoute>` 包裹的位置，后续接入只需修改路由配置。
