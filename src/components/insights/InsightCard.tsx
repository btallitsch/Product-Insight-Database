import React from 'react';
import { Insight } from '@/types/insight';
import { Badge } from '@/components/ui/Badge';
import { truncate, formatRelativeDate, formatSource } from '@/utils/formatters';

interface InsightCardProps {
  insight: Insight;
  onClick: (id: string) => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, onClick }) => {
  const primaryEvidence = insight.evidence[0];
  const evidenceSummary = primaryEvidence
    ? `${primaryEvidence.count ? `${primaryEvidence.count}× ` : ''}${formatSource(primaryEvidence.sourceType)}`
    : null;

  return (
    <article
      className={`insight-card insight-card--${insight.confidence}`}
      onClick={() => onClick(insight.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(insight.id)}
      aria-label={`Insight: ${insight.title}`}
    >
      <div className="insight-card__confidence-bar" />

      <div className="insight-card__header">
        <div className="insight-card__badges">
          <Badge variant="category" value={insight.category} />
          <Badge variant="confidence" value={insight.confidence} />
        </div>
        <span className="insight-card__date">{formatRelativeDate(insight.createdAt)}</span>
      </div>

      <h3 className="insight-card__title">{insight.title}</h3>

      <p className="insight-card__observation">
        {truncate(insight.observation, 160)}
      </p>

      {primaryEvidence && (
        <div className="insight-card__evidence">
          <span className="insight-card__evidence-label">Evidence</span>
          <span className="insight-card__evidence-summary">{evidenceSummary}</span>
          {insight.evidence.length > 1 && (
            <span className="insight-card__evidence-more">
              +{insight.evidence.length - 1} more
            </span>
          )}
        </div>
      )}

      {insight.tags.length > 0 && (
        <div className="insight-card__tags">
          {insight.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="tag" value={tag} size="sm" />
          ))}
          {insight.tags.length > 4 && (
            <span className="insight-card__tags-more">+{insight.tags.length - 4}</span>
          )}
        </div>
      )}

      {insight.author && (
        <div className="insight-card__footer">
          <span className="insight-card__author">{insight.author}</span>
        </div>
      )}
    </article>
  );
};
