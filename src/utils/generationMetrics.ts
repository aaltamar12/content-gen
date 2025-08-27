export interface GenerationMetric {
  requestId: string;
  format: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
  wordCount: number;
  timestamp: string;
}

const metrics: GenerationMetric[] = [];

export function recordGeneration(metric: Omit<GenerationMetric, "requestId" | "timestamp">): string {
  const requestId = Math.random().toString(36).slice(2, 10);
  metrics.push({ ...metric, requestId, timestamp: new Date().toISOString() });
  console.info(
    `[content-gen] id=${requestId} format=${metric.format} model=${metric.model} ` +
      `words=${metric.wordCount} tokens=${metric.totalTokens} latency=${metric.latencyMs}ms`
  );
  return requestId;
}

export function getTokenCostEstimate(model: string): { promptPer1k: number; completionPer1k: number } {
  const costs: Record<string, { promptPer1k: number; completionPer1k: number }> = {
    "gpt-4o": { promptPer1k: 0.005, completionPer1k: 0.015 },
    "gpt-4o-mini": { promptPer1k: 0.00015, completionPer1k: 0.0006 },
  };
  return costs[model] ?? { promptPer1k: 0, completionPer1k: 0 };
}

export function getTotalEstimatedCost(): number {
  return metrics.reduce((sum, m) => {
    const cost = getTokenCostEstimate(m.model);
    return (
      sum +
      (m.promptTokens / 1000) * cost.promptPer1k +
      (m.completionTokens / 1000) * cost.completionPer1k
    );
  }, 0);
}
