import React from 'react';
import { Insight } from '@/types/insight';
import { InsightCard } from './InsightCard';

interface InsightListProps {
  insights: Insight[];
  onSelectInsight: (id: string) => void;
}

export const InsightList: React.FC<InsightListProps> = ({
  insights,
  onSelectInsight,
}) => {
  if (insights.length === 0) {
    return (
      <div className="insight-list--empty">
        <div className="insight-list__empty-icon">◈</div>
        <h3 className="insight-list__empty-title">No insights found</h3>
        <p className="insight-list__empty-text">
          Try adjusting your filters, or add a new insight to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="insight-list">
      {insights.map((insight) => (
        <InsightCard
          key={insight.id}
          insight={insight}
          onClick={onSelectInsight}
        />
      ))}
    </div>
  );
};
