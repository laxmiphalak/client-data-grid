import type { Row, FilterConfig, SortConfig, GroupedRow, GroupConfig } from '../types/grid';

/**
 * Applies filters to rows with optimized algorithm
 */
export function applyFilters(rows: Row[], filters: FilterConfig[]): Row[] {
  if (filters.length === 0) return rows;

  return rows.filter((row) => {
    return filters.every((filter) => {
      const value = row[filter.field];
      const isNumeric = typeof value === 'number' || !isNaN(Number(value));

      switch (filter.type) {
        case 'contains':
          const cellValueContains = String(value).toLowerCase();
          const filterValueContains = filter.value.toLowerCase();
          return cellValueContains.includes(filterValueContains);
        case 'equals':
          if (isNumeric && !isNaN(Number(filter.value))) {
            return Number(value) === Number(filter.value);
          }
          return String(value).toLowerCase() === filter.value.toLowerCase();
        case 'startsWith':
          return String(value).toLowerCase().startsWith(filter.value.toLowerCase());
        case 'endsWith':
          return String(value).toLowerCase().endsWith(filter.value.toLowerCase());
        case 'greaterThan':
          return Number(value) > Number(filter.value);
        case 'lessThan':
          return Number(value) < Number(filter.value);
        default:
          return true;
      }
    });
  });
}

/**
 * Applies sorting to rows with optimized algorithm
 */
export function applySorts(rows: Row[], sorts: SortConfig[]): Row[] {
  if (sorts.length === 0) return rows;

  return [...rows].sort((a, b) => {
    for (const sort of sorts) {
      const aVal = a[sort.field];
      const bVal = b[sort.field];

      let comparison = 0;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      if (comparison !== 0) {
        return sort.direction === 'asc' ? comparison : -comparison;
      }
    }
    return 0;
  });
}

/**
 * Groups rows by a field with expand/collapse support
 */
export function applyGrouping(
  rows: Row[],
  groupConfig: GroupConfig | null
): GroupedRow[] {
  if (!groupConfig) {
    return rows as GroupedRow[];
  }

  const { field, expanded } = groupConfig;
  const groupMap = new Map<string, Row[]>();

  // Group rows by field value
  rows.forEach((row) => {
    const groupValue = row[field];
    const key = String(groupValue);
    if (!groupMap.has(key)) {
      groupMap.set(key, []);
    }
    groupMap.get(key)!.push(row);
  });

  // Convert to grouped rows
  const result: GroupedRow[] = [];

  groupMap.forEach((children, key) => {
    const isExpanded = expanded.has(key);
    const groupRow: GroupedRow = {
      __isGroup: true,
      __groupKey: key,
      __groupValue: children[0][field],
      __children: children,
      __isExpanded: isExpanded,
      __level: 0,
      [field]: `${children[0][field]} (${children.length})`,
    };

    result.push(groupRow);

    if (isExpanded) {
      children.forEach((child) => {
        result.push({
          ...child,
          __isGroup: false,
          __level: 1,
        } as GroupedRow);
      });
    }
  });

  return result;
}

/**
 * Generate mock data for testing with large datasets
 */
export function generateMockData(count: number): Row[] {
  const firstNames = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const departments = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];
  const countries = ['USA', 'UK', 'Canada', 'Germany', 'France', 'Spain', 'Italy', 'Australia'];

  const data: Row[] = [];

  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
      lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
      age: Math.floor(Math.random() * 50) + 20,
      department: departments[Math.floor(Math.random() * departments.length)],
      salary: Math.floor(Math.random() * 100000) + 30000,
      country: countries[Math.floor(Math.random() * countries.length)],
      email: `user${i + 1}@example.com`,
      startDate: new Date(2015 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString().split('T')[0],
      performance: (Math.random() * 5).toFixed(1),
    });
  }

  return data;
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return function (...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}
