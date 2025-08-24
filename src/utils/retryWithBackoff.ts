import OpenAI from "openai";

export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options: { maxAttempts?: number; baseDelayMs?: number } = {}
): Promise<T> {
  const { maxAttempts = 4, baseDelayMs = 1000 } = options;
  let lastErr: unknown;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;

      const isRetryable =
        err instanceof OpenAI.RateLimitError ||
        err instanceof OpenAI.InternalServerError ||
        err instanceof OpenAI.APIConnectionTimeoutError;

      if (!isRetryable) throw err;

      const jitter = Math.random() * 500;
      const delay = baseDelayMs * 2 ** attempt + jitter;
      console.warn(
        `[content-gen] retryable error on attempt ${attempt + 1}: ${(err as Error).message} — retrying in ${Math.round(delay)}ms`
      );
      await new Promise((r) => setTimeout(r, delay));
    }
  }

  throw lastErr;
}
