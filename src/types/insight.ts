// ─── Enums ───────────────────────────────────────────────────────────────────

export type InsightSource =
  | 'customer_interview'
  | 'analytics'
  | 'support_ticket'
  | 'survey'
  | 'sales_call'
  | 'user_testing'
  | 'nps_feedback'
  | 'other';

export type ConfidenceLevel = 'low' | 'medium' | 'high' | 'validated';

export type InsightCategory =
  | 'onboarding'
  | 'retention'
  | 'acquisition'
  | 'feature_request'
  | 'pain_point'
  | 'usability'
  | 'performance'
  | 'pricing'
  | 'other';

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface Evidence {
  id: string;
  description: string;
  sourceType: InsightSource;
  count?: number; // e.g. "12 customer interviews"
  date: string;
  link?: string;
}

export interface Insight {
  id: string;
  title: string;
  observation: string;
  category: InsightCategory;
  confidence: ConfidenceLevel;
  evidence: Evidence[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  author?: string;
}

// ─── Form / UI State ──────────────────────────────────────────────────────────

export interface InsightFormData {
  title: string;
  observation: string;
  category: InsightCategory;
  confidence: ConfidenceLevel;
  evidenceDescription: string;
  evidenceSourceType: InsightSource;
  evidenceCount: string;
  evidenceDate: string;
  evidenceLink: string;
  tags: string;
  author: string;
}

export interface FilterState {
  search: string;
  category: InsightCategory | 'all';
  confidence: ConfidenceLevel | 'all';
  source: InsightSource | 'all';
  sortBy: 'newest' | 'oldest' | 'confidence' | 'title';
}

// ─── Display Helpers ──────────────────────────────────────────────────────────

export const SOURCE_LABELS: Record<InsightSource, string> = {
  customer_interview: 'Customer Interview',
  analytics: 'Analytics',
  support_ticket: 'Support Ticket',
  survey: 'Survey',
  sales_call: 'Sales Call',
  user_testing: 'User Testing',
  nps_feedback: 'NPS Feedback',
  other: 'Other',
};

export const CATEGORY_LABELS: Record<InsightCategory, string> = {
  onboarding: 'Onboarding',
  retention: 'Retention',
  acquisition: 'Acquisition',
  feature_request: 'Feature Request',
  pain_point: 'Pain Point',
  usability: 'Usability',
  performance: 'Performance',
  pricing: 'Pricing',
  other: 'Other',
};

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  validated: 'Validated',
};
