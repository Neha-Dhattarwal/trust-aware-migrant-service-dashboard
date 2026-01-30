
export interface ServiceMetric {
  category: string;
  count: number;
}

export interface MonthlyTrend {
  month: string;
  interactions: number;
}

export interface LanguageMetric {
  language: string;
  value: number;
}

export interface ServicePattern {
  id: string;
  demographicGroup: string;
  serviceCategory: string;
  primaryNeed: string;
  trend: 'increasing' | 'stable' | 'decreasing';
  confidenceScore: number;
}

export interface BiasMetric {
  language: string;
  accuracy: number;
  sentimentParity: number;
  falsePositives: number;
}

export enum Page {
  LANDING = 'landing',
  DASHBOARD = 'dashboard',
  ANALYTICS = 'analytics',
  TRUST = 'trust'
}
