# 🔹 Client-side Data Grid

A high-performance, feature-rich data grid built with React, TypeScript, and Zustand. Designed to efficiently handle large datasets (100k+ rows) with virtualization, sorting, filtering, grouping, and column resizing capabilities.

![Data Grid Demo](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)
![Zustand](https://img.shields.io/badge/Zustand-5.0.3-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Functionality
- **🚀 Virtualization**: Efficiently renders only visible rows using react-window, handling 100k+ rows smoothly
- **↕️ Sorting**: Click column headers to sort data in ascending or descending order
- **🔍 Filtering**: Multiple filter types (contains, equals, starts with, ends with, greater than, less than)
- **📊 Grouping**: Group rows by any column with expand/collapse functionality
- **↔️ Column Resizing**: Drag column borders to adjust width with min/max constraints
- **⚡ Performance**: Optimized algorithms for filtering, sorting, and grouping large datasets

### Technical Features
- **State Management**: Zustand for lightweight, efficient state updates
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Component Architecture**: Modular, reusable components
- **Debounced Filtering**: Prevents excessive re-renders during user input
- **Computed Values**: Efficient data transformations with memoization

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   ├── DataGrid.tsx           # Main grid container with virtualization
│   ├── DataGrid.css           # Grid styling
│   ├── ColumnHeader.tsx       # Column header with sort & resize
│   ├── GridRow.tsx            # Individual row rendering
│   └── GridControls.tsx       # Filter and grouping controls
├── store/
│   └── gridStore.ts           # Zustand state management
├── types/
│   └── grid.ts                # TypeScript interfaces
├── utils/
│   └── gridUtils.ts           # Utility functions (filter, sort, group)
└── App.tsx                    # Main application
```

### Key Design Decisions

1. **Virtualization with react-window**: Only renders visible rows for optimal performance
2. **Zustand for State**: Lightweight alternative to Redux with minimal boilerplate
3. **Computed Data Flow**: Raw data → filtered → sorted → grouped → displayed
4. **Debounced Filtering**: 300ms delay to prevent excessive re-computations
5. **Column Configuration**: Flexible column definitions with custom renderers

## 🚀 Getting Started

### Prerequisites
- Node.js 22.12+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📖 Usage

### Basic Setup

```typescript
import { DataGrid } from './components/DataGrid';
import { GridControls } from './components/GridControls';
import { useGridStore } from './store/gridStore';
import { Column } from './types/grid';

const columns: Column[] = [
  { 
    id: 'id', 
    field: 'id', 
    header: 'ID', 
    width: 80, 
    sortable: true, 
    filterable: true 
  },
  { 
    id: 'name', 
    field: 'name', 
    header: 'Name', 
    width: 200, 
    sortable: true, 
    filterable: true,
    groupable: true 
  },
  {
    id: 'salary',
    field: 'salary',
    header: 'Salary',
    width: 120,
    sortable: true,
    filterable: true,
    cellRenderer: (value) => `$${value.toLocaleString()}`,
  },
];

function MyApp() {
  const { setColumns, setRows } = useGridStore();

  useEffect(() => {
    setColumns(columns);
    setRows(yourData);
  }, []);

  return (
    <>
      <GridControls />
      <DataGrid height={600} rowHeight={40} />
    </>
  );
}
```

### Column Configuration

```typescript
interface Column {
  id: string;              // Unique column identifier
  field: string;           // Data field name
  header: string;          // Display header text
  width: number;           // Column width in pixels
  minWidth?: number;       // Minimum width (default: 50)
  maxWidth?: number;       // Maximum width (default: 1000)
  sortable?: boolean;      // Enable sorting (default: true)
  filterable?: boolean;    // Enable filtering (default: true)
  groupable?: boolean;     // Enable grouping (default: true)
  resizable?: boolean;     // Enable resizing (default: true)
  cellRenderer?: (value: any, row: any) => React.ReactNode;
}
```

### Custom Cell Renderers

```typescript
{
  id: 'status',
  field: 'status',
  header: 'Status',
  width: 100,
  cellRenderer: (value) => (
    <span style={{ color: value === 'active' ? 'green' : 'red' }}>
      {value}
    </span>
  ),
}
```

## 🎯 Performance Optimizations

### 1. Virtualization
- Only renders visible rows (~20-30 rows) instead of all 100k+
- Uses react-window's `FixedSizeList` for efficient scrolling
- 5 row overscan for smooth scrolling

### 2. Debounced Filtering
```typescript
const debouncedAddFilter = debounce((field, value, type) => {
  addFilter({ field, value, type });
}, 300);
```

### 3. Optimized Sorting
- Uses native JavaScript sort with custom comparators
- Handles numeric and string comparisons efficiently
- Multi-level sorting support

### 4. Efficient State Updates
- Zustand's selective re-renders
- Computed values updated only when dependencies change
- Minimal component re-renders

## 📊 Algorithmic Complexity

| Operation | Complexity | Notes |
|-----------|-----------|-------|
| Filter | O(n) | Linear scan through rows |
| Sort | O(n log n) | Native JavaScript sort |
| Group | O(n) | Single pass with Map |
| Render | O(k) | k = visible rows (~30) |
| Resize | O(1) | Direct state update |

## 🎨 Customization

### Styling
Modify `src/components/DataGrid.css` to customize appearance:
- Grid colors and borders
- Header styling
- Row hover effects
- Scrollbar appearance

### Filter Types
Add custom filter types in `src/utils/gridUtils.ts`:
```typescript
case 'customFilter':
  return customLogic(cellValue, filterValue);
```

## 🧪 Testing Large Datasets

Use the built-in data generator:
1. Enter row count (up to 500,000)
2. Click "Generate Data"
3. Test sorting, filtering, and grouping performance

## 📦 Dependencies

### Core
- **React 19.2.0**: UI framework
- **TypeScript 5.9.3**: Type safety
- **Vite 7.2.4**: Build tool

### Data Grid
- **Zustand 5.0.3**: State management
- **react-window 1.8.10**: Virtualization

## 🔧 Development

### Project Structure
```
client-data-grid/
├── .github/
│   └── copilot-instructions.md
├── src/
│   ├── components/
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Build Scripts
```json
{
  "dev": "vite",                    // Development server
  "build": "tsc -b && vite build",  // Production build
  "preview": "vite preview",        // Preview build
  "lint": "eslint ."                // Lint code
}
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🎓 Learning Outcomes

This project demonstrates:
- **Algorithmic Thinking**: Efficient sorting, filtering, and grouping algorithms
- **DOM Performance**: Virtualization and optimization techniques
- **Component Architecture**: Modular, reusable component design
- **State Management**: Zustand patterns and best practices
- **TypeScript**: Advanced type definitions and interfaces
- **React Performance**: Memoization, debouncing, and optimization

## 🚀 Future Enhancements

Potential features to add:
- [ ] Row selection with checkboxes
- [ ] Multi-column sorting
- [ ] Export to CSV/Excel
- [ ] Column reordering (drag & drop)
- [ ] Inline editing
- [ ] Pagination mode
- [ ] Custom cell editors
- [ ] Frozen columns
- [ ] Row pinning
- [ ] Context menu

## 📧 Contact

For questions or feedback, please open an issue on the repository.

---

Built with ❤️ using React, TypeScript, and Zustand
