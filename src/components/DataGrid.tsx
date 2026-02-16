import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { FixedSizeList as List } from 'react-window';
import { useGridStore } from '../store/gridStore';
import { ColumnHeader } from './ColumnHeader';
import { GridRow } from './GridRow';
import './DataGrid.css';

interface DataGridProps {
  height?: number;
  rowHeight?: number;
}

export const DataGrid: React.FC<DataGridProps> = ({
  height = 600,
  rowHeight = 40,
}) => {
  const { columns, displayRows, columnWidths } = useGridStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setContainerWidth(entry.contentRect.width);
        }
      });

      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const totalWidth = useMemo(
    () => columns.reduce(
      (sum, col) => sum + (columnWidths[col.id] || col.width),
      0
    ),
    [columns, columnWidths]
  );

  const Row = useCallback(
    ({ index, style }: { index: number; style: React.CSSProperties }) => {
      const row = displayRows[index];
      return (
        <GridRow
          row={row}
          columns={columns}
          columnWidths={columnWidths}
          style={style}
        />
      );
    },
    [displayRows, columns, columnWidths]
  );

  return (
    <div className="data-grid" ref={containerRef}>
      <div className="grid-header" style={{ width: `${totalWidth}px` }}>
        {columns.map((column) => (
          <ColumnHeader
            key={column.id}
            column={column}
            width={columnWidths[column.id] || column.width}
          />
        ))}
      </div>
      <div className="grid-body">
        <List
          height={height - 41}
          itemCount={displayRows.length}
          itemSize={rowHeight}
          width={containerWidth}
          overscanCount={5}
        >
          {Row}
        </List>
      </div>
    </div>
  );
};
