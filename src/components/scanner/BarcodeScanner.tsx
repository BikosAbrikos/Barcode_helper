"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import ScannerFallback from "./ScannerFallback";

interface BarcodeScannerProps {
  onScanSuccess: (barcode: string) => void;
}

export default function BarcodeScanner({ onScanSuccess }: BarcodeScannerProps) {
  const [cameraError, setCameraError] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastScanRef = useRef<string>("");
  const lastScanTimeRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScan = useCallback(
    (decodedText: string) => {
      const now = Date.now();
      if (decodedText === lastScanRef.current && now - lastScanTimeRef.current < 3000) {
        return;
      }
      lastScanRef.current = decodedText;
      lastScanTimeRef.current = now;
      onScanSuccess(decodedText);
    },
    [onScanSuccess]
  );

  useEffect(() => {
    const scanner = new Html5Qrcode("barcode-reader", {
      formatsToSupport: [
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.EAN_8,
        Html5QrcodeSupportedFormats.UPC_A,
        Html5QrcodeSupportedFormats.UPC_E,
      ],
      verbose: false,
    });
    scannerRef.current = scanner;

    let started = false;

    scanner
      .start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 280, height: 160 },
        },
        handleScan,
        () => {}
      )
      .then(() => {
        started = true;
      })
      .catch((err: Error) => {
        setCameraError(err.message || "Camera not available");
      });

    return () => {
      if (started) {
        scanner.stop().catch(() => {});
      }
    };
  }, [handleScan]);

  if (cameraError) {
    return (
      <div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-5 text-center">
          <p className="text-amber-800 text-lg font-semibold mb-2">Camera not available</p>
          <p className="text-amber-700">{cameraError}</p>
        </div>
        <ScannerFallback onSubmit={onScanSuccess} />
      </div>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      <div
        id="barcode-reader"
        className="w-full rounded-2xl overflow-hidden bg-black"
      />
      <div className="mt-4">
        <ScannerFallback onSubmit={onScanSuccess} />
      </div>
    </div>
  );
}
