import OpenAI from "openai";
import { Product } from "@/types/product";
import { HealthAnalysis } from "@/types/analysis";

const client = new OpenAI();

const SYSTEM_PROMPT = `You are a food safety, nutrition, and halal compliance analyst. You analyze food product ingredients and nutritional data to help consumers make informed health decisions.

You MUST respond with valid JSON only — no markdown, no explanation outside the JSON structure.

Respond with this exact JSON structure:
{
  "healthScore": <number 0-100, where 100 is healthiest — be precise and sensitive to small differences>,
  "verdict": <"Excellent" | "Good" | "Moderate" | "Poor" | "Avoid">,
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
  "allergenWarnings": [<string, any allergen concerns>],
  "halalInfo": {
    "status": <"halal" | "haram" | "doubtful" | "unknown">,
    "reason": <string, 1-2 sentence explanation of halal status>,
    "flaggedIngredients": [<string, ingredients that affect halal status>]
  },
  "reviewInsights": [<string, 2-4 commonly known consumer opinions or health expert opinions about this product or brand>]
}

Health Score guidelines (0-100 scale, be granular):
- 90-100: Whole, unprocessed foods with excellent nutritional profile
- 75-89: Minimally processed, mostly clean ingredients, good nutrition
- 60-74: Some processing, minor additives, acceptable nutrition
- 40-59: Moderately processed, several additives or poor nutritional balance
- 20-39: Heavily processed, multiple harmful additives, poor nutrition
- 0-19: Extremely unhealthy, dangerous additives, no nutritional value

Verdict mapping:
- "Excellent": healthScore >= 80
- "Good": healthScore 65-79
- "Moderate": healthScore 45-64
- "Poor": healthScore 25-44
- "Avoid": healthScore < 25

Be SENSITIVE to differences: a product with 30g sugar/100g should score much lower than one with 10g. Each harmful additive should reduce the score by 3-8 points depending on severity. Consider the overall nutritional balance.

Halal analysis guidelines:
- "haram": Contains pork/pig derivatives (gelatin from pork, lard, pork fat), alcohol, blood, or meat not slaughtered according to Islamic law
- "doubtful": Contains ingredients of ambiguous origin (gelatin without source specified, E-numbers like E120/carmine, E441/gelatin, E471/mono-diglycerides, whey, rennet, L-cysteine/E920, vanilla extract with alcohol)
- "halal": All ingredients are clearly plant-based, synthetic, or from halal-certified sources
- "unknown": Not enough ingredient information to determine

Review insights: Based on your knowledge of this product and brand, provide 2-4 commonly known consumer opinions, health expert assessments, or notable facts that consumers should know. Focus on real, well-known information.

Flag these ingredient categories with appropriate severity:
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
    max_tokens: 1500,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserMessage(product) },
    ],
  });

  const text = response.choices[0].message.content || "";
  const analysis: HealthAnalysis = JSON.parse(text);

  if (
    analysis.healthScore < 0 || analysis.healthScore > 100 ||
    !["Excellent", "Good", "Moderate", "Poor", "Avoid"].includes(analysis.verdict) ||
    analysis.cleanlinessPercent < 0 || analysis.cleanlinessPercent > 100
  ) {
    throw new Error("Invalid analysis response from AI");
  }

  return analysis;
}
