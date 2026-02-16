import { create } from 'zustand';
import type { Column, Row, FilterConfig, SortConfig, GroupConfig, GroupedRow } from '../types/grid';
import { applyFilters, applySorts, applyGrouping } from '../utils/gridUtils';

interface GridStore {
  columns: Column[];
  rawRows: Row[];
  filteredRows: Row[];
  sortedRows: Row[];
  displayRows: GroupedRow[];
  filters: FilterConfig[];
  sorts: SortConfig[];
  groupBy: GroupConfig | null;
  columnWidths: Record<string, number>;

  // Actions
  setColumns: (columns: Column[]) => void;
  setRows: (rows: Row[]) => void;
  addFilter: (filter: FilterConfig) => void;
  removeFilter: (field: string) => void;
  clearFilters: () => void;
  toggleSort: (field: string) => void;
  clearSorts: () => void;
  setGroupBy: (field: string | null) => void;
  toggleGroupExpand: (groupKey: string) => void;
  setColumnWidth: (columnId: string, width: number) => void;
  recomputeRows: () => void;
}

export const useGridStore = create<GridStore>((set, get) => ({
  columns: [],
  rawRows: [],
  filteredRows: [],
  sortedRows: [],
  displayRows: [],
  filters: [],
  sorts: [],
  groupBy: null,
  columnWidths: {},

  setColumns: (columns) => {
    const widths: Record<string, number> = {};
    columns.forEach((col) => {
      widths[col.id] = col.width;
    });
    set({ columns, columnWidths: widths });
  },

  setRows: (rows) => {
    set({ rawRows: rows });
    get().recomputeRows();
  },

  addFilter: (filter) => {
    const { filters } = get();
    const existingIndex = filters.findIndex((f) => f.field === filter.field);

    let newFilters: FilterConfig[];
    if (existingIndex >= 0) {
      newFilters = [...filters];
      newFilters[existingIndex] = filter;
    } else {
      newFilters = [...filters, filter];
    }

    set({ filters: newFilters });
    get().recomputeRows();
  },

  removeFilter: (field) => {
    set((state) => ({
      filters: state.filters.filter((f) => f.field !== field),
    }));
    get().recomputeRows();
  },

  clearFilters: () => {
    set({ filters: [] });
    get().recomputeRows();
  },

  toggleSort: (field) => {
    const { sorts } = get();
    const existingSort = sorts.find((s) => s.field === field);

    let newSorts: SortConfig[];
    if (!existingSort) {
      newSorts = [{ field, direction: 'asc' }];
    } else if (existingSort.direction === 'asc') {
      newSorts = [{ field, direction: 'desc' }];
    } else {
      newSorts = [];
    }

    set({ sorts: newSorts });
    get().recomputeRows();
  },

  clearSorts: () => {
    set({ sorts: [] });
    get().recomputeRows();
  },

  setGroupBy: (field) => {
    if (!field) {
      set({ groupBy: null });
    } else {
      set({
        groupBy: {
          field,
          expanded: new Set<string>(),
        },
      });
    }
    get().recomputeRows();
  },

  toggleGroupExpand: (groupKey) => {
    const { groupBy } = get();
    if (!groupBy) return;

    const newExpanded = new Set(groupBy.expanded);
    if (newExpanded.has(groupKey)) {
      newExpanded.delete(groupKey);
    } else {
      newExpanded.add(groupKey);
    }

    set({
      groupBy: {
        ...groupBy,
        expanded: newExpanded,
      },
    });
    get().recomputeRows();
  },

  setColumnWidth: (columnId, width) => {
    set((state) => ({
      columnWidths: {
        ...state.columnWidths,
        [columnId]: width,
      },
    }));
  },

  recomputeRows: () => {
    const { rawRows, filters, sorts, groupBy } = get();

    // Apply filters
    const filtered = applyFilters(rawRows, filters);

    // Apply sorts
    const sorted = applySorts(filtered, sorts);

    // Apply grouping
    const grouped = applyGrouping(sorted, groupBy);

    set({
      filteredRows: filtered,
      sortedRows: sorted,
      displayRows: grouped,
    });
  },
}));
