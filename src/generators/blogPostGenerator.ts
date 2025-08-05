import { OpenAI } from "openai";
import { streamChatCompletion } from "../utils/streamChatCompletion";
const client = new OpenAI();
export interface BlogOutline { title: string; sections: string[] }
export async function generateOutline(topic: string, audience: string): Promise<BlogOutline> {
  const { choices } = await client.chat.completions.create({
    model: "gpt-4o",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: "Generate a blog post outline. Return JSON: {title: string, sections: string[]}" },
      { role: "user", content: `Topic: ${topic}\nTarget audience: ${audience}` },
    ],
  });
  return JSON.parse(choices[0].message.content!) as BlogOutline;
}
export async function* expandSection(outline: BlogOutline, sectionIndex: number): AsyncGenerator<string> {
  const section = outline.sections[sectionIndex];
  yield* streamChatCompletion(client, [
    { role: "system", content: "You are a professional blog writer. Write one section in markdown." },
    { role: "user", content: `Blog: "${outline.title}"\nSection to write: "${section}"` },
  ]);
}
