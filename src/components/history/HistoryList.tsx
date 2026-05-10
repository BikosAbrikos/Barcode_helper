"use client";

import { ScanHistoryEntry } from "@/lib/history";
import HistoryItem from "./HistoryItem";

interface HistoryListProps {
  entries: ScanHistoryEntry[];
  limit?: number;
}

export default function HistoryList({ entries, limit }: HistoryListProps) {
  const shown = limit ? entries.slice(0, limit) : entries;

  if (shown.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-xl text-gray-400">No scans yet</p>
        <p className="text-base text-gray-400 mt-1">Scan a barcode to get started</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {shown.map((entry) => (
        <HistoryItem key={entry.barcode + entry.scannedAt} entry={entry} />
      ))}
    </div>
  );
}
