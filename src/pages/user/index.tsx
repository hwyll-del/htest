import { useState, useCallback } from 'react';
import { Button, Space, Switch, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import ProTable from '@/components/ProTable';
import type { ProTableColumn } from '@/components/ProTable/types';
import UserForm from './UserForm';
import { getUserList, addUser, updateUser, deleteUser, toggleUserStatus } from '@/api/user';
import type { User, UserFormData } from '@/types/user';

export default function UserPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const fetchData = useCallback(async (params: { page: number; pageSize: number; keyword?: string }) => {
    void refreshKey;
    const res = await getUserList(params);
    return { list: res.list, total: res.total };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey]);

  const handleAdd = () => {
    setEditingUser(null);
    setFormOpen(true);
  };

  const handleEdit = (record: User) => {
    setEditingUser(record);
    setFormOpen(true);
  };

  const handleFormOk = async (values: UserFormData) => {
    setConfirmLoading(true);
    try {
      if (editingUser) {
        await updateUser(editingUser.id, values);
        message.success('更新成功');
      } else {
        await addUser(values);
        message.success('新增成功');
      }
      setFormOpen(false);
      handleRefresh();
    } finally {
      setConfirmLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    await deleteUser(id);
    message.success('删除成功');
    handleRefresh();
  };

  const handleToggleStatus = async (id: number) => {
    await toggleUserStatus(id);
    handleRefresh();
  };

  const columns: ProTableColumn<User>[] = [
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '上级领导', dataIndex: 'leaderName', key: 'leaderName' },
    { title: '所属部门', dataIndex: 'department', key: 'department' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (_: unknown, record: User) => (
        <Switch
          checked={record.status}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={() => handleToggleStatus(record.id)}
        />
      ),
    },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: User) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确定删除该用户吗？" onConfirm={() => handleDelete(record.id)} okText="确定" cancelText="取消">
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <ProTable<User>
        columns={columns}
        fetchData={fetchData}
        rowKey="id"
        toolBarRender={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增用户</Button>
        }
      />
      <UserForm
        open={formOpen}
        editingUser={editingUser}
        onOk={handleFormOk}
        onCancel={() => setFormOpen(false)}
        confirmLoading={confirmLoading}
      />
    </>
  );
}
