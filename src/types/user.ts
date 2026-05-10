export type Gender = "male" | "female";
export type Goal = "lose" | "maintain" | "gain";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";

export interface UserProfile {
  name: string;
  gender: Gender;
  age: number;
  heightCm: number;
  weightKg: number;
  goal: Goal;
  activityLevel: ActivityLevel;
}

export interface MacroTargets {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface TrackedFood {
  barcode: string;
  productName: string;
  brand: string;
  imageUrl: string | null;
  servingGrams: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  addedAt: string;
}

export interface DailyLog {
  date: string;
  foods: TrackedFood[];
}
