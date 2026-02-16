import React, { useState, useRef, useCallback } from 'react';
import type { Column } from '../types/grid';
import { useGridStore } from '../store/gridStore';

interface ColumnHeaderProps {
  column: Column;
  width: number;
}

export const ColumnHeader: React.FC<ColumnHeaderProps> = React.memo(({ column, width }) => {
  const { sorts, toggleSort, setColumnWidth } = useGridStore();
  const [isResizing, setIsResizing] = useState(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  const sortConfig = sorts.find((s) => s.field === column.field);

  const handleSort = () => {
    if (column.sortable !== false) {
      toggleSort(column.field);
    }
  };

  const handleResizeStart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      setIsResizing(true);
      startXRef.current = e.clientX;
      startWidthRef.current = width;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const deltaX = moveEvent.clientX - startXRef.current;
        const newWidth = Math.max(
          column.minWidth || 50,
          Math.min(
            column.maxWidth || 1000,
            startWidthRef.current + deltaX
          )
        );
        setColumnWidth(column.id, newWidth);
      };

      const handleMouseUp = () => {
        setIsResizing(false);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [column, width, setColumnWidth]
  );

  return (
    <div
      className={`grid-header-cell ${isResizing ? 'resizing' : ''}`}
      style={{ width: `${width}px` }}
    >
      <div
        className="header-content"
        onClick={handleSort}
        style={{ cursor: column.sortable !== false ? 'pointer' : 'default' }}
      >
        <span className="header-text">{column.header}</span>
        {sortConfig && (
          <span className="sort-indicator">
            {sortConfig.direction === 'asc' ? '↑' : '↓'}
          </span>
        )}
      </div>
      {column.resizable !== false && (
        <div
          className="resize-handle"
          onMouseDown={handleResizeStart}
        />
      )}
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison to prevent re-renders when only reference changes
  return (
    prevProps.column.id === nextProps.column.id &&
    prevProps.width === nextProps.width
  );
});
