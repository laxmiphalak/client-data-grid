import React, { useState, useMemo, useCallback } from 'react';
import { useGridStore } from '../store/gridStore';
import type { FilterConfig } from '../types/grid';
import { debounce } from '../utils/gridUtils';

export const GridControls: React.FC = React.memo(() => {
  const {
    columns,
    filters,
    sorts,
    groupBy,
    rawRows,
    displayRows,
    addFilter,
    removeFilter,
    clearFilters,
    clearSorts,
    setGroupBy,
  } = useGridStore();

  const [filterField, setFilterField] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [filterType, setFilterType] = useState<FilterConfig['type']>('contains');
  const [groupField, setGroupField] = useState('');

  const debouncedAddFilter = useMemo(
    () =>
      debounce((field: string, value: string, type: FilterConfig['type']) => {
        if (field && value) {
          addFilter({ field, value, type });
        }
      }, 300),
    [addFilter]
  );

  const handleFilterChange = useCallback(
    (field: string, value: string) => {
      setFilterField(field);
      setFilterValue(value);
      if (value.trim()) {
        debouncedAddFilter(field, value, filterType);
      } else if (field) {
        removeFilter(field);
      }
    },
    [debouncedAddFilter, filterType, removeFilter]
  );

  const handleGroupChange = useCallback(
    (field: string) => {
      setGroupField(field);
      setGroupBy(field || null);
    },
    [setGroupBy]
  );

  return (
    <div className="grid-controls">
      <div className="controls-section">
        <h3>📊 Data Grid Controls</h3>
        <div className="stats">
          <span>Total Rows: {rawRows.length.toLocaleString()}</span>
          <span>Displayed: {displayRows.length.toLocaleString()}</span>
          {sorts.length > 0 && <span>✓ Sorted</span>}
          {filters.length > 0 && <span>✓ Filtered ({filters.length})</span>}
          {groupBy && <span>✓ Grouped</span>}
        </div>
      </div>

      <div className="controls-section">
        <label>
          <strong>Filter Column:</strong>
          <select
            value={filterField}
            onChange={(e) => {
              const field = e.target.value;
              setFilterField(field);
              if (filterValue) {
                handleFilterChange(field, filterValue);
              }
            }}
          >
            <option value="">Select column...</option>
            {columns
              .filter((col) => col.filterable !== false)
              .map((col) => (
                <option key={col.id} value={col.field}>
                  {col.header}
                </option>
              ))}
          </select>
        </label>

        <label>
          <strong>Filter Type:</strong>
          <select
            value={filterType}
            onChange={(e) => {
              const type = e.target.value as FilterConfig['type'];
              setFilterType(type);
              if (filterField && filterValue) {
                debouncedAddFilter(filterField, filterValue, type);
              }
            }}
          >
            <option value="contains">Contains</option>
            <option value="equals">Equals</option>
            <option value="startsWith">Starts With</option>
            <option value="endsWith">Ends With</option>
            <option value="greaterThan">Greater Than</option>
            <option value="lessThan">Less Than</option>
          </select>
        </label>

        <label>
          <strong>Filter Value:</strong>
          <input
            type="text"
            value={filterValue}
            onChange={(e) => handleFilterChange(filterField, e.target.value)}
            placeholder="Enter filter value..."
            disabled={!filterField}
          />
        </label>

        {filters.length > 0 && (
          <button onClick={clearFilters} className="btn-clear">
            Clear Filters
          </button>
        )}
      </div>

      <div className="controls-section">
        <label>
          <strong>Group By:</strong>
          <select value={groupField} onChange={(e) => handleGroupChange(e.target.value)}>
            <option value="">No grouping</option>
            {columns
              .filter((col) => col.groupable !== false)
              .map((col) => (
                <option key={col.id} value={col.field}>
                  {col.header}
                </option>
              ))}
          </select>
        </label>

        {sorts.length > 0 && (
          <button onClick={clearSorts} className="btn-clear">
            Clear Sorts
          </button>
        )}
      </div>

      <div className="active-filters">
        {filters.map((filter) => (
          <div key={filter.field} className="filter-tag">
            <span>
              {columns.find((c) => c.field === filter.field)?.header}: {filter.type} "{filter.value}"
            </span>
            <button onClick={() => removeFilter(filter.field)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
});
