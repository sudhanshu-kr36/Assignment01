import React, { useState, useMemo, useCallback } from 'react';
import './DataTable.css';

export type SortDirection = 'asc' | 'desc' | null;

export interface Column<T = any> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T = any> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  empty?: {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
  };
  searchable?: boolean;
  searchPlaceholder?: string;
  pagination?: {
    pageSize?: number;
    showSizeChanger?: boolean;
    showTotal?: boolean;
  };
  className?: string;
  rowKey?: keyof T | ((record: T) => string | number);
  onRowClick?: (record: T, index: number) => void;
  maxHeight?: string | number;
}

export const DataTable = <T extends Record<string, any>>({
  columns,
  data,
  loading = false,
  empty = {
    title: 'No Data',
    description: 'No data available to display',
    icon: '📊'
  },
  searchable = true,
  searchPlaceholder = 'Search...',
  pagination = {
    pageSize: 10,
    showSizeChanger: true,
    showTotal: true
  },
  className = '',
  rowKey = 'id',
  onRowClick,
  maxHeight,
}: DataTableProps<T>) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: SortDirection;
  }>({ key: '', direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(pagination.pageSize || 10);

  // Get row key
  const getRowKey = useCallback((record: T, index: number): string => {
    if (typeof rowKey === 'function') {
      return String(rowKey(record));
    }
    return String(record[rowKey] || index);
  }, [rowKey]);

  // Filter data based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    
    return data.filter((record) => {
      return columns.some((column) => {
        const dataIndex = column.dataIndex || column.key;
        const value = record[dataIndex];
        
        if (value === null || value === undefined) return false;
        
        return String(value)
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      });
    });
  }, [data, searchQuery, columns]);

  // Sort filtered data
  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) {
      return filteredData;
    }

    const sortedArray = [...filteredData].sort((a, b) => {
      const column = columns.find(col => col.key === sortConfig.key);
      const dataIndex = column?.dataIndex || sortConfig.key;
      
      const aValue = a[dataIndex];
      const bValue = b[dataIndex];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      const aString = String(aValue).toLowerCase();
      const bString = String(bValue).toLowerCase();

      if (sortConfig.direction === 'asc') {
        return aString.localeCompare(bString);
      } else {
        return bString.localeCompare(aString);
      }
    });

    return sortedArray;
  }, [filteredData, sortConfig, columns]);

  // Paginate sorted data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedData.slice(startIndex, endIndex);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  // Handle sorting
  const handleSort = (columnKey: string) => {
    const column = columns.find(col => col.key === columnKey);
    if (!column?.sortable) return;

    setSortConfig(prevConfig => {
      if (prevConfig.key === columnKey) {
        const nextDirection: SortDirection = 
          prevConfig.direction === 'asc' ? 'desc' : 
          prevConfig.direction === 'desc' ? null : 'asc';
        return { key: nextDirection ? columnKey : '', direction: nextDirection };
      }
      return { key: columnKey, direction: 'asc' };
    });
    
    setCurrentPage(1); // Reset to first page when sorting
  };

  // Handle search
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Handle page size change
  const handlePageSizeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newPageSize = parseInt(event.target.value);
    setPageSize(newPageSize);
    setCurrentPage(1);
  };

  // Render cell content
  const renderCell = (column: Column<T>, record: T, rowIndex: number) => {
    if (column.render) {
      const dataIndex = column.dataIndex || column.key;
      return column.render(record[dataIndex], record, rowIndex);
    }
    
    const dataIndex = column.dataIndex || column.key;
    const value = record[dataIndex];
    
    if (value === null || value === undefined) {
      return <span className="data-table__cell-empty">—</span>;
    }
    
    return String(value);
  };

  // Get sort icon
  const getSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <span className="data-table__sort-icon">⇅</span>;
    }
    
    switch (sortConfig.direction) {
      case 'asc':
        return <span className="data-table__sort-icon data-table__sort-icon--asc">↑</span>;
      case 'desc':
        return <span className="data-table__sort-icon data-table__sort-icon--desc">↓</span>;
      default:
        return <span className="data-table__sort-icon">⇅</span>;
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  const containerClasses = [
    'data-table',
    loading && 'data-table--loading',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {/* Search Bar */}
      {searchable && (
        <div className="data-table__header">
          <div className="data-table__search">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder={searchPlaceholder}
              className="data-table__search-input"
            />
            <span className="data-table__search-icon">🔍</span>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div 
        className="data-table__container"
        style={{ maxHeight: maxHeight || 'none' }}
      >
        {loading ? (
          <div className="data-table__loading">
            <div className="data-table__spinner"></div>
            <p>Loading data...</p>
          </div>
        ) : sortedData.length === 0 ? (
          <div className="data-table__empty">
            <div className="data-table__empty-icon">
              {empty.icon}
            </div>
            <h3 className="data-table__empty-title">{empty.title}</h3>
            <p className="data-table__empty-description">{empty.description}</p>
          </div>
        ) : (
          <table className="data-table__table">
            <thead className="data-table__head">
              <tr className="data-table__row data-table__row--head">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={`data-table__cell data-table__cell--head ${
                      column.sortable ? 'data-table__cell--sortable' : ''
                    } data-table__cell--${column.align || 'left'}`}
                    style={{ width: column.width }}
                    onClick={() => column.sortable && handleSort(column.key)}
                    tabIndex={column.sortable ? 0 : -1}
                    role={column.sortable ? 'button' : undefined}
                    aria-sort={
                      sortConfig.key === column.key 
                        ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending')
                        : 'none'
                    }
                    onKeyDown={(e) => {
                      if (column.sortable && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleSort(column.key);
                      }
                    }}
                  >
                    <div className="data-table__cell-content">
                      <span>{column.title}</span>
                      {column.sortable && getSortIcon(column.key)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="data-table__body">
              {paginatedData.map((record, index) => (
                <tr
                  key={getRowKey(record, index)}
                  className={`data-table__row data-table__row--body ${
                    onRowClick ? 'data-table__row--clickable' : ''
                  }`}
                  onClick={() => onRowClick?.(record, index)}
                  tabIndex={onRowClick ? 0 : -1}
                  role={onRowClick ? 'button' : undefined}
                  onKeyDown={(e) => {
                    if (onRowClick && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onRowClick(record, index);
                    }
                  }}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`data-table__cell data-table__cell--body data-table__cell--${column.align || 'left'}`}
                    >
                      {renderCell(column, record, index)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {!loading && sortedData.length > 0 && pagination && (
        <div className="data-table__footer">
          <div className="data-table__pagination">
            {pagination.showTotal && (
              <div className="data-table__total">
                Showing {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} items
              </div>
            )}
            
            <div className="data-table__page-controls">
              <button
                className="data-table__page-btn"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                aria-label="Previous page"
              >
                ←
              </button>
              
              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  className={`data-table__page-btn ${
                    page === currentPage ? 'data-table__page-btn--active' : ''
                  }`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
              
              <button
                className="data-table__page-btn"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                aria-label="Next page"
              >
                →
              </button>
            </div>

            {pagination.showSizeChanger && (
              <div className="data-table__page-size">
                <label htmlFor="page-size-select">Show:</label>
                <select
                  id="page-size-select"
                  value={pageSize}
                  onChange={handlePageSizeChange}
                  className="data-table__page-size-select"
                >
                  {[5, 10, 20, 50].map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};