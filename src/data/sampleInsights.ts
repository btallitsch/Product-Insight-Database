import { Insight } from '@/types/insight';

export const SAMPLE_INSIGHTS: Insight[] = [
  {
    id: '1',
    title: 'Onboarding abandonment at 2-minute mark',
    observation:
      'Users abandon onboarding when setup takes longer than 2 minutes. Drop-off is most severe between steps 3 and 4, where we ask for billing info before value is demonstrated.',
    category: 'onboarding',
    confidence: 'validated',
    evidence: [
      {
        id: 'e1',
        description:
          'Interviewed users who dropped off during onboarding. All 12 cited time-to-value as primary reason for leaving.',
        sourceType: 'customer_interview',
        count: 12,
        date: '2024-11-15',
      },
      {
        id: 'e2',
        description:
          'Analytics funnel shows 68% drop-off between step 3 and step 4. Median session time at abandonment: 1m 52s.',
        sourceType: 'analytics',
        date: '2024-11-10',
      },
    ],
    tags: ['onboarding', 'drop-off', 'billing', 'time-to-value'],
    createdAt: '2024-11-16T09:00:00Z',
    updatedAt: '2024-11-20T14:30:00Z',
    author: 'Sarah Chen',
  },
  {
    id: '2',
    title: 'Power users rely on keyboard shortcuts that don\'t exist yet',
    observation:
      'Advanced users are attempting keyboard shortcuts (Cmd+K, Cmd+/, Ctrl+Shift+F) that the product doesn\'t support. This causes repeated friction and contributes to churn among this high-value segment.',
    category: 'feature_request',
    confidence: 'high',
    evidence: [
      {
        id: 'e3',
        description:
          '34 support tickets in 90 days specifically requesting keyboard navigation. Disproportionately from enterprise accounts.',
        sourceType: 'support_ticket',
        count: 34,
        date: '2024-10-01',
      },
      {
        id: 'e4',
        description:
          'NPS detractor comments: 5 out of 12 detractors in Q3 mentioned lack of keyboard shortcuts as top frustration.',
        sourceType: 'nps_feedback',
        count: 5,
        date: '2024-09-30',
      },
    ],
    tags: ['keyboard', 'power-users', 'enterprise', 'accessibility'],
    createdAt: '2024-10-05T11:00:00Z',
    updatedAt: '2024-10-18T09:00:00Z',
    author: 'Marcus Webb',
  },
  {
    id: '3',
    title: 'Mobile dashboard unusable for field teams',
    observation:
      'Sales and field service teams cannot effectively use the mobile dashboard. Small tap targets, dense data tables, and slow load times on cellular data are the primary blockers.',
    category: 'usability',
    confidence: 'high',
    evidence: [
      {
        id: 'e5',
        description:
          'Usability test with 6 field reps: avg task completion rate on mobile was 41% vs 94% on desktop for the same tasks.',
        sourceType: 'user_testing',
        count: 6,
        date: '2024-12-02',
      },
      {
        id: 'e6',
        description:
          'Mobile session duration averages 48 seconds before switching to desktop or giving up. Desktop avg is 8m 12s.',
        sourceType: 'analytics',
        date: '2024-12-01',
      },
    ],
    tags: ['mobile', 'usability', 'field-teams', 'performance'],
    createdAt: '2024-12-03T10:00:00Z',
    updatedAt: '2024-12-10T16:00:00Z',
    author: 'Priya Nair',
  },
  {
    id: '4',
    title: 'Pricing page clarity drives conversion hesitation',
    observation:
      'Prospects spend disproportionate time on the pricing page and frequently ask sales reps to clarify what\'s included in each tier. The feature comparison table is not doing its job.',
    category: 'pricing',
    confidence: 'medium',
    evidence: [
      {
        id: 'e7',
        description:
          '8 discovery calls where pricing confusion was raised unprompted. Common question: "Does the Pro plan include the API?"',
        sourceType: 'sales_call',
        count: 8,
        date: '2024-11-28',
      },
    ],
    tags: ['pricing', 'conversion', 'clarity', 'sales'],
    createdAt: '2024-11-29T08:00:00Z',
    updatedAt: '2024-11-29T08:00:00Z',
    author: 'Tom Eriksen',
  },
  {
    id: '5',
    title: 'Users don\'t discover bulk actions until week 3',
    observation:
      'The bulk action feature exists but is consistently "discovered" only after weeks of manual, one-by-one operations. When users find it, they express frustration that it wasn\'t more visible.',
    category: 'usability',
    confidence: 'medium',
    evidence: [
      {
        id: 'e8',
        description:
          'Survey of 45 active users: 78% said they discovered bulk actions "by accident" or "from another user". Median time to discovery: 19 days.',
        sourceType: 'survey',
        count: 45,
        date: '2024-10-15',
      },
    ],
    tags: ['discoverability', 'bulk-actions', 'ux', 'feature-adoption'],
    createdAt: '2024-10-16T13:00:00Z',
    updatedAt: '2024-10-22T11:00:00Z',
    author: 'Sarah Chen',
  },
  {
    id: '6',
    title: 'Reporting export is a top retention driver for enterprise',
    observation:
      'Enterprise customers who use the CSV/PDF export feature have 2.3x higher retention at 12 months. This feature is rarely highlighted in onboarding or marketing.',
    category: 'retention',
    confidence: 'validated',
    evidence: [
      {
        id: 'e9',
        description:
          'Cohort analysis across 200+ enterprise accounts: 12-month retention 87% for export users vs 38% for non-export users.',
        sourceType: 'analytics',
        date: '2024-09-01',
      },
      {
        id: 'e10',
        description:
          '5 QBRs where customers explicitly cited reporting exports as justification for renewal.',
        sourceType: 'sales_call',
        count: 5,
        date: '2024-09-15',
      },
    ],
    tags: ['retention', 'enterprise', 'exports', 'reporting', 'high-impact'],
    createdAt: '2024-09-20T09:00:00Z',
    updatedAt: '2024-10-01T12:00:00Z',
    author: 'Marcus Webb',
  },
];
