import {
  ConfidenceLevel,
  InsightCategory,
  InsightSource,
  CATEGORY_LABELS,
  SOURCE_LABELS,
  CONFIDENCE_LABELS,
} from '@/types/insight';

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}

export function formatRelativeDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export function formatCategory(cat: InsightCategory): string {
  return CATEGORY_LABELS[cat] ?? cat;
}

export function formatSource(src: InsightSource): string {
  return SOURCE_LABELS[src] ?? src;
}

export function formatConfidence(level: ConfidenceLevel): string {
  return CONFIDENCE_LABELS[level] ?? level;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

export function confidenceOrder(level: ConfidenceLevel): number {
  const order: Record<ConfidenceLevel, number> = {
    low: 1,
    medium: 2,
    high: 3,
    validated: 4,
  };
  return order[level] ?? 0;
}
