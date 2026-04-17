## ADDED Requirements

### Requirement: Project initialization with Vite
项目 SHALL 使用 Vite 5+ 作为构建工具进行初始化，使用 TypeScript 模板。

#### Scenario: Project scaffolding
- **WHEN** 执行 `npm install` 后运行 `npm run dev`
- **THEN** 开发服务器 SHALL 在默认端口启动，页面正常渲染

#### Scenario: Production build
- **WHEN** 执行 `npm run build`
- **THEN** SHALL 在 `dist/` 目录生成生产构建产物，无 TypeScript 错误

### Requirement: Ant Design integration
项目 SHALL 集成 Ant Design 5+ 作为 UI 组件库。

#### Scenario: Component usage
- **WHEN** 在页面中使用 Ant Design 组件（如 Button、Table、Form）
- **THEN** 组件 SHALL 正确渲染，样式正常显示

### Requirement: React Router configuration
项目 SHALL 使用 React Router v6 进行路由管理，支持嵌套路由和懒加载。

#### Scenario: Route navigation
- **WHEN** 用户点击侧边栏"用户管理"菜单
- **THEN** SHALL 导航到用户管理页面，URL 更新为 `/user`

#### Scenario: Lazy loading
- **WHEN** 首次访问某个模块页面
- **THEN** 该模块的代码 SHALL 通过动态 import 进行懒加载

### Requirement: TypeScript strict mode
项目 SHALL 启用 TypeScript 严格模式，所有代码 SHALL 通过类型检查。

#### Scenario: Type checking
- **WHEN** 执行 `npm run build`
- **THEN** SHALL 无 TypeScript 类型错误

### Requirement: Directory structure
项目 SHALL 按照约定目录结构组织代码，包含 api、components、hooks、mocks、pages、router、store、types、utils 目录。

#### Scenario: Directory structure
- **WHEN** 查看项目 `src/` 目录
- **THEN** SHALL 包含 api、components、hooks、mocks、pages、router、store、types、utils 等子目录
