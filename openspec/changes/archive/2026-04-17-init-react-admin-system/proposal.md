## Why

项目需要一套后台管理系统来管理组织内的人员和架构。本次迭代从零搭建 React 脚手架，并完成第一个核心模块——用户管理，为后续的部门管理和分公司管理模块奠定基础。

## What Changes

- 初始化 React + Vite + TypeScript 项目脚手架
- 集成 Ant Design 作为 UI 框架
- 搭建后台管理通用布局（Sidebar + Header + Content）
- 配置 React Router v6 路由，预留部门管理和分公司管理的路由入口
- 封装 Axios 请求层，使用 Mock 数据模拟后端接口
- 抽象通用 ProTable 组件（分页、搜索、筛选）
- 实现用户管理模块的完整 CRUD（列表、新增、编辑、删除、启用/禁用）

## Capabilities

### New Capabilities

- `project-scaffold`: React + Vite + TS 项目脚手架，包含目录结构、构建配置、Ant Design 集成、路由配置
- `layout-shell`: 后台管理通用布局，包含侧边栏导航、顶部栏、内容区域
- `api-layer`: Axios 封装、请求/响应拦截器、Mock 数据服务
- `user-management`: 用户管理模块，包含用户列表展示、搜索筛选、新增/编辑/删除/启用禁用等完整 CRUD 功能

### Modified Capabilities

（无，这是全新项目）

## Impact

- 新项目，无现有代码受影响
- 依赖：React 18+、Vite 5+、Ant Design 5+、React Router v6、Axios、Mock Service Worker (MSW)
- 无后端依赖，本期使用 Mock 数据
