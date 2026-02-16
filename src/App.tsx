import { useEffect, useState, useCallback, useMemo } from 'react';
import { DataGrid } from './components/DataGrid';
import { GridControls } from './components/GridControls';
import { useGridStore } from './store/gridStore';
import type { Column } from './types/grid';
import { generateMockData } from './utils/gridUtils';
import './App.css';

function App() {
  const { setColumns, setRows } = useGridStore();
  const [rowCount, setRowCount] = useState(100000);
  const [isGenerating, setIsGenerating] = useState(false);

  const columns: Column[] = useMemo(
    () => [
      { id: 'id', field: 'id', header: 'ID', width: 80, sortable: true, filterable: true },
      { id: 'firstName', field: 'firstName', header: 'First Name', width: 150, sortable: true, filterable: true, groupable: true },
      { id: 'lastName', field: 'lastName', header: 'Last Name', width: 150, sortable: true, filterable: true, groupable: true },
      { id: 'age', field: 'age', header: 'Age', width: 80, sortable: true, filterable: true },
      { id: 'department', field: 'department', header: 'Department', width: 150, sortable: true, filterable: true, groupable: true },
      {
        id: 'salary',
        field: 'salary',
        header: 'Salary',
        width: 120,
        sortable: true,
        filterable: true,
        cellRenderer: (value) => `$${value.toLocaleString()}`,
      },
      { id: 'country', field: 'country', header: 'Country', width: 120, sortable: true, filterable: true, groupable: true },
      { id: 'email', field: 'email', header: 'Email', width: 220, sortable: true, filterable: true },
      { id: 'startDate', field: 'startDate', header: 'Start Date', width: 120, sortable: true, filterable: true },
      {
        id: 'performance',
        field: 'performance',
        header: 'Performance',
        width: 120,
        sortable: true,
        filterable: true,
        cellRenderer: (value) => `⭐ ${value}`,
      },
    ],
    []
  );

  const generateData = useCallback((count: number) => {
    setIsGenerating(true);
    // Use setTimeout to avoid blocking the UI
    setTimeout(() => {
      const data = generateMockData(count);
      setRows(data);
      setIsGenerating(false);
    }, 100);
  }, [setRows]);

  const handleGenerateData = useCallback(() => {
    generateData(rowCount);
  }, [generateData, rowCount]);

  useEffect(() => {
    setColumns(columns);
    generateData(100000);
  }, [setColumns, columns, generateData]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔹 Client-side Data Grid</h1>
        <p>High-performance data grid with virtualization, sorting, filtering, grouping, and column resizing</p>
      </header>

      <div className="container">
        <div className="data-generator">
          <label>
            <strong>Generate Test Data:</strong>
            <input
              type="number"
              value={rowCount}
              onChange={(e) => setRowCount(Number(e.target.value))}
              min={1000}
              max={500000}
              step={1000}
            />
          </label>
          <button onClick={handleGenerateData} disabled={isGenerating}>
            {isGenerating ? 'Generating...' : 'Generate Data'}
          </button>
        </div>

        <GridControls />
        
        <DataGrid height={600} rowHeight={40} />
        
      </div>
    </div>
  );
}

export default App;
