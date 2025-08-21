export type ContentFormat = "blog" | "email" | "social" | "ad";

export interface ScheduledContent {
  id: string;
  format: ContentFormat;
  title: string;
  body: string;
  publishAt: Date;
  platform?: string;
  createdAt: Date;
}

const queue: ScheduledContent[] = [];

export function scheduleContent(
  content: Omit<ScheduledContent, "id" | "createdAt">
): ScheduledContent {
  const entry: ScheduledContent = {
    ...content,
    id: Math.random().toString(36).slice(2, 10),
    createdAt: new Date(),
  };
  queue.push(entry);
  return entry;
}

export function getDueContent(now = new Date()): ScheduledContent[] {
  return queue.filter((c) => c.publishAt <= now);
}

export function removeScheduled(id: string): boolean {
  const idx = queue.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  queue.splice(idx, 1);
  return true;
}

export function getQueueSummary(): Record<ContentFormat, number> {
  const summary: Record<ContentFormat, number> = { blog: 0, email: 0, social: 0, ad: 0 };
  for (const item of queue) summary[item.format]++;
  return summary;
}
