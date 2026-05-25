export type ProviderId = "gemini" | "openai" | "anthropic";

export interface ProviderConfig {
  id: ProviderId;
  apiKey: string;
  model?: string;
}

export const PROVIDER_LABEL: Record<ProviderId, string> = {
  gemini: "Gemini (무료 권장)",
  openai: "OpenAI (ChatGPT)",
  anthropic: "Claude",
};

export const DEFAULT_MODELS: Record<ProviderId, string> = {
  gemini: "gemini-1.5-flash",
  openai: "gpt-4o-mini",
  anthropic: "claude-haiku-4-5",
};

export interface GenerateInput {
  systemPrompt: string;
  userPrompt: string;
}

export interface ProviderClient {
  generate(input: GenerateInput): Promise<string>;
}
