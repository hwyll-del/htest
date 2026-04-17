import { useEffect, useState } from 'react';
import { Modal, Form, Input, Switch, Select } from 'antd';
import type { User, UserFormData } from '@/types/user';
import { getUserList } from '@/api/user';

const DEPARTMENT_OPTIONS = [
  { value: '技术部', label: '技术部' },
  { value: '产品部', label: '产品部' },
  { value: '市场部', label: '市场部' },
  { value: '运营部', label: '运营部' },
  { value: '人事部', label: '人事部' },
  { value: '财务部', label: '财务部' },
];

interface UserFormProps {
  open: boolean;
  editingUser: User | null;
  onOk: (values: UserFormData) => void;
  onCancel: () => void;
  confirmLoading?: boolean;
}

export default function UserForm({ open, editingUser, onOk, onCancel, confirmLoading }: UserFormProps) {
  const [form] = Form.useForm<UserFormData>();
  const [userOptions, setUserOptions] = useState<{ value: number; label: string }[]>([]);

  useEffect(() => {
    if (open) {
      getUserList({ page: 1, pageSize: 999 }).then((res) => {
        setUserOptions(res.list.map((u) => ({ value: u.id, label: u.name })));
      });
      if (editingUser) {
        form.setFieldsValue({
          username: editingUser.username,
          name: editingUser.name,
          phone: editingUser.phone,
          email: editingUser.email,
          status: editingUser.status,
          leaderId: editingUser.leaderId,
          department: editingUser.department,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, editingUser, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    onOk(values);
  };

  return (
    <Modal
      title={editingUser ? '编辑用户' : '新增用户'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      destroyOnClose
    >
      <Form form={form} layout="vertical" initialValues={{ status: true, leaderId: null, department: undefined }}>
        <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input placeholder="请输入用户名" />
        </Form.Item>
        <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
          <Input placeholder="请输入姓名" />
        </Form.Item>
        <Form.Item name="phone" label="手机号" rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }]}>
          <Input placeholder="请输入手机号" />
        </Form.Item>
        <Form.Item name="email" label="邮箱" rules={[{ type: 'email', message: '邮箱格式不正确' }]}>
          <Input placeholder="请输入邮箱" />
        </Form.Item>
        <Form.Item name="leaderId" label="上级领导">
          <Select placeholder="请选择上级领导" allowClear options={userOptions} />
        </Form.Item>
        <Form.Item name="department" label="所属部门" rules={[{ required: true, message: '请选择所属部门' }]}>
          <Select placeholder="请选择所属部门" options={DEPARTMENT_OPTIONS} />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
