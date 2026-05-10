import { Product, Nutriments } from "@/types/product";

function pickFirst(...values: (string | undefined | null)[]): string {
  for (const v of values) {
    if (v && v.trim()) return v.trim();
  }
  return "";
}

function toNumber(val: unknown): number | null {
  if (val === undefined || val === null || val === "") return null;
  const n = Number(val);
  return isNaN(n) ? null : n;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function normalizeProduct(raw: any, barcode: string): Product {
  const nutriments: Nutriments = {
    energyKcal: toNumber(raw.nutriments?.["energy-kcal_100g"]),
    proteins: toNumber(raw.nutriments?.proteins_100g),
    fat: toNumber(raw.nutriments?.fat_100g),
    saturatedFat: toNumber(raw.nutriments?.["saturated-fat_100g"]),
    carbohydrates: toNumber(raw.nutriments?.carbohydrates_100g),
    sugars: toNumber(raw.nutriments?.sugars_100g),
    fiber: toNumber(raw.nutriments?.fiber_100g),
    salt: toNumber(raw.nutriments?.salt_100g),
    sodium: toNumber(raw.nutriments?.sodium_100g),
  };

  return {
    barcode,
    name: pickFirst(raw.product_name, raw.product_name_en, raw.product_name_ru, raw.product_name_fr) || "Unknown Product",
    brand: pickFirst(raw.brands) || "Unknown Brand",
    imageUrl: raw.image_front_url || raw.image_url || null,
    ingredientsText: pickFirst(raw.ingredients_text, raw.ingredients_text_en, raw.ingredients_text_ru, raw.ingredients_text_fr),
    nutriments,
    nutriscoreGrade: raw.nutriscore_grade || null,
    novaGroup: toNumber(raw.nova_group),
    allergensTags: raw.allergens_tags || [],
    additivesTags: raw.additives_tags || [],
  };
}

export async function fetchProduct(barcode: string): Promise<Product> {
  const res = await fetch(
    `https://world.openfoodfacts.net/api/v2/product/${barcode}`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch product data");
  }

  const data = await res.json();

  if (data.status !== 1) {
    throw new Error("Product not found");
  }

  return normalizeProduct(data.product, barcode);
}
