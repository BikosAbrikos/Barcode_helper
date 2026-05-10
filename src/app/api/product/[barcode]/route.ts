import { NextResponse } from "next/server";
import { normalizeProduct } from "@/lib/openfoodfacts";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ barcode: string }> }
) {
  const { barcode } = await params;

  if (!/^\d{8,13}$/.test(barcode)) {
    return NextResponse.json({ error: "Invalid barcode format" }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://world.openfoodfacts.net/api/v2/product/${barcode}`,
      { next: { revalidate: 86400 } }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch product" }, { status: 502 });
    }

    const data = await res.json();

    if (data.status !== 1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const product = normalizeProduct(data.product, barcode);
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }
}
