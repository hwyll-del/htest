## ADDED Requirements

### Requirement: Axios instance configuration
系统 SHALL 创建一个 Axios 实例，配置 baseURL 和默认超时时间。

#### Scenario: Request configuration
- **WHEN** 发起 API 请求
- **THEN** 请求 SHALL 使用统一配置的 baseURL 和超时设置

### Requirement: Response interceptor
Axios 实例 SHALL 配置响应拦截器，统一处理响应数据和错误。

#### Scenario: Successful response
- **WHEN** API 返回成功响应
- **THEN** 拦截器 SHALL 返回 response.data，剥离外层包装

#### Scenario: Error response
- **WHEN** API 返回错误状态码（4xx / 5xx）
- **THEN** 拦截器 SHALL 抛出错误，包含错误信息

### Requirement: Mock data service
系统 SHALL 使用 MSW (Mock Service Worker) 提供 Mock 数据，在开发环境下拦截 API 请求。

#### Scenario: Mock user list
- **WHEN** 前端请求用户列表接口
- **THEN** MSW SHALL 拦截请求并返回预设的用户 Mock 数据

#### Scenario: Mock CRUD operations
- **WHEN** 前端发起用户的新增、编辑、删除请求
- **THEN** MSW SHALL 拦截请求并返回模拟的成功响应，同时更新内存中的 Mock 数据

### Requirement: API module organization
API 接口 SHALL 按模块拆分为独立文件（如 user.ts），每个文件导出该模块的所有接口函数。

#### Scenario: API file structure
- **WHEN** 开发者查看 src/api/ 目录
- **THEN** SHALL 包含 request.ts（公共实例）和按模块划分的接口文件
