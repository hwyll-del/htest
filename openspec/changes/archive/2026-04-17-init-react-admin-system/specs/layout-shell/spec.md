## ADDED Requirements

### Requirement: Main layout structure
系统 SHALL 使用 Ant Design Layout 组件搭建主布局，包含 Header（顶部栏）、Sider（侧边栏）和 Content（内容区域）三部分。

#### Scenario: Layout rendering
- **WHEN** 用户访问任意已配置路由
- **THEN** 页面 SHALL 渲染包含 Header、Sider、Content 的完整布局

### Requirement: Sidebar navigation
侧边栏 SHALL 显示系统菜单，包含"用户管理"可点击项，以及"部门管理"和"分公司管理"置灰项（标注即将上线）。

#### Scenario: Active menu highlighting
- **WHEN** 用户处于用户管理页面
- **THEN** 侧边栏"用户管理"菜单项 SHALL 高亮显示

#### Scenario: Disabled menu items
- **WHEN** 用户查看侧边栏
- **THEN** "部门管理"和"分公司管理"菜单项 SHALL 置灰且不可点击

### Requirement: Sidebar collapsible
侧边栏 SHALL 支持折叠/展开。

#### Scenario: Toggle sidebar
- **WHEN** 用户点击折叠按钮
- **THEN** 侧边栏 SHALL 切换折叠/展开状态，内容区域自适应宽度

### Requirement: Header display
顶部栏 SHALL 显示系统标题。

#### Scenario: Header rendering
- **WHEN** 用户查看页面顶部
- **THEN** SHALL 显示系统标题文本
