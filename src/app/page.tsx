"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import BarcodeScanner from "@/components/scanner/BarcodeScanner";
import HistoryList from "@/components/history/HistoryList";
import { getHistory, ScanHistoryEntry } from "@/lib/history";
import { getProfile } from "@/lib/profile";
import { getTodayTotals } from "@/lib/tracker";
import { calculateMacroTargets } from "@/lib/nutrition-calc";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();
  const [history, setHistory] = useState<ScanHistoryEntry[]>([]);
  const [dailySummary, setDailySummary] = useState<{ calories: number; target: number } | null>(null);

  useEffect(() => {
    setHistory(getHistory());
    const profile = getProfile();
    if (profile) {
      const targets = calculateMacroTargets(profile);
      const totals = getTodayTotals();
      setDailySummary({ calories: totals.calories, target: targets.calories });
    }
  }, []);

  const handleScan = useCallback(
    (barcode: string) => {
      router.push(`/results/${barcode}`);
    },
    [router]
  );

  return (
    <main className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <header className="bg-green-600 text-white px-5 py-5 text-center">
        <h1 className="text-2xl font-bold">Food Scanner</h1>
        <p className="text-lg opacity-90 mt-1">Scan any food barcode to check its health rating</p>
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full">
        {dailySummary && (
          <Link href="/tracker" className="block mb-5 bg-white rounded-2xl border-2 border-gray-100 p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-base text-gray-500">Today&apos;s calories</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(dailySummary.calories)} <span className="text-base font-normal text-gray-500">/ {dailySummary.target} kcal</span>
                </p>
              </div>
              <div className="w-16 h-16 relative">
                <svg viewBox="0 0 36 36" className="w-full h-full">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none"
                    stroke={dailySummary.calories > dailySummary.target ? "#ef4444" : "#16a34a"}
                    strokeWidth="3"
                    strokeDasharray={`${Math.min((dailySummary.calories / dailySummary.target) * 100, 100)}, 100`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold">{Math.round((dailySummary.calories / dailySummary.target) * 100)}%</span>
                </div>
              </div>
            </div>
          </Link>
        )}

        <section aria-label="Barcode scanner">
          <BarcodeScanner onScanSuccess={handleScan} />
        </section>

        {history.length > 0 && (
          <section className="mt-8" aria-label="Recent scans">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-900">Recent Scans</h2>
              <Link href="/history" className="text-green-600 text-lg font-semibold hover:underline">
                See all
              </Link>
            </div>
            <HistoryList entries={history} limit={3} />
          </section>
        )}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-100 px-2 py-2 flex justify-around max-w-lg mx-auto" aria-label="Main navigation">
        <Link href="/" className="flex flex-col items-center py-1 px-3 text-green-600">
          <span className="text-xl">&#x1f4f7;</span>
          <span className="text-xs font-semibold mt-0.5">Scan</span>
        </Link>
        <Link href="/tracker" className="flex flex-col items-center py-1 px-3 text-gray-500 hover:text-green-600">
          <span className="text-xl">&#x1f4ca;</span>
          <span className="text-xs font-semibold mt-0.5">Tracker</span>
        </Link>
        <Link href="/history" className="flex flex-col items-center py-1 px-3 text-gray-500 hover:text-green-600">
          <span className="text-xl">&#x1f553;</span>
          <span className="text-xs font-semibold mt-0.5">History</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center py-1 px-3 text-gray-500 hover:text-green-600">
          <span className="text-xl">&#x1f464;</span>
          <span className="text-xs font-semibold mt-0.5">Profile</span>
        </Link>
      </nav>
    </main>
  );
}
