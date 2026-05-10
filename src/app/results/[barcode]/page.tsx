"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Product } from "@/types/product";
import { HealthAnalysis } from "@/types/analysis";
import ProductCard from "@/components/product/ProductCard";
import NutritionGrid from "@/components/product/NutritionGrid";
import HealthScore from "@/components/analysis/HealthScore";
import VerdictBadge from "@/components/analysis/VerdictBadge";
import IngredientList from "@/components/analysis/IngredientList";
import CleanlinessBar from "@/components/analysis/CleanlinessBar";
import HalalBadge from "@/components/analysis/HalalBadge";
import VoiceButton from "@/components/ui/VoiceButton";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ErrorCard from "@/components/ui/ErrorCard";
import { addToHistory } from "@/lib/history";
import { addFoodToToday } from "@/lib/tracker";

export default function ResultsPage() {
  const params = useParams<{ barcode: string }>();
  const barcode = params.barcode;

  const [product, setProduct] = useState<Product | null>(null);
  const [analysis, setAnalysis] = useState<HealthAnalysis | null>(null);
  const [productError, setProductError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [addedToTracker, setAddedToTracker] = useState(false);
  const [servingGrams, setServingGrams] = useState(100);

  const fetchProduct = useCallback(async () => {
    setLoadingProduct(true);
    setProductError(null);
    try {
      const res = await fetch(`/api/product/${barcode}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Product not found");
      }
      const data: Product = await res.json();
      setProduct(data);
      return data;
    } catch (err) {
      setProductError(err instanceof Error ? err.message : "Failed to load product");
      return null;
    } finally {
      setLoadingProduct(false);
    }
  }, [barcode]);

  const fetchAnalysis = useCallback(async (prod: Product) => {
    if (!prod.ingredientsText) {
      setAnalysisError("Ingredients not available for this product");
      return;
    }
    setLoadingAnalysis(true);
    setAnalysisError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: prod }),
      });
      if (!res.ok) {
        throw new Error("AI analysis failed");
      }
      const data: HealthAnalysis = await res.json();
      setAnalysis(data);

      addToHistory({
        barcode: prod.barcode,
        productName: prod.name,
        brand: prod.brand,
        imageUrl: prod.imageUrl,
        healthScore: data.healthScore,
        verdict: data.verdict,
        scannedAt: new Date().toISOString(),
      });
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : "Analysis failed");

      addToHistory({
        barcode: prod.barcode,
        productName: prod.name,
        brand: prod.brand,
        imageUrl: prod.imageUrl,
        healthScore: null,
        verdict: null,
        scannedAt: new Date().toISOString(),
      });
    } finally {
      setLoadingAnalysis(false);
    }
  }, []);

  useEffect(() => {
    fetchProduct().then((prod) => {
      if (prod) fetchAnalysis(prod);
    });
  }, [fetchProduct, fetchAnalysis]);

  const handleAddToTracker = () => {
    if (!product) return;
    const n = product.nutriments;
    const ratio = servingGrams / 100;
    addFoodToToday({
      barcode: product.barcode,
      productName: product.name,
      brand: product.brand,
      imageUrl: product.imageUrl,
      servingGrams,
      calories: (n.energyKcal ?? 0) * ratio,
      protein: (n.proteins ?? 0) * ratio,
      fat: (n.fat ?? 0) * ratio,
      carbs: (n.carbohydrates ?? 0) * ratio,
      addedAt: new Date().toISOString(),
    });
    setAddedToTracker(true);
    setTimeout(() => setAddedToTracker(false), 2000);
  };

  const voiceText = product && analysis
    ? `Product: ${product.name}. Health score: ${analysis.healthScore} out of 100. Verdict: ${analysis.verdict}. ${analysis.summary}. Halal status: ${analysis.halalInfo.status}.`
    : product
      ? `Product: ${product.name}. Brand: ${product.brand}.`
      : "";

  return (
    <main className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-green-600 text-white px-5 py-4 flex items-center gap-4">
        <Link href="/" className="text-2xl hover:opacity-80 min-w-[48px] min-h-[48px] flex items-center justify-center" aria-label="Back to scanner">
          ←
        </Link>
        <h1 className="text-xl font-bold">Results</h1>
        {voiceText && (
          <div className="ml-auto">
            <VoiceButton text={voiceText} />
          </div>
        )}
      </header>

      <div className="flex-1 px-4 py-5 max-w-lg mx-auto w-full flex flex-col gap-5" aria-live="polite">
        {loadingProduct && <LoadingSpinner message="Looking up product..." />}

        {productError && (
          <ErrorCard
            title="Product Not Found"
            message={productError}
            onRetry={() => fetchProduct().then((p) => p && fetchAnalysis(p))}
          />
        )}

        {product && (
          <>
            <ProductCard product={product} />
            <NutritionGrid nutriments={product.nutriments} />

            <div className="bg-white rounded-2xl border-2 border-gray-100 p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Add to Daily Tracker</h3>
              <div className="flex items-center gap-3">
                <label className="text-base text-gray-600">Serving:</label>
                <input
                  type="number"
                  value={servingGrams}
                  onChange={(e) => setServingGrams(Number(e.target.value))}
                  className="w-24 px-3 py-2 text-lg border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none text-center"
                  min={1}
                />
                <span className="text-base text-gray-600">grams</span>
                <button
                  onClick={handleAddToTracker}
                  className={`ml-auto px-5 py-2 text-base font-semibold rounded-xl transition-colors ${
                    addedToTracker
                      ? "bg-green-200 text-green-800"
                      : "bg-green-600 text-white hover:bg-green-700"
                  }`}
                >
                  {addedToTracker ? "Added!" : "+ Add"}
                </button>
              </div>
            </div>
          </>
        )}

        {loadingAnalysis && (
          <div className="bg-white rounded-2xl border-2 border-gray-100 p-6">
            <LoadingSpinner message="AI is analyzing ingredients..." />
          </div>
        )}

        {analysisError && !loadingAnalysis && (
          <ErrorCard
            title="Analysis Unavailable"
            message={analysisError}
            onRetry={product ? () => fetchAnalysis(product) : undefined}
          />
        )}

        {analysis && (
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center gap-4">
              <HealthScore score={analysis.healthScore} />
              <VerdictBadge verdict={analysis.verdict} />
              <p className="text-lg text-gray-700 text-center">{analysis.summary}</p>
            </div>

            <HalalBadge info={analysis.halalInfo} />

            <div className="bg-white rounded-2xl border-2 border-gray-100 p-5">
              <CleanlinessBar percent={analysis.cleanlinessPercent} />
            </div>

            <div className="bg-white rounded-2xl border-2 border-gray-100 p-5">
              <IngredientList ingredients={analysis.flaggedIngredients} />
            </div>

            {analysis.positives.length > 0 && (
              <div className="bg-green-50 rounded-2xl border-2 border-green-200 p-5">
                <h3 className="text-xl font-bold text-green-900 mb-3">Positives</h3>
                <ul className="flex flex-col gap-2">
                  {analysis.positives.map((pos, i) => (
                    <li key={i} className="text-lg text-green-800 flex gap-2">
                      <span className="flex-shrink-0">+</span>
                      {pos}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.reviewInsights && analysis.reviewInsights.length > 0 && (
              <div className="bg-indigo-50 rounded-2xl border-2 border-indigo-200 p-5">
                <h3 className="text-xl font-bold text-indigo-900 mb-3">Consumer Insights</h3>
                <ul className="flex flex-col gap-2">
                  {analysis.reviewInsights.map((insight, i) => (
                    <li key={i} className="text-lg text-indigo-800 flex gap-2">
                      <span className="flex-shrink-0">&#8226;</span>
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.allergenWarnings.length > 0 && (
              <div className="bg-orange-50 rounded-2xl border-2 border-orange-200 p-5">
                <h3 className="text-xl font-bold text-orange-900 mb-3">Allergen Warnings</h3>
                <ul className="flex flex-col gap-2">
                  {analysis.allergenWarnings.map((warn, i) => (
                    <li key={i} className="text-lg text-orange-800 flex gap-2">
                      <span className="flex-shrink-0">⚠</span>
                      {warn}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <Link
          href="/"
          className="mt-4 mb-8 py-4 bg-green-600 text-white text-xl font-bold rounded-2xl text-center hover:bg-green-700 active:bg-green-800 transition-colors"
        >
          Scan Another Product
        </Link>
      </div>
    </main>
  );
}
