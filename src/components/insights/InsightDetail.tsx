import React from 'react';
import { Insight } from '@/types/insight';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate, formatSource } from '@/utils/formatters';

interface InsightDetailProps {
  insight: Insight;
  onEdit: () => void;
  onDelete: () => void;
}

export const InsightDetail: React.FC<InsightDetailProps> = ({
  insight,
  onEdit,
  onDelete,
}) => {
  const handleDelete = () => {
    if (window.confirm(`Delete "${insight.title}"? This cannot be undone.`)) {
      onDelete();
    }
  };

  return (
    <div className="insight-detail">
      {/* Meta row */}
      <div className="insight-detail__meta">
        <Badge variant="category" value={insight.category} size="md" />
        <Badge variant="confidence" value={insight.confidence} size="md" />
        {insight.author && (
          <span className="insight-detail__author">by {insight.author}</span>
        )}
        <span className="insight-detail__date">
          Added {formatDate(insight.createdAt)}
          {insight.updatedAt !== insight.createdAt &&
            ` · Updated ${formatDate(insight.updatedAt)}`}
        </span>
      </div>

      {/* Observation */}
      <section className="insight-detail__section">
        <h3 className="insight-detail__section-title">
          <span className="insight-detail__section-icon">◉</span> Observation
        </h3>
        <p className="insight-detail__observation">{insight.observation}</p>
      </section>

      {/* Evidence */}
      <section className="insight-detail__section">
        <h3 className="insight-detail__section-title">
          <span className="insight-detail__section-icon">◎</span> Supporting Evidence
        </h3>
        <div className="insight-detail__evidence-list">
          {insight.evidence.map((ev) => (
            <div key={ev.id} className="insight-detail__evidence-item">
              <div className="insight-detail__evidence-header">
                <Badge variant="source" value={ev.sourceType} size="sm" />
                {ev.count && (
                  <span className="insight-detail__evidence-count">
                    {ev.count} data points
                  </span>
                )}
                <span className="insight-detail__evidence-date">
                  {formatDate(ev.date)}
                </span>
              </div>
              <p className="insight-detail__evidence-text">{ev.description}</p>
              {ev.link && (
                <a
                  href={ev.link}
                  className="insight-detail__evidence-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tags */}
      {insight.tags.length > 0 && (
        <section className="insight-detail__section">
          <h3 className="insight-detail__section-title">
            <span className="insight-detail__section-icon">◇</span> Tags
          </h3>
          <div className="insight-detail__tags">
            {insight.tags.map((tag) => (
              <Badge key={tag} variant="tag" value={tag} size="md" />
            ))}
          </div>
        </section>
      )}

      {/* Actions */}
      <div className="insight-detail__actions">
        <Button variant="primary" size="md" onClick={onEdit}>
          Edit Insight
        </Button>
        <Button variant="danger" size="md" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
};
