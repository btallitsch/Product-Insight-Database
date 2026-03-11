import React from 'react';
import { ConfidenceLevel, InsightCategory, InsightSource } from '@/types/insight';
import {
  formatConfidence,
  formatCategory,
  formatSource,
} from '@/utils/formatters';

type BadgeVariant = 'confidence' | 'category' | 'source' | 'tag';

interface BadgeProps {
  variant: BadgeVariant;
  value: ConfidenceLevel | InsightCategory | InsightSource | string;
  size?: 'sm' | 'md';
}

function getConfidenceColor(level: ConfidenceLevel): string {
  const colors: Record<ConfidenceLevel, string> = {
    low: 'badge--confidence-low',
    medium: 'badge--confidence-medium',
    high: 'badge--confidence-high',
    validated: 'badge--confidence-validated',
  };
  return colors[level];
}

export const Badge: React.FC<BadgeProps> = ({ variant, value, size = 'sm' }) => {
  let label = '';
  let colorClass = '';

  switch (variant) {
    case 'confidence':
      label = formatConfidence(value as ConfidenceLevel);
      colorClass = getConfidenceColor(value as ConfidenceLevel);
      break;
    case 'category':
      label = formatCategory(value as InsightCategory);
      colorClass = 'badge--category';
      break;
    case 'source':
      label = formatSource(value as InsightSource);
      colorClass = 'badge--source';
      break;
    case 'tag':
      label = `#${value}`;
      colorClass = 'badge--tag';
      break;
  }

  return (
    <span className={`badge badge--${size} ${colorClass}`}>{label}</span>
  );
};
