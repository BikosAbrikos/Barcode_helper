import { UserProfile, MacroTargets, Goal, ActivityLevel } from "@/types/user";

const ACTIVITY_MULTIPLIER: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

function calculateBMR(profile: UserProfile): number {
  if (profile.gender === "male") {
    return 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age + 5;
  }
  return 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age - 161;
}

function calculateTDEE(profile: UserProfile): number {
  return calculateBMR(profile) * ACTIVITY_MULTIPLIER[profile.activityLevel];
}

const CALORIE_ADJUSTMENT: Record<Goal, number> = {
  lose: -500,
  maintain: 0,
  gain: 400,
};

const MACRO_SPLIT: Record<Goal, { proteinPerKg: number; fatPercent: number }> = {
  lose: { proteinPerKg: 2.2, fatPercent: 0.25 },
  maintain: { proteinPerKg: 1.8, fatPercent: 0.3 },
  gain: { proteinPerKg: 2.0, fatPercent: 0.25 },
};

export function calculateMacroTargets(profile: UserProfile): MacroTargets {
  const tdee = calculateTDEE(profile);
  const calories = Math.round(tdee + CALORIE_ADJUSTMENT[profile.goal]);
  const split = MACRO_SPLIT[profile.goal];

  const protein = Math.round(split.proteinPerKg * profile.weightKg);
  const fat = Math.round((calories * split.fatPercent) / 9);
  const proteinCalories = protein * 4;
  const fatCalories = fat * 9;
  const carbs = Math.round((calories - proteinCalories - fatCalories) / 4);

  return { calories, protein, fat, carbs };
}

export function calculateBMI(heightCm: number, weightKg: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}
