export type Verdict = "Excellent" | "Good" | "Moderate" | "Poor" | "Avoid";
export type Severity = "low" | "medium" | "high";
export type HalalStatus = "halal" | "haram" | "doubtful" | "unknown";

export interface FlaggedIngredient {
  name: string;
  severity: Severity;
  reason: string;
}

export interface HalalInfo {
  status: HalalStatus;
  reason: string;
  flaggedIngredients: string[];
}

export interface HealthAnalysis {
  healthScore: number;
  verdict: Verdict;
  cleanlinessPercent: number;
  summary: string;
  flaggedIngredients: FlaggedIngredient[];
  positives: string[];
  allergenWarnings: string[];
  halalInfo: HalalInfo;
  reviewInsights: string[];
}
