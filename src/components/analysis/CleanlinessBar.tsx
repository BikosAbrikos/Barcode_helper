"use client";

function getBarColor(percent: number): string {
  if (percent >= 70) return "bg-green-500";
  if (percent >= 40) return "bg-amber-500";
  return "bg-red-500";
}

export default function CleanlinessBar({ percent }: { percent: number }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl font-bold text-gray-900">Ingredient Cleanliness</h3>
        <span className="text-2xl font-bold text-gray-900">{Math.round(percent)}%</span>
      </div>
      <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${getBarColor(percent)} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Ingredient cleanliness: ${Math.round(percent)} percent`}
        />
      </div>
      <p className="text-base text-gray-500 mt-1">
        Percentage of natural, whole-food ingredients
      </p>
    </div>
  );
}
