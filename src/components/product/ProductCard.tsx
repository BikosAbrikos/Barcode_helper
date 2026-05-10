"use client";

import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-100 p-5 flex gap-5 items-center">
      {product.imageUrl ? (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-24 h-24 object-contain rounded-xl bg-gray-50 flex-shrink-0"
        />
      ) : (
        <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-3xl">📦</span>
        </div>
      )}
      <div className="min-w-0">
        <h2 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h2>
        <p className="text-lg text-gray-600 mt-1">{product.brand}</p>
        <p className="text-base text-gray-400 mt-1 font-mono">{product.barcode}</p>
      </div>
    </div>
  );
}
