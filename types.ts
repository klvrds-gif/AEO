
export enum ViewMode {
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD'
}

export type DashboardSection = 
  | 'Overview' 
  | 'EngineInsights' 
  | 'PromptVolumes' 
  | 'AgentAnalytics'
  | 'Shopping'
  | 'Opportunities' 
  | 'Content' 
  | 'Workflows'
  | 'BrandHub'
  | 'CustomReports'
  | 'Settings';

export type ContentTab = 'GenerateContent' | 'Tools';
export type EditorTab = 'ContentBrief' | 'FinalDraft';

export interface OnboardingData {
  website: string;
  brandInfo: string;
  region: string;
  language: string;
  themes: string[];
  plan: 'Starter' | 'Growth';
}
