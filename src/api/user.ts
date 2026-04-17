import request from './request';
import type { User, UserFormData, UserListParams, PageResult } from '@/types/user';

export async function getUserList(params: UserListParams): Promise<PageResult<User>> {
  return request.get('/users', { params });
}

export async function addUser(data: UserFormData): Promise<User> {
  return request.post('/users', data);
}

export async function updateUser(id: number, data: UserFormData): Promise<User> {
  return request.put(`/users/${id}`, data);
}

export async function deleteUser(id: number): Promise<void> {
  return request.delete(`/users/${id}`);
}

export async function toggleUserStatus(id: number): Promise<User> {
  return request.patch(`/users/${id}/status`);
}
