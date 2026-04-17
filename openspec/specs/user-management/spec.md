## ADDED Requirements

### Requirement: User list display
用户管理页面 SHALL 以表格形式展示用户列表，包含用户名、姓名、手机号、邮箱、上级领导、所属部门、状态、创建时间等字段。

#### Scenario: Display user list
- **WHEN** 用户进入用户管理页面
- **THEN** SHALL 展示用户列表表格，每行包含用户名、姓名、手机号、邮箱、上级领导、所属部门、状态、创建时间

#### Scenario: Empty state
- **WHEN** 用户列表为空
- **THEN** 表格 SHALL 显示空状态提示

### Requirement: Pagination
用户列表 SHALL 支持分页，每页显示 10 条数据。

#### Scenario: Page navigation
- **WHEN** 用户点击分页组件切换页码
- **THEN** 表格 SHALL 刷新并展示对应页码的数据

### Requirement: User search
用户列表 SHALL 支持按用户名或姓名进行模糊搜索。

#### Scenario: Search by name
- **WHEN** 用户在搜索框输入关键词并点击搜索
- **THEN** 表格 SHALL 只展示匹配的用户记录

#### Scenario: Clear search
- **WHEN** 用户清空搜索框并重新搜索
- **THEN** 表格 SHALL 展示全部用户记录

### Requirement: Add user
系统 SHALL 支持新增用户，通过弹窗（Modal）表单录入用户信息。

#### Scenario: Open add form
- **WHEN** 用户点击"新增用户"按钮
- **THEN** SHALL 弹出新增用户表单，包含用户名、姓名、手机号、邮箱、上级领导、所属部门、状态等字段

#### Scenario: Submit new user
- **WHEN** 用户填写表单并点击提交
- **THEN** 系统 SHALL 验证必填字段，验证通过后创建用户并刷新列表

#### Scenario: Form validation
- **WHEN** 用户提交表单时存在必填字段为空
- **THEN** SHALL 显示对应字段的验证错误提示

### Requirement: Edit user
系统 SHALL 支持编辑用户信息，通过弹窗表单修改已有用户数据。

#### Scenario: Open edit form
- **WHEN** 用户点击某用户的"编辑"操作
- **THEN** SHALL 弹出编辑表单，表单字段 SHALL 回填该用户的当前数据，包括上级领导

#### Scenario: Submit edit
- **WHEN** 用户修改表单并点击提交
- **THEN** 系统 SHALL 验证字段，验证通过后更新用户信息并刷新列表

### Requirement: Delete user
系统 SHALL 支持删除用户，删除前需弹出确认对话框。

#### Scenario: Confirm delete
- **WHEN** 用户点击"删除"操作并在确认对话框中点击"确定"
- **THEN** 系统 SHALL 删除该用户并刷新列表

#### Scenario: Cancel delete
- **WHEN** 用户点击"删除"操作但在确认对话框中点击"取消"
- **THEN** 系统 SHALL 不执行删除操作

### Requirement: Toggle user status
系统 SHALL 支持启用/禁用用户状态。

#### Scenario: Toggle status
- **WHEN** 用户点击状态切换开关
- **THEN** 用户状态 SHALL 在启用和禁用之间切换，列表实时更新

### Requirement: Leader selection in user form
用户表单 SHALL 提供"上级领导"下拉选择框，选项来源于现有用户列表。

#### Scenario: Load leader options
- **WHEN** 用户打开新增或编辑用户弹窗
- **THEN** SHALL 从用户列表加载用户数据作为上级领导的可选选项，展示用户姓名

#### Scenario: Select leader
- **WHEN** 用户在"上级领导"下拉框中选择一个用户
- **THEN** 表单 SHALL 记录该用户的 ID 作为上级领导 ID

#### Scenario: No leader selected
- **WHEN** 用户未选择上级领导
- **THEN** 该字段 SHALL 为空，不阻止表单提交（非必填）
