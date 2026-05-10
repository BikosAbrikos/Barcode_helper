"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MacroTargets } from "@/types/user";
import { getProfile } from "@/lib/profile";
import { calculateMacroTargets } from "@/lib/nutrition-calc";
import { getTodayLog, getTodayTotals, removeFoodFromToday } from "@/lib/tracker";
import { DailyLog } from "@/types/user";

function ProgressRing({ current, target, color, label, unit }: {
  current: number; target: number; color: string; label: string; unit: string;
}) {
  const percent = Math.min((current / target) * 100, 100);
  const over = current > target;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 36 36" className="w-full h-full">
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none" stroke="#e5e7eb" strokeWidth="3"
          />
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none" stroke={over ? "#ef4444" : color} strokeWidth="3"
            strokeDasharray={`${percent}, 100`}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold">{Math.round(current)}</span>
        </div>
      </div>
      <p className="text-sm font-semibold text-gray-700 mt-1">{label}</p>
      <p className="text-xs text-gray-500">{Math.round(current)}/{target}{unit}</p>
    </div>
  );
}

export default function TrackerPage() {
  const [targets, setTargets] = useState<MacroTargets | null>(null);
  const [log, setLog] = useState<DailyLog>({ date: "", foods: [] });
  const [totals, setTotals] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });

  useEffect(() => {
    const profile = getProfile();
    if (profile) {
      setTargets(calculateMacroTargets(profile));
    }
    setLog(getTodayLog());
    setTotals(getTodayTotals());
  }, []);

  const handleRemove = (index: number) => {
    removeFoodFromToday(index);
    setLog(getTodayLog());
    setTotals(getTodayTotals());
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white px-5 py-4 flex items-center gap-4">
        <Link href="/" className="text-2xl hover:opacity-80 min-w-[48px] min-h-[48px] flex items-center justify-center" aria-label="Back">
          ←
        </Link>
        <h1 className="text-xl font-bold">Daily Tracker</h1>
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full flex flex-col gap-5">
        <p className="text-lg text-gray-600 text-center">{today}</p>

        {!targets ? (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 text-center">
            <p className="text-lg text-amber-800 font-semibold mb-2">No profile set up yet</p>
            <Link href="/profile" className="text-green-600 text-lg font-semibold hover:underline">
              Set up your profile
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border-2 border-gray-100 p-5">
            <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Today&apos;s Progress</h3>
            <div className="flex justify-around">
              <ProgressRing current={totals.calories} target={targets.calories} color="#f97316" label="Calories" unit="" />
              <ProgressRing current={totals.protein} target={targets.protein} color="#3b82f6" label="Protein" unit="g" />
              <ProgressRing current={totals.fat} target={targets.fat} color="#eab308" label="Fat" unit="g" />
              <ProgressRing current={totals.carbs} target={targets.carbs} color="#a855f7" label="Carbs" unit="g" />
            </div>
          </div>
        )}

        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xl font-bold text-gray-900">Food Log</h3>
            <Link href="/" className="bg-green-600 text-white px-4 py-2 rounded-xl text-base font-semibold hover:bg-green-700">
              + Add Food
            </Link>
          </div>

          {log.foods.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-xl text-gray-400">No food logged today</p>
              <p className="text-base text-gray-400 mt-1">Scan a barcode to add food</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {log.foods.map((food, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-3">
                  {food.imageUrl ? (
                    <img src={food.imageUrl} alt={food.productName} className="w-12 h-12 object-contain rounded-lg bg-gray-50" />
                  ) : (
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">📦</span>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-semibold text-gray-900 truncate">{food.productName}</p>
                    <p className="text-sm text-gray-500">{food.servingGrams}g — {Math.round(food.calories)} kcal</p>
                    <p className="text-xs text-gray-400">P: {Math.round(food.protein)}g | F: {Math.round(food.fat)}g | C: {Math.round(food.carbs)}g</p>
                  </div>
                  <button
                    onClick={() => handleRemove(i)}
                    className="text-red-400 hover:text-red-600 text-xl min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label={`Remove ${food.productName}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
