import { Menu } from 'antd';
import { UserOutlined, ApartmentOutlined, BankOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { key: '/user', icon: <UserOutlined />, label: '用户管理' },
  { key: '/department', icon: <ApartmentOutlined />, label: '部门管理', disabled: true },
  { key: '/company', icon: <BankOutlined />, label: '分公司管理', disabled: true },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={({ key }) => navigate(key)}
    />
  );
}
