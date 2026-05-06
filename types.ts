export interface ScoringOption {
  label: string;
  points: number;
  description?: string;
}

export interface ScoringCriterion {
  id: string;
  title: string;
  icon: string;
  helperNote: string;
  options: ScoringOption[];
}

export type SeverityLevel = 'none' | 'mild' | 'moderate' | 'severe';

export interface SeverityInfo {
  level: SeverityLevel;
  label: string;
  range: string;
  color: string;
  bgClass: string;
  recommendations: string[];
}

export interface RedFlag {
  id: string;
  label: string;
  description: string;
}

export interface AssessmentRecord {
  timestamp: number;
  score: number;
  severity: SeverityLevel;
  selections: Record<string, number>;
}
