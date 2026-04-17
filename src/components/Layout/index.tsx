import { Layout } from 'antd';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import AppHeader from './Header';

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div style={{
          height: 32, margin: 16, color: '#fff', textAlign: 'center',
          fontSize: collapsed ? 14 : 18, fontWeight: 'bold',
          lineHeight: '32px', whiteSpace: 'nowrap', overflow: 'hidden',
        }}>
          {collapsed ? '后台' : '后台管理系统'}
        </div>
        <Sidebar />
      </Layout.Sider>
      <Layout>
        <AppHeader collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <Layout.Content style={{ margin: 16 }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
