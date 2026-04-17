## 1. 类型定义

- [x] 1.1 在 `User` 接口中新增 `leaderId: number | null` 和 `leaderName: string` 字段
- [x] 1.2 在 `UserFormData` 接口中新增 `leaderId: number | null` 字段

## 2. Mock 数据层

- [x] 2.1 更新 `mockUsers` 数据，为部分用户添加 `leaderId` 和 `leaderName` 字段
- [x] 2.2 在 POST `/api/users` handler 中处理新增用户的 `leaderId`，自动填充 `leaderName`
- [x] 2.3 在 PUT `/api/users/:id` handler 中处理编辑用户的 `leaderId`，自动填充 `leaderName`

## 3. 表单组件

- [x] 3.1 在 `UserForm` 中新增"上级领导"Select 组件，弹窗打开时调用 `getUserList` 加载选项
- [x] 3.2 编辑模式下回填 `leaderId`，新增模式下默认为空

## 4. 列表页面

- [x] 4.1 在用户列表表格 columns 中新增"上级领导"列，展示 `leaderName`
