import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { Layout } from 'antd';

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function AppHeader({ collapsed, onToggle }: HeaderProps) {
  return (
    <Layout.Header style={{ padding: 0, background: '#fff', display: 'flex', alignItems: 'center', paddingLeft: 16 }}>
      {collapsed
        ? <MenuUnfoldOutlined style={{ fontSize: 18, cursor: 'pointer' }} onClick={onToggle} />
        : <MenuFoldOutlined style={{ fontSize: 18, cursor: 'pointer' }} onClick={onToggle} />
      }
      <span style={{ marginLeft: 16, fontSize: 16, fontWeight: 500 }}>后台管理系统</span>
    </Layout.Header>
  );
}
