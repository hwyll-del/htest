## Context

用户管理模块当前支持基本的 CRUD 操作（用户名、姓名、手机号、邮箱、状态），但缺少组织层级关系字段"上级领导"。需要新增该字段以支持汇报关系管理。

技术栈：React + TypeScript + Ant Design + MSW Mock。

## Goals / Non-Goals

**Goals:**
- 在新增/编辑用户表单中新增"上级领导"下拉选择框
- 用户列表表格展示上级领导姓名
- Mock 数据支持 leaderId 字段

**Non-Goals:**
- 不实现多级领导层级树或组织架构图
- 不实现领导字段的级联校验（如避免循环依赖）
- 不实现独立的领导管理模块

## Decisions

**1. 上级领导字段类型：`leaderId`（number | null）**
- 选择 `leaderId` 而非 `leaderName`：存储 ID 保证数据一致性，避免同名问题
- `null` 表示无上级领导，非必填字段
- 备选方案：嵌套对象 `leader: { id, name }` — 但增加数据冗余，简单场景下 ID 引用更合适

**2. 领导选择器数据来源：复用现有用户列表 API**
- 不新增独立接口，在 `UserForm` 组件中调用 `getUserList` 获取全部用户作为选项
- Select 组件展示 `name`（姓名），提交 `id`（用户 ID）
- 备选方案：新增 `/api/users/options` 轻量接口 — 当前数据量小，复用即可

**3. 表格展示方式：渲染 `leaderName`**
- User 类型新增 `leaderName` 字段（由后端/Mock 返回），表格直接渲染
- 避免前端额外做 ID 到姓名的映射查询

## Risks / Trade-offs

- [自引用关系] 用户 A 的领导是用户 B，用户 B 的领导是用户 A → 当前不校验循环依赖，Non-Goal
- [用户删除] 删除某用户后，其下属的 `leaderId` 变为悬空引用 → Mock 层暂不处理，实际后端需考虑
