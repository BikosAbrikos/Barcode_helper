export interface Nutriments {
  energyKcal: number | null;
  proteins: number | null;
  fat: number | null;
  saturatedFat: number | null;
  carbohydrates: number | null;
  sugars: number | null;
  fiber: number | null;
  salt: number | null;
  sodium: number | null;
}

export interface Product {
  barcode: string;
  name: string;
  brand: string;
  imageUrl: string | null;
  ingredientsText: string;
  nutriments: Nutriments;
  nutriscoreGrade: string | null;
  novaGroup: number | null;
  allergensTags: string[];
  additivesTags: string[];
}
