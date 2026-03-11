import { Insight } from '@/types/insight';
import { SAMPLE_INSIGHTS } from '@/data/sampleInsights';

const STORAGE_KEY = 'product_insight_db_v1';

export function loadInsights(): Insight[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with sample data on first load
      saveInsights(SAMPLE_INSIGHTS);
      return SAMPLE_INSIGHTS;
    }
    return JSON.parse(raw) as Insight[];
  } catch {
    return SAMPLE_INSIGHTS;
  }
}

export function saveInsights(insights: Insight[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(insights));
  } catch {
    console.error('Failed to persist insights to localStorage');
  }
}

export function clearInsights(): void {
  localStorage.removeItem(STORAGE_KEY);
}
