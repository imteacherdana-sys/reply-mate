import { ReviewRow } from "../channels/types";
import { createAnthropicClient } from "./anthropic";
import { createGeminiClient } from "./gemini";
import { createOpenAIClient } from "./openai";
import { buildUserPrompt, StoreContext, SYSTEM_PROMPT_TEXT } from "./prompt";
import { ProviderClient, ProviderConfig } from "./types";

export function makeClient(cfg: ProviderConfig): ProviderClient {
  switch (cfg.id) {
    case "gemini":
      return createGeminiClient(cfg.apiKey, cfg.model);
    case "openai":
      return createOpenAIClient(cfg.apiKey, cfg.model);
    case "anthropic":
      return createAnthropicClient(cfg.apiKey, cfg.model);
  }
}

export interface GenerateProgress {
  done: number;
  total: number;
  currentIndex: number;
  error?: string;
}

export interface GenerateOptions {
  client: ProviderClient;
  ctx?: StoreContext;
  onProgress?: (p: GenerateProgress) => void;
  concurrency?: number;
  delayMs?: number;
}

export async function generateRepliesFor(
  rows: ReviewRow[],
  opts: GenerateOptions,
): Promise<ReviewRow[]> {
  const { client, ctx, onProgress, delayMs = 250 } = opts;
  const total = rows.length;
  let done = 0;
  const result: ReviewRow[] = [];

  for (const row of rows) {
    try {
      const text = await client.generate({
        systemPrompt: SYSTEM_PROMPT_TEXT,
        userPrompt: buildUserPrompt(row, ctx),
      });
      result.push({ ...row, generatedReply: text });
      done++;
      onProgress?.({ done, total, currentIndex: row.rowIndex });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      result.push({ ...row, generatedReply: `[생성 실패] ${msg}` });
      done++;
      onProgress?.({ done, total, currentIndex: row.rowIndex, error: msg });
    }
    if (delayMs > 0 && done < total) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  return result;
}
