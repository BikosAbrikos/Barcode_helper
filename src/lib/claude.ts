import OpenAI from "openai";
import { Product } from "@/types/product";
import { HealthAnalysis } from "@/types/analysis";

const client = new OpenAI();

const SYSTEM_PROMPT = `You are a food safety and nutrition analyst. You analyze food product ingredients and nutritional data to help consumers make informed health decisions.

You MUST respond with valid JSON only — no markdown, no explanation outside the JSON structure.

Respond with this exact JSON structure:
{
  "healthScore": <number 1-10, where 10 is healthiest>,
  "verdict": <"Safe" | "Moderate" | "Avoid">,
  "cleanlinessPercent": <number 0-100, percentage of ingredients that are natural/whole-food>,
  "summary": <string, 1-2 sentence overall assessment in plain language>,
  "flaggedIngredients": [
    {
      "name": <string, ingredient name>,
      "severity": <"low" | "medium" | "high">,
      "reason": <string, 1 sentence explaining why this is flagged>
    }
  ],
  "positives": [<string, positive aspects of this product>],
  "allergenWarnings": [<string, any allergen concerns>]
}

Scoring guidelines:
- healthScore 8-10: Whole foods, minimal processing, no harmful additives
- healthScore 5-7: Some processed ingredients but generally acceptable
- healthScore 3-4: Significant processed content, multiple additives
- healthScore 1-2: Highly processed, multiple harmful additives, excessive sugar/sodium
- verdict "Safe": healthScore >= 7
- verdict "Moderate": healthScore 4-6
- verdict "Avoid": healthScore <= 3
- cleanlinessPercent: ratio of recognizable whole-food ingredients to total ingredients

Flag these categories with appropriate severity:
- HIGH: trans fats, high-fructose corn syrup, sodium nitrite, BHA/BHT, potassium bromate, artificial colors (Red 40, Yellow 5, etc.)
- MEDIUM: MSG, carrageenan, sodium benzoate, sulfites, artificial sweeteners (aspartame, sucralose)
- LOW: natural flavors (vague labeling), palm oil, excessive added sugars, refined flour

Always consider nutritional context: clean ingredients but extremely high sugar or sodium should still score lower.`;

function buildUserMessage(product: Product): string {
  const n = product.nutriments;
  return `Analyze this food product:

Product: ${product.name}
Brand: ${product.brand}

Ingredients: ${product.ingredientsText || "Not available"}

Nutrition per 100g:
- Calories: ${n.energyKcal ?? "N/A"} kcal
- Protein: ${n.proteins ?? "N/A"} g
- Fat: ${n.fat ?? "N/A"} g (Saturated: ${n.saturatedFat ?? "N/A"} g)
- Carbohydrates: ${n.carbohydrates ?? "N/A"} g (Sugars: ${n.sugars ?? "N/A"} g)
- Fiber: ${n.fiber ?? "N/A"} g
- Salt: ${n.salt ?? "N/A"} g
- Sodium: ${n.sodium ?? "N/A"} g

Existing scores:
- Nutriscore: ${product.nutriscoreGrade ?? "N/A"}
- NOVA group: ${product.novaGroup ?? "N/A"}

Known additives: ${product.additivesTags.join(", ") || "None listed"}
Known allergens: ${product.allergensTags.join(", ") || "None listed"}`;
}

export async function analyzeProduct(product: Product): Promise<HealthAnalysis> {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    max_tokens: 1024,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserMessage(product) },
    ],
  });

  const text = response.choices[0].message.content || "";
  const analysis: HealthAnalysis = JSON.parse(text);

  if (
    analysis.healthScore < 1 || analysis.healthScore > 10 ||
    !["Safe", "Moderate", "Avoid"].includes(analysis.verdict) ||
    analysis.cleanlinessPercent < 0 || analysis.cleanlinessPercent > 100
  ) {
    throw new Error("Invalid analysis response from AI");
  }

  return analysis;
}
