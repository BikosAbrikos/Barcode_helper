"use client";

import Link from "next/link";
import { ScanHistoryEntry } from "@/lib/history";

function getVerdictColor(verdict: string | null): string {
  if (verdict === "Safe") return "text-green-700 bg-green-100";
  if (verdict === "Moderate") return "text-amber-700 bg-amber-100";
  if (verdict === "Avoid") return "text-red-700 bg-red-100";
  return "text-gray-500 bg-gray-100";
}

export default function HistoryItem({ entry }: { entry: ScanHistoryEntry }) {
  const date = new Date(entry.scannedAt);
  const timeStr = date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Link
      href={`/results/${entry.barcode}`}
      className="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100 hover:border-green-300 hover:shadow-sm transition-all active:bg-gray-50"
    >
      {entry.imageUrl ? (
        <img
          src={entry.imageUrl}
          alt={entry.productName}
          className="w-14 h-14 object-contain rounded-lg bg-gray-50 flex-shrink-0"
        />
      ) : (
        <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">📦</span>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-lg font-semibold text-gray-900 truncate">{entry.productName}</p>
        <p className="text-base text-gray-500">{entry.brand}</p>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        {entry.verdict && (
          <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${getVerdictColor(entry.verdict)}`}>
            {entry.verdict}
          </span>
        )}
        {entry.healthScore !== null && (
          <span className="text-lg font-bold text-gray-700">{entry.healthScore}/10</span>
        )}
        <span className="text-sm text-gray-400">{timeStr}</span>
      </div>
    </Link>
  );
}
