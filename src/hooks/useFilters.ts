import { useState, useMemo, useCallback } from 'react';
import {
  Insight,
  FilterState,
  InsightCategory,
  InsightSource,
  ConfidenceLevel,
} from '@/types/insight';
import { confidenceOrder } from '@/utils/formatters';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'all',
  confidence: 'all',
  source: 'all',
  sortBy: 'newest',
};

interface UseFiltersReturn {
  filters: FilterState;
  filteredInsights: Insight[];
  setSearch: (value: string) => void;
  setCategory: (value: InsightCategory | 'all') => void;
  setConfidence: (value: ConfidenceLevel | 'all') => void;
  setSource: (value: InsightSource | 'all') => void;
  setSortBy: (value: FilterState['sortBy']) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

export function useFilters(insights: Insight[]): UseFiltersReturn {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const setSearch = useCallback((value: string) => {
    setFilters((f) => ({ ...f, search: value }));
  }, []);

  const setCategory = useCallback((value: InsightCategory | 'all') => {
    setFilters((f) => ({ ...f, category: value }));
  }, []);

  const setConfidence = useCallback((value: ConfidenceLevel | 'all') => {
    setFilters((f) => ({ ...f, confidence: value }));
  }, []);

  const setSource = useCallback((value: InsightSource | 'all') => {
    setFilters((f) => ({ ...f, source: value }));
  }, []);

  const setSortBy = useCallback((value: FilterState['sortBy']) => {
    setFilters((f) => ({ ...f, sortBy: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const filteredInsights = useMemo(() => {
    let result = [...insights];

    // Text search across title, observation, and tags
    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(query) ||
          i.observation.toLowerCase().includes(query) ||
          i.tags.some((t) => t.includes(query)) ||
          i.evidence.some((e) => e.description.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter((i) => i.category === filters.category);
    }

    // Confidence filter
    if (filters.confidence !== 'all') {
      result = result.filter((i) => i.confidence === filters.confidence);
    }

    // Source filter — checks if any evidence matches
    if (filters.source !== 'all') {
      result = result.filter((i) =>
        i.evidence.some((e) => e.sourceType === filters.source)
      );
    }

    // Sorting
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'confidence':
          return confidenceOrder(b.confidence) - confidenceOrder(a.confidence);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    return result;
  }, [insights, filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'all') count++;
    if (filters.confidence !== 'all') count++;
    if (filters.source !== 'all') count++;
    return count;
  }, [filters]);

  return {
    filters,
    filteredInsights,
    setSearch,
    setCategory,
    setConfidence,
    setSource,
    setSortBy,
    resetFilters,
    activeFilterCount,
  };
}
