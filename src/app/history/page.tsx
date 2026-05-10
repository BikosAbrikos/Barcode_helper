"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getHistory, clearHistory, ScanHistoryEntry } from "@/lib/history";
import HistoryList from "@/components/history/HistoryList";

export default function HistoryPage() {
  const [history, setHistory] = useState<ScanHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white px-5 py-4 flex items-center gap-4">
        <Link
          href="/"
          className="text-2xl hover:opacity-80 min-w-[48px] min-h-[48px] flex items-center justify-center"
          aria-label="Back to scanner"
        >
          ←
        </Link>
        <h1 className="text-xl font-bold">Scan History</h1>
        {history.length > 0 && (
          <button
            onClick={handleClear}
            className="ml-auto text-white opacity-80 hover:opacity-100 text-base"
          >
            Clear all
          </button>
        )}
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full">
        <HistoryList entries={history} />
      </div>
    </main>
  );
}
