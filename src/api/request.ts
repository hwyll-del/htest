import axios from 'axios';
import type { ApiResponse } from '@/types/user';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

request.interceptors.response.use(
  (response) => {
    const res = response.data as ApiResponse;
    if (res.code !== 0) {
      return Promise.reject(new Error(res.message || '请求失败'));
    }
    return res.data as typeof response;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default request;
