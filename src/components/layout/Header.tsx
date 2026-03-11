import React from 'react';
import { Button } from '@/components/ui/Button';

interface HeaderProps {
  totalCount: number;
  filteredCount: number;
  onAddInsight: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalCount,
  filteredCount,
  onAddInsight,
}) => {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">
          <span className="header__logo-icon">◈</span>
        </div>
        <div className="header__title-group">
          <h1 className="header__title">Product Insight Database</h1>
          <p className="header__subtitle">
            Structured knowledge for better product decisions
          </p>
        </div>
      </div>
      <div className="header__actions">
        <div className="header__count">
          <span className="header__count-num">{filteredCount}</span>
          <span className="header__count-label">
            {filteredCount === totalCount
              ? 'insights'
              : `of ${totalCount} insights`}
          </span>
        </div>
        <Button variant="primary" size="md" onClick={onAddInsight}>
          + New Insight
        </Button>
      </div>
    </header>
  );
};
