"use client";

import { HalalInfo, HalalStatus } from "@/types/analysis";

const STATUS_CONFIG: Record<HalalStatus, { bg: string; text: string; label: string }> = {
  halal: { bg: "bg-emerald-100 border-emerald-300", text: "text-emerald-800", label: "Halal" },
  haram: { bg: "bg-red-100 border-red-300", text: "text-red-800", label: "Haram" },
  doubtful: { bg: "bg-yellow-100 border-yellow-300", text: "text-yellow-800", label: "Doubtful" },
  unknown: { bg: "bg-gray-100 border-gray-300", text: "text-gray-700", label: "Unknown" },
};

export default function HalalBadge({ info }: { info: HalalInfo }) {
  const config = STATUS_CONFIG[info.status];

  return (
    <div className={`${config.bg} border-2 rounded-2xl p-5`}>
      <div className="flex items-center gap-3 mb-2">
        <span className={`text-2xl font-bold ${config.text}`}>{config.label}</span>
        <span className="text-lg">&#9774;</span>
      </div>
      <p className={`text-base ${config.text}`}>{info.reason}</p>
      {info.flaggedIngredients.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {info.flaggedIngredients.map((ing, i) => (
            <span key={i} className={`${config.bg} ${config.text} text-sm font-semibold px-3 py-1 rounded-full border`}>
              {ing}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
