"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { UserProfile, Goal, ActivityLevel, Gender } from "@/types/user";
import { getProfile, saveProfile } from "@/lib/profile";
import { calculateMacroTargets, calculateBMI } from "@/lib/nutrition-calc";

const GOALS: { value: Goal; label: string; emoji: string }[] = [
  { value: "lose", label: "Lose Weight", emoji: "↓" },
  { value: "maintain", label: "Maintain", emoji: "=" },
  { value: "gain", label: "Gain Weight", emoji: "↑" },
];

const ACTIVITY_LEVELS: { value: ActivityLevel; label: string }[] = [
  { value: "sedentary", label: "Sedentary (office work)" },
  { value: "light", label: "Light (1-2x/week)" },
  { value: "moderate", label: "Moderate (3-5x/week)" },
  { value: "active", label: "Active (6-7x/week)" },
  { value: "very_active", label: "Very Active (athlete)" },
];

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    gender: "male",
    age: 25,
    heightCm: 175,
    weightKg: 70,
    goal: "maintain",
    activityLevel: "moderate",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = getProfile();
    if (existing) setProfile(existing);
  }, []);

  const handleSave = () => {
    saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const targets = calculateMacroTargets(profile);
  const bmi = calculateBMI(profile.heightCm, profile.weightKg);

  const update = (fields: Partial<UserProfile>) => {
    setProfile((p) => ({ ...p, ...fields }));
    setSaved(false);
  };

  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white px-5 py-4 flex items-center gap-4">
        <Link href="/" className="text-2xl hover:opacity-80 min-w-[48px] min-h-[48px] flex items-center justify-center" aria-label="Back">
          ←
        </Link>
        <h1 className="text-xl font-bold">My Profile</h1>
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full flex flex-col gap-5">
        <div className="bg-white rounded-2xl border-2 border-gray-100 p-5 flex flex-col gap-4">
          <div>
            <label className="text-lg font-semibold text-gray-700 block mb-1">Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => update({ name: e.target.value })}
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-lg font-semibold text-gray-700 block mb-2">Gender</label>
            <div className="flex gap-3">
              {(["male", "female"] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => update({ gender: g })}
                  className={`flex-1 py-3 text-lg font-semibold rounded-xl border-2 transition-colors ${
                    profile.gender === g
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                >
                  {g === "male" ? "Male" : "Female"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-base font-semibold text-gray-700 block mb-1">Age</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => update({ age: Number(e.target.value) })}
                className="w-full px-3 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-center"
                min={10} max={100}
              />
            </div>
            <div>
              <label className="text-base font-semibold text-gray-700 block mb-1">Height cm</label>
              <input
                type="number"
                value={profile.heightCm}
                onChange={(e) => update({ heightCm: Number(e.target.value) })}
                className="w-full px-3 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-center"
                min={100} max={250}
              />
            </div>
            <div>
              <label className="text-base font-semibold text-gray-700 block mb-1">Weight kg</label>
              <input
                type="number"
                value={profile.weightKg}
                onChange={(e) => update({ weightKg: Number(e.target.value) })}
                className="w-full px-3 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-center"
                min={30} max={300}
              />
            </div>
          </div>

          <div>
            <label className="text-lg font-semibold text-gray-700 block mb-2">Goal</label>
            <div className="flex gap-3">
              {GOALS.map((g) => (
                <button
                  key={g.value}
                  onClick={() => update({ goal: g.value })}
                  className={`flex-1 py-3 text-base font-semibold rounded-xl border-2 transition-colors ${
                    profile.goal === g.value
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                >
                  {g.emoji} {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-lg font-semibold text-gray-700 block mb-2">Activity Level</label>
            <div className="flex flex-col gap-2">
              {ACTIVITY_LEVELS.map((a) => (
                <button
                  key={a.value}
                  onClick={() => update({ activityLevel: a.value })}
                  className={`w-full py-3 px-4 text-base font-medium rounded-xl border-2 text-left transition-colors ${
                    profile.activityLevel === a.value
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-700 border-gray-300"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl border-2 border-blue-200 p-5">
          <h3 className="text-xl font-bold text-blue-900 mb-1">Your BMI: {bmi}</h3>
          <p className="text-base text-blue-700">
            {bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese"}
          </p>
        </div>

        <div className="bg-green-50 rounded-2xl border-2 border-green-200 p-5">
          <h3 className="text-xl font-bold text-green-900 mb-3">Your Daily Targets</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-orange-600">{targets.calories}</p>
              <p className="text-base text-gray-600">kcal</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-blue-600">{targets.protein}g</p>
              <p className="text-base text-gray-600">Protein</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-yellow-600">{targets.fat}g</p>
              <p className="text-base text-gray-600">Fat</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-purple-600">{targets.carbs}g</p>
              <p className="text-base text-gray-600">Carbs</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`py-4 text-xl font-bold rounded-2xl text-center transition-colors ${
            saved
              ? "bg-green-200 text-green-800"
              : "bg-green-600 text-white hover:bg-green-700 active:bg-green-800"
          }`}
        >
          {saved ? "Saved!" : "Save Profile"}
        </button>
      </div>
    </main>
  );
}
