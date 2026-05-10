import { NextResponse } from "next/server";
import { analyzeProduct } from "@/lib/claude";

export async function POST(request: Request) {
  try {
    const { product } = await request.json();

    if (!product || !product.name) {
      return NextResponse.json({ error: "Invalid product data" }, { status: 400 });
    }

    const analysis = await analyzeProduct(product);
    return NextResponse.json(analysis);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
