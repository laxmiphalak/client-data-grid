import React, { useCallback } from 'react';
import type { Column, GroupedRow } from '../types/grid';
import { useGridStore } from '../store/gridStore';

interface GridRowProps {
  row: GroupedRow;
  columns: Column[];
  columnWidths: Record<string, number>;
  style: React.CSSProperties;
}

export const GridRow: React.FC<GridRowProps> = React.memo(({ row, columns, columnWidths, style }) => {
  const { toggleGroupExpand } = useGridStore();

  const handleGroupClick = useCallback(() => {
    if (row.__isGroup) {
      toggleGroupExpand(row.__groupKey);
    }
  }, [row.__isGroup, row.__groupKey, toggleGroupExpand]);

  if (row.__isGroup) {
    return (
      <div className="grid-row group-row" style={style} onClick={handleGroupClick}>
        <div className="grid-cell group-cell" style={{ width: '100%' }}>
          <span className="group-expand-icon">
            {row.__isExpanded ? '▼' : '▶'}
          </span>
          <span className="group-text">{row.__groupValue} ({row.__children.length})</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid-row" style={{ ...style, paddingLeft: row.__level ? `${row.__level * 20}px` : 0 }}>
      {columns.map((column) => {
        const value = row[column.field];
        const displayValue = column.cellRenderer
          ? column.cellRenderer(value, row)
          : value;

        return (
          <div
            key={column.id}
            className="grid-cell"
            style={{ width: `${columnWidths[column.id] || column.width}px` }}
          >
            {displayValue}
          </div>
        );
      })}
    </div>
  );
});
