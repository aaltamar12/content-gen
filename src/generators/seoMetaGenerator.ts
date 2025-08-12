import { OpenAI } from "openai";
const client = new OpenAI();
interface SeoMeta { title: string; description: string; keywords: string[]; ogTitle: string; ogDescription: string }
export async function generateSeoMeta(content: string): Promise<SeoMeta> {
  const { choices } = await client.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: "Generate SEO metadata for this content. Return JSON with: title (60 chars max), description (160 chars max), keywords (5-8 terms), ogTitle, ogDescription" },
      { role: "user", content: content.slice(0, 3000) },
    ],
    temperature: 0.3,
  });
  return JSON.parse(choices[0].message.content!) as SeoMeta;
}
