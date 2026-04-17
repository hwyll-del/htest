import { useEffect } from 'react';
import { Modal, Form, Input, Switch } from 'antd';
import type { User, UserFormData } from '@/types/user';

interface UserFormProps {
  open: boolean;
  editingUser: User | null;
  onOk: (values: UserFormData) => void;
  onCancel: () => void;
  confirmLoading?: boolean;
}

export default function UserForm({ open, editingUser, onOk, onCancel, confirmLoading }: UserFormProps) {
  const [form] = Form.useForm<UserFormData>();

  useEffect(() => {
    if (open) {
      if (editingUser) {
        form.setFieldsValue({
          username: editingUser.username,
          name: editingUser.name,
          phone: editingUser.phone,
          email: editingUser.email,
          status: editingUser.status,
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
      <Form form={form} layout="vertical" initialValues={{ status: true }}>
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
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
