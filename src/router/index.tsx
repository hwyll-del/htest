import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from '@/components/Layout';

const UserPage = lazy(() => import('@/pages/user'));

function Placeholder({ name }: { name: string }) {
  return (
    <div style={{ padding: 24, color: '#999', fontSize: 16 }}>
      {name} — 即将上线
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/user" replace /> },
      { path: 'user', element: <UserPage /> },
      { path: 'department', element: <Placeholder name="部门管理" /> },
      { path: 'company', element: <Placeholder name="分公司管理" /> },
    ],
  },
]);
