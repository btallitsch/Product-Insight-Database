import React from 'react';
import {
  FilterState,
  InsightCategory,
  InsightSource,
  ConfidenceLevel,
  CATEGORY_LABELS,
  SOURCE_LABELS,
  CONFIDENCE_LABELS,
} from '@/types/insight';
import { Button } from '@/components/ui/Button';

interface FilterBarProps {
  filters: FilterState;
  activeFilterCount: number;
  onSearch: (value: string) => void;
  onCategory: (value: InsightCategory | 'all') => void;
  onConfidence: (value: ConfidenceLevel | 'all') => void;
  onSource: (value: InsightSource | 'all') => void;
  onSortBy: (value: FilterState['sortBy']) => void;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  activeFilterCount,
  onSearch,
  onCategory,
  onConfidence,
  onSource,
  onSortBy,
  onReset,
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <span className="filter-bar__search-icon">⌕</span>
        <input
          type="text"
          className="filter-bar__search-input"
          placeholder="Search insights, evidence, tags…"
          value={filters.search}
          onChange={(e) => onSearch(e.target.value)}
        />
        {filters.search && (
          <button className="filter-bar__clear-search" onClick={() => onSearch('')}>
            ✕
          </button>
        )}
      </div>

      <div className="filter-bar__controls">
        <select
          className="filter-bar__select"
          value={filters.category}
          onChange={(e) => onCategory(e.target.value as InsightCategory | 'all')}
        >
          <option value="all">All Categories</option>
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="filter-bar__select"
          value={filters.confidence}
          onChange={(e) => onConfidence(e.target.value as ConfidenceLevel | 'all')}
        >
          <option value="all">All Confidence</option>
          {Object.entries(CONFIDENCE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="filter-bar__select"
          value={filters.source}
          onChange={(e) => onSource(e.target.value as InsightSource | 'all')}
        >
          <option value="all">All Sources</option>
          {Object.entries(SOURCE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          className="filter-bar__select"
          value={filters.sortBy}
          onChange={(e) => onSortBy(e.target.value as FilterState['sortBy'])}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="confidence">Highest Confidence</option>
          <option value="title">A → Z</option>
        </select>

        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''}
          </Button>
        )}
      </div>
    </div>
  );
};
