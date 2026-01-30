
import { ServiceMetric, MonthlyTrend, LanguageMetric, ServicePattern, BiasMetric } from './types';

export const SERVICE_CATEGORIES: ServiceMetric[] = [
  { category: 'Housing', count: 420 },
  { category: 'Healthcare', count: 350 },
  { category: 'Employment', count: 280 },
  { category: 'Education', count: 210 },
  { category: 'Legal Aid', count: 140 },
];

export const MONTHLY_TRENDS: MonthlyTrend[] = [
  { month: 'Jan', interactions: 820 },
  { month: 'Feb', interactions: 950 },
  { month: 'Mar', interactions: 1100 },
  { month: 'Apr', interactions: 1050 },
  { month: 'May', interactions: 1300 },
  { month: 'Jun', interactions: 1450 },
];

export const LANGUAGE_DISTRIBUTION: LanguageMetric[] = [
  { language: 'Arabic', value: 35 },
  { language: 'Ukrainian', value: 25 },
  { language: 'Farsi', value: 15 },
  { language: 'English', value: 15 },
  { language: 'Other', value: 10 },
];

export const SERVICE_PATTERNS: ServicePattern[] = [
  { id: '1', demographicGroup: 'Families w/ Children', serviceCategory: 'Education', primaryNeed: 'School Enrollment', trend: 'increasing', confidenceScore: 0.94 },
  { id: '2', demographicGroup: 'Young Adults', serviceCategory: 'Employment', primaryNeed: 'Work Permits', trend: 'stable', confidenceScore: 0.88 },
  { id: '3', demographicGroup: 'Seniors', serviceCategory: 'Healthcare', primaryNeed: 'Geriatric Support', trend: 'increasing', confidenceScore: 0.91 },
  { id: '4', demographicGroup: 'Single Households', serviceCategory: 'Housing', primaryNeed: 'Rental Agreements', trend: 'decreasing', confidenceScore: 0.85 },
];

export const BIAS_AUDIT_DATA: BiasMetric[] = [
  { language: 'English', accuracy: 0.98, sentimentParity: 0.97, falsePositives: 0.01 },
  { language: 'Arabic', accuracy: 0.94, sentimentParity: 0.92, falsePositives: 0.03 },
  { language: 'Ukrainian', accuracy: 0.95, sentimentParity: 0.94, falsePositives: 0.02 },
  { language: 'Farsi', accuracy: 0.91, sentimentParity: 0.89, falsePositives: 0.05 },
];
