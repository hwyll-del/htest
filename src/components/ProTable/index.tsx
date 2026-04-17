import { useState, useCallback, useEffect } from 'react';
import { Table, Input, Button, Space, Card } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ProTableProps } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ProTable<T extends Record<string, any>>({
  columns,
  fetchData,
  rowKey = 'id',
  toolBarRender,
}: ProTableProps<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState('');

  const loadData = useCallback(async (p: number, ps: number, kw?: string) => {
    setLoading(true);
    try {
      const res = await fetchData({ page: p, pageSize: ps, keyword: kw });
      setData(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }, [fetchData]);

  const handleSearch = () => {
    setPage(1);
    loadData(1, pageSize, keyword);
  };

  const handleReset = () => {
    setKeyword('');
    setPage(1);
    loadData(1, pageSize);
  };

  const handlePageChange = (p: number, ps: number) => {
    setPage(p);
    setPageSize(ps);
    loadData(p, ps, keyword);
  };

  useEffect(() => {
    loadData(page, pageSize, keyword);
  }, [loadData]);

  return (
    <Card>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <Input
            placeholder="搜索关键词..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onPressEnter={handleSearch}
            style={{ width: 240 }}
            allowClear
          />
          <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>搜索</Button>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
        </Space>
        {toolBarRender}
      </div>
      <Table<T>
        rowKey={rowKey}
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          current: page,
          pageSize,
          total,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: handlePageChange,
        }}
      />
    </Card>
  );
}
