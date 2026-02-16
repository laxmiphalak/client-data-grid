export interface Column {
  id: string;
  field: string;
  header: string;
  width: number;
  minWidth?: number;
  maxWidth?: number;
  sortable?: boolean;
  filterable?: boolean;
  groupable?: boolean;
  resizable?: boolean;
  cellRenderer?: (value: any, row: any) => React.ReactNode;
}

export interface Row {
  [key: string]: any;
}

export interface FilterConfig {
  field: string;
  value: string;
  type: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan';
}

export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

export interface GroupConfig {
  field: string;
  expanded: Set<string>;
}

export interface GridState {
  columns: Column[];
  rows: Row[];
  filteredRows: Row[];
  sortedRows: Row[];
  groupedRows: Row[];
  filters: FilterConfig[];
  sorts: SortConfig[];
  groupBy: GroupConfig | null;
  columnWidths: Record<string, number>;
}

export interface GroupedRow extends Row {
  __isGroup: boolean;
  __groupKey: string;
  __groupValue: any;
  __children: Row[];
  __isExpanded: boolean;
  __level: number;
}
