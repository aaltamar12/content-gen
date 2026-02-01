import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SeoSchema = z.object({
  optimizedContent: z.string(),
  metaTitle: z.string().max(60),
  metaDescription: z.string().max(160),
  suggestedKeywords: z.array(z.string()),
  readabilityScore: z.number().min(0).max(100),
});

export async function optimizeForSeo(content: string, primaryKeyword: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Optimize content for SEO. Return JSON with optimizedContent, metaTitle, metaDescription, suggestedKeywords, readabilityScore." },
      { role: "user", content: `Primary keyword: "${primaryKeyword}"\n\nContent:\n${content}` },
    ],
    response_format: { type: "json_object" },
    temperature: 0.3,
  });
  return SeoSchema.parse(JSON.parse(response.choices[0].message.content ?? "{}"));
}
