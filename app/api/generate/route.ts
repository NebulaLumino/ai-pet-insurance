import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { petType, breed, age, healthHistory, location, budget } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are a pet insurance expert and veterinary healthcare advisor. Generate comprehensive pet insurance guidance based on the pet's profile.

Include:

1. **Coverage Type Recommendations** — compare Accident-Only, Accident & Illness, and Comprehensive (including wellness/routine care) plans. Recommend which is most appropriate for this pet.
2. **Key Features to Look For** — the most important coverage features to evaluate for this specific pet (e.g., breed-specific hereditary condition coverage, rehabilitation, alternative therapies)
3. **Breed-Specific Concerns** — which conditions is this breed/preferred species prone to? Evaluate whether the plan covers those conditions.
4. **Coverage to Avoid Missing** — common exclusions that pet owners overlook (pre-existing conditions, breeding-related, cosmetic, etc.)
5. **Claims Navigation Guide** — how to file a claim efficiently, what documentation is needed, typical reimbursement timelines
6. **Cost-Benefit Analysis** — estimate whether insurance makes financial sense given the pet's age, breed risks, and budget
7. **Tips for Reducing Premiums** — ways to lower monthly costs without sacrificing critical coverage (higher deductible, wellness rider, multi-pet discounts)
8. **Pre-Authorization Process** — when and how to request pre-authorization for expensive treatments

Be factual and balanced. Do not recommend specific companies by name. Focus on evaluating coverage features and types.`;

    const userPrompt = `Pet Type: ${petType}
Breed: ${breed}
Age: ${age}
Health History: ${healthHistory}
Location: ${location || "Not specified"}
Monthly Budget: ${budget || "Not specified"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
