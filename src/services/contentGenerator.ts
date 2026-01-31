import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export type ContentType = "blog_post" | "email" | "social_post" | "ad_copy" | "product_description";
export type Tone = "professional" | "casual" | "friendly" | "urgent" | "humorous";

interface GenerateOptions {
  type: ContentType;
  topic: string;
  tone?: Tone;
  keywords?: string[];
  targetAudience?: string;
  wordCount?: number;
  language?: string;
}

const TYPE_INSTRUCTIONS: Record<ContentType, string> = {
  blog_post: "Write a structured blog post with a compelling title, introduction, 3-4 body sections with headers, and a conclusion.",
  email: "Write a professional email with subject line, greeting, body paragraphs, and call-to-action.",
  social_post: "Write a concise, engaging post optimized for social media. Include relevant hashtags.",
  ad_copy: "Write persuasive ad copy with a headline, benefit statement, and strong CTA.",
  product_description: "Write an SEO-optimized product description highlighting features and benefits.",
};

export async function generateContent(opts: GenerateOptions): Promise<{ content: string; wordCount: number }> {
  const instruction = TYPE_INSTRUCTIONS[opts.type];
  const tone = opts.tone ?? "professional";
  const keywords = opts.keywords?.length ? `\nKeywords to include: ${opts.keywords.join(", ")}` : "";
  const audience = opts.targetAudience ? `\nTarget audience: ${opts.targetAudience}` : "";
  const length = opts.wordCount ? `\nTarget length: approximately ${opts.wordCount} words` : "";

  const prompt = `${instruction}

Topic: ${opts.topic}
Tone: ${tone}${keywords}${audience}${length}
${opts.language && opts.language !== "en" ? `Language: ${opts.language}` : ""}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an expert content writer. Create high-quality, engaging content exactly as specified." },
      { role: "user", content: prompt },
    ],
    max_tokens: Math.min((opts.wordCount ?? 500) * 2, 2000),
    temperature: 0.75,
  });

  const content = response.choices[0].message.content ?? "";
  return { content, wordCount: content.split(/\s+/).length };
}

export async function generateVariants(opts: GenerateOptions, count = 3): Promise<string[]> {
  const results = await Promise.all(
    Array.from({ length: count }, () => generateContent(opts))
  );
  return results.map((r) => r.content);
}
