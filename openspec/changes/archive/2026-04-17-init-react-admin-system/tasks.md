## 1. 项目初始化

- [x] 1.1 使用 Vite 初始化 React + TypeScript 项目到当前根目录
- [x] 1.2 安装依赖：antd、react-router-dom、axios、zustand、msw
- [x] 1.3 配置 tsconfig.json 启用严格模式
- [x] 1.4 配置 vite.config.ts（路径别名 @ → src）
- [x] 1.5 创建约定的目录结构（api、components、hooks、mocks、pages、router、store、types、utils）

## 2. API 层

- [x] 2.1 创建 Axios 实例（src/api/request.ts），配置 baseURL、超时、请求/响应拦截器
- [x] 2.2 创建用户接口定义（src/api/user.ts），包含列表查询、新增、编辑、删除、状态切换接口
- [x] 2.3 定义用户相关 TypeScript 类型（src/types/user.ts）

## 3. Mock 数据

- [x] 3.1 初始化 MSW（src/mocks/browser.ts、public/mockServiceWorker.js）
- [x] 3.2 创建用户 Mock 数据（src/mocks/data/user.ts），生成至少 25 条测试数据
- [x] 3.3 实现用户 Mock handlers（src/mocks/handlers/user.ts），支持 CRUD 和分页搜索
- [x] 3.4 在 main.tsx 中启动 MSW（开发环境）

## 4. 布局组件

- [x] 4.1 创建 Layout 主布局组件（src/components/Layout/index.tsx），包含 Sider + Header + Content
- [x] 4.2 创建 Sidebar 组件，包含菜单配置（用户管理可用，部门管理/分公司管理置灰）
- [x] 4.3 创建 Header 组件，显示系统标题
- [x] 4.4 实现侧边栏折叠/展开功能

## 5. 路由配置

- [x] 5.1 配置 React Router 路由（src/router/index.tsx），包含 Layout 嵌套路由
- [x] 5.2 配置用户管理路由（/user），使用 React.lazy 懒加载
- [x] 5.3 预留部门管理和分公司管理路由入口（占位页面）
- [x] 5.4 在 App.tsx 中挂载路由

## 6. 通用 ProTable 组件

- [x] 6.1 创建 ProTable 组件（src/components/ProTable/index.tsx），支持列配置 props
- [x] 6.2 实现内置分页功能（与 API 分页参数对接）
- [x] 6.3 实现内置搜索栏（关键词搜索 + 重置）
- [x] 6.4 定义 ProTable 的 TypeScript 类型（src/components/ProTable/types.ts）

## 7. 用户管理模块

- [x] 7.1 创建用户列表页面（src/pages/user/index.tsx），使用 ProTable 展示用户数据
- [x] 7.2 创建用户表单组件（src/pages/user/UserForm.tsx），支持新增和编辑模式
- [x] 7.3 实现新增用户功能（弹窗表单 + 表单校验 + 提交）
- [x] 7.4 实现编辑用户功能（数据回填 + 表单校验 + 提交）
- [x] 7.5 实现删除用户功能（确认对话框 + 删除 + 刷新列表）
- [x] 7.6 实现启用/禁用用户状态切换功能
- [x] 7.7 配置表格操作列（编辑、删除按钮）和状态列（Switch）

## 8. 验证与收尾

- [x] 8.1 执行 `npm run build` 确保无 TypeScript 错误
- [x] 8.2 启动开发服务器，手动验证用户管理完整 CRUD 流程
