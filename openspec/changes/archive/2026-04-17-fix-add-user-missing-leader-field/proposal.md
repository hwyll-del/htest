## Why

新增用户弹窗中缺少"上级领导"字段，导致无法为用户指定汇报关系。这是一个功能性缺陷，影响组织架构管理的完整性。

## What Changes

- 在 `User` 和 `UserFormData` 类型中新增 `leaderId`（上级领导 ID）字段
- 在新增/编辑用户弹窗表单中新增"上级领导"选择框（Select），数据来源为现有用户列表
- 用户列表表格中新增"上级领导"列，展示领导姓名
- 对应的 API 层和 Mock 数据同步更新

## Capabilities

### New Capabilities

（无新增能力）

### Modified Capabilities

- `user-management`: 新增用户表单缺少"上级领导"字段，需在类型定义、表单组件、列表展示和 API 层中补充该字段

## Impact

- **类型定义**: [user.ts](src/types/user.ts) — 新增 `leaderId` 字段
- **表单组件**: [UserForm.tsx](src/pages/user/UserForm.tsx) — 新增上级领导选择框
- **列表页面**: [index.tsx](src/pages/user/index.tsx) — 表格新增上级领导列
- **API 层**: [user.ts](src/api/user.ts) — 新增获取用户列表（用于领导选择）的调用
- **Mock 数据**: 用户数据需包含 `leaderId` 字段
