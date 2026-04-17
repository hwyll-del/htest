export interface User {
  id: number;
  username: string;
  name: string;
  phone: string;
  email: string;
  status: boolean;
  leaderId: number | null;
  leaderName: string;
  department: string;
  createdAt: string;
}

export interface UserFormData {
  username: string;
  name: string;
  phone: string;
  email: string;
  status: boolean;
  leaderId: number | null;
  department: string;
}

export interface UserListParams {
  page: number;
  pageSize: number;
  keyword?: string;
}

export interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}
