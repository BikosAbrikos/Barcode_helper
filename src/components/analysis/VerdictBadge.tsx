"use client";

import { Verdict } from "@/types/analysis";

const VERDICT_CONFIG: Record<Verdict, { bg: string; text: string; icon: string }> = {
  Excellent: { bg: "bg-green-100 border-green-300", text: "text-green-800", icon: "★" },
  Good: { bg: "bg-lime-100 border-lime-300", text: "text-lime-800", icon: "✓" },
  Moderate: { bg: "bg-amber-100 border-amber-300", text: "text-amber-800", icon: "~" },
  Poor: { bg: "bg-orange-100 border-orange-300", text: "text-orange-800", icon: "⚠" },
  Avoid: { bg: "bg-red-100 border-red-300", text: "text-red-800", icon: "✗" },
};

export default function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const config = VERDICT_CONFIG[verdict];

  return (
    <div
      className={`${config.bg} ${config.text} border-2 rounded-2xl px-6 py-4 text-center`}
      role="status"
      aria-label={`Verdict: ${verdict}`}
    >
      <span className="text-3xl mr-2">{config.icon}</span>
      <span className="text-2xl font-bold">{verdict}</span>
    </div>
  );
}
