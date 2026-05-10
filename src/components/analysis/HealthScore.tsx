"use client";

function getScoreColor(score: number): string {
  if (score >= 80) return "#15803d";
  if (score >= 65) return "#4d7c0f";
  if (score >= 45) return "#b45309";
  if (score >= 25) return "#c2410c";
  return "#b91c1c";
}

function getTrackColor(score: number): string {
  if (score >= 80) return "#dcfce7";
  if (score >= 65) return "#ecfccb";
  if (score >= 45) return "#fef3c7";
  if (score >= 25) return "#ffedd5";
  return "#fee2e2";
}

export default function HealthScore({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = getScoreColor(score);
  const trackColor = getTrackColor(score);

  return (
    <div className="flex flex-col items-center" aria-label={`Health score: ${score} out of 100`}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle
          cx="70" cy="70" r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth="12"
        />
        <circle
          cx="70" cy="70" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          transform="rotate(-90 70 70)"
          className="transition-all duration-1000 ease-out"
        />
        <text
          x="70" y="65"
          textAnchor="middle"
          className="text-5xl font-bold"
          fill={color}
          fontSize="38"
        >
          {score}
        </text>
        <text
          x="70" y="88"
          textAnchor="middle"
          fill="#6b7280"
          fontSize="13"
        >
          out of 100
        </text>
      </svg>
      <p className="text-lg font-semibold text-gray-700 mt-2">Health Score</p>
    </div>
  );
}
