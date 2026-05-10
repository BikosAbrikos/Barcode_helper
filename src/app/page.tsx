"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import BarcodeScanner from "@/components/scanner/BarcodeScanner";
import HistoryList from "@/components/history/HistoryList";
import { getHistory, ScanHistoryEntry } from "@/lib/history";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();
  const [history, setHistory] = useState<ScanHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleScan = useCallback(
    (barcode: string) => {
      router.push(`/results/${barcode}`);
    },
    [router]
  );

  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white px-5 py-5 text-center">
        <h1 className="text-2xl font-bold">Food Scanner</h1>
        <p className="text-lg opacity-90 mt-1">Scan any food barcode to check its health rating</p>
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full">
        <section aria-label="Barcode scanner">
          <BarcodeScanner onScanSuccess={handleScan} />
        </section>

        {history.length > 0 && (
          <section className="mt-8" aria-label="Recent scans">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-900">Recent Scans</h2>
              <Link
                href="/history"
                className="text-green-600 text-lg font-semibold hover:underline"
              >
                See all
              </Link>
            </div>
            <HistoryList entries={history} limit={3} />
          </section>
        )}
      </div>
    </main>
  );
}
