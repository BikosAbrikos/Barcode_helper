import { DailyLog, TrackedFood } from "@/types/user";

const STORAGE_KEY = "daily-logs";

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getAllLogs(): Record<string, DailyLog> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLogs(logs: Record<string, DailyLog>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function getTodayLog(): DailyLog {
  const logs = getAllLogs();
  const key = todayKey();
  return logs[key] || { date: key, foods: [] };
}

export function addFoodToToday(food: TrackedFood): void {
  const logs = getAllLogs();
  const key = todayKey();
  if (!logs[key]) {
    logs[key] = { date: key, foods: [] };
  }
  logs[key].foods.push(food);
  saveLogs(logs);
}

export function removeFoodFromToday(index: number): void {
  const logs = getAllLogs();
  const key = todayKey();
  if (logs[key]) {
    logs[key].foods.splice(index, 1);
    saveLogs(logs);
  }
}

export function getTodayTotals(): { calories: number; protein: number; fat: number; carbs: number } {
  const log = getTodayLog();
  return log.foods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.calories,
      protein: acc.protein + food.protein,
      fat: acc.fat + food.fat,
      carbs: acc.carbs + food.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  );
}
