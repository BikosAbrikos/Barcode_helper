"use client";

import { useState } from "react";

interface ScannerFallbackProps {
  onSubmit: (barcode: string) => void;
}

export default function ScannerFallback({ onSubmit }: ScannerFallbackProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!/^\d{8,13}$/.test(trimmed)) {
      setError("Enter a valid barcode (8-13 digits)");
      return;
    }
    setError("");
    onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label htmlFor="barcode-input" className="text-lg font-semibold text-gray-700">
        Or enter barcode manually
      </label>
      <div className="flex gap-3">
        <input
          id="barcode-input"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="e.g. 3017624010701"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none"
          aria-describedby={error ? "barcode-error" : undefined}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-green-600 text-white text-lg font-semibold rounded-xl hover:bg-green-700 active:bg-green-800 transition-colors min-w-[100px]"
        >
          Search
        </button>
      </div>
      {error && (
        <p id="barcode-error" className="text-red-600 text-base" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
