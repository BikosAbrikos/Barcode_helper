export type Verdict = "Safe" | "Moderate" | "Avoid";
export type Severity = "low" | "medium" | "high";

export interface FlaggedIngredient {
  name: string;
  severity: Severity;
  reason: string;
}

export interface HealthAnalysis {
  healthScore: number;
  verdict: Verdict;
  cleanlinessPercent: number;
  summary: string;
  flaggedIngredients: FlaggedIngredient[];
  positives: string[];
  allergenWarnings: string[];
}
