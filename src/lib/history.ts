export interface ScanHistoryEntry {
  barcode: string;
  productName: string;
  brand: string;
  imageUrl: string | null;
  healthScore: number | null;
  verdict: string | null;
  scannedAt: string;
}

const STORAGE_KEY = "scan-history";
const MAX_ENTRIES = 50;

export function getHistory(): ScanHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToHistory(entry: ScanHistoryEntry): void {
  const history = getHistory().filter((h) => h.barcode !== entry.barcode);
  history.unshift(entry);
  if (history.length > MAX_ENTRIES) history.pop();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}
