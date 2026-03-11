import React from 'react';
import { Insight, ConfidenceLevel, InsightCategory } from '@/types/insight';
import { formatCategory, formatConfidence } from '@/utils/formatters';

interface SidebarProps {
  insights: Insight[];
}

interface StatGroup {
  label: string;
  items: { name: string; count: number; key: string }[];
}

function buildStats(insights: Insight[]): StatGroup[] {
  const byConfidence: Record<string, number> = {};
  const byCategory: Record<string, number> = {};

  for (const insight of insights) {
    byConfidence[insight.confidence] = (byConfidence[insight.confidence] ?? 0) + 1;
    byCategory[insight.category] = (byCategory[insight.category] ?? 0) + 1;
  }

  const confidenceOrder: ConfidenceLevel[] = ['validated', 'high', 'medium', 'low'];
  const topCategories = Object.entries(byCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return [
    {
      label: 'By Confidence',
      items: confidenceOrder
        .filter((c) => byConfidence[c])
        .map((c) => ({
          name: formatConfidence(c),
          count: byConfidence[c],
          key: c,
        })),
    },
    {
      label: 'Top Categories',
      items: topCategories.map(([cat, count]) => ({
        name: formatCategory(cat as InsightCategory),
        count,
        key: cat,
      })),
    },
  ];
}

export const Sidebar: React.FC<SidebarProps> = ({ insights }) => {
  const stats = buildStats(insights);
  const totalEvidence = insights.reduce((sum, i) => sum + i.evidence.length, 0);
  const validatedCount = insights.filter((i) => i.confidence === 'validated').length;

  return (
    <aside className="sidebar">
      <div className="sidebar__section">
        <div className="sidebar__kpi-grid">
          <div className="sidebar__kpi">
            <span className="sidebar__kpi-value">{insights.length}</span>
            <span className="sidebar__kpi-label">Total Insights</span>
          </div>
          <div className="sidebar__kpi">
            <span className="sidebar__kpi-value sidebar__kpi-value--accent">{validatedCount}</span>
            <span className="sidebar__kpi-label">Validated</span>
          </div>
          <div className="sidebar__kpi">
            <span className="sidebar__kpi-value">{totalEvidence}</span>
            <span className="sidebar__kpi-label">Evidence Items</span>
          </div>
        </div>
      </div>

      {stats.map((group) => (
        <div key={group.label} className="sidebar__section">
          <h3 className="sidebar__section-title">{group.label}</h3>
          <ul className="sidebar__stat-list">
            {group.items.map((item) => (
              <li key={item.key} className="sidebar__stat-item">
                <span className="sidebar__stat-name">{item.name}</span>
                <span className="sidebar__stat-bar-wrap">
                  <span
                    className="sidebar__stat-bar"
                    style={{
                      width: `${Math.round((item.count / insights.length) * 100)}%`,
                    }}
                  />
                </span>
                <span className="sidebar__stat-count">{item.count}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="sidebar__section sidebar__section--footer">
        <p className="sidebar__tagline">
          "Capture what you learn before the next sprint erases it."
        </p>
      </div>
    </aside>
  );
};
