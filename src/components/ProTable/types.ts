import type { ColumnType } from 'antd/es/table';
import type { ReactNode } from 'react';

export interface ProTableColumn<T = unknown> extends ColumnType<T> {
  title: string;
  dataIndex?: string;
  key?: string;
}

export interface ProTableProps<T = unknown> {
  columns: ProTableColumn<T>[];
  fetchData: (params: { page: number; pageSize: number; keyword?: string }) => Promise<{ list: T[]; total: number }>;
  rowKey?: string | ((record: T) => string);
  toolBarRender?: ReactNode;
}
