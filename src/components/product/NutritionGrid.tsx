"use client";

import { Nutriments } from "@/types/product";

interface NutrientCardProps {
  label: string;
  value: number | null;
  unit: string;
  color: string;
}

function NutrientCard({ label, value, unit, color }: NutrientCardProps) {
  return (
    <div className={`${color} rounded-2xl p-4 text-center`}>
      <p className="text-3xl font-bold text-gray-900">
        {value !== null ? Math.round(value * 10) / 10 : "—"}
      </p>
      <p className="text-base text-gray-600 mt-1">{unit}</p>
      <p className="text-lg font-semibold text-gray-700 mt-1">{label}</p>
    </div>
  );
}

export default function NutritionGrid({ nutriments }: { nutriments: Nutriments }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">Nutrition per 100g</h3>
      <div className="grid grid-cols-2 gap-3">
        <NutrientCard label="Calories" value={nutriments.energyKcal} unit="kcal" color="bg-orange-50" />
        <NutrientCard label="Protein" value={nutriments.proteins} unit="g" color="bg-blue-50" />
        <NutrientCard label="Fat" value={nutriments.fat} unit="g" color="bg-yellow-50" />
        <NutrientCard label="Carbs" value={nutriments.carbohydrates} unit="g" color="bg-purple-50" />
      </div>
      <div className="grid grid-cols-3 gap-3 mt-3">
        <NutrientCard label="Sugars" value={nutriments.sugars} unit="g" color="bg-pink-50" />
        <NutrientCard label="Fiber" value={nutriments.fiber} unit="g" color="bg-green-50" />
        <NutrientCard label="Salt" value={nutriments.salt} unit="g" color="bg-gray-50" />
      </div>
    </div>
  );
}
