"use client";

import { FlaggedIngredient, Severity } from "@/types/analysis";

const SEVERITY_STYLE: Record<Severity, { bg: string; text: string; label: string }> = {
  high: { bg: "bg-red-100", text: "text-red-800", label: "High Risk" },
  medium: { bg: "bg-amber-100", text: "text-amber-800", label: "Moderate" },
  low: { bg: "bg-yellow-50", text: "text-yellow-800", label: "Low" },
};

export default function IngredientList({ ingredients }: { ingredients: FlaggedIngredient[] }) {
  if (ingredients.length === 0) {
    return (
      <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-5 text-center">
        <p className="text-xl text-green-800 font-semibold">No harmful ingredients detected</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">Flagged Ingredients</h3>
      <div className="flex flex-col gap-3">
        {ingredients.map((item, i) => {
          const style = SEVERITY_STYLE[item.severity];
          return (
            <div key={i} className={`${style.bg} rounded-xl p-4 border border-opacity-20`}>
              <div className="flex items-center gap-3 mb-1">
                <span className={`${style.text} text-lg font-bold`}>{item.name}</span>
                <span className={`${style.bg} ${style.text} text-sm font-semibold px-2 py-0.5 rounded-full border`}>
                  {style.label}
                </span>
              </div>
              <p className={`${style.text} text-base opacity-90`}>{item.reason}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
