import { GenerateInput, ProviderClient } from "./types";

export function createAnthropicClient(apiKey: string, model = "claude-haiku-4-5"): ProviderClient {
  return {
    async generate({ systemPrompt, userPrompt }: GenerateInput): Promise<string> {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model,
          max_tokens: 512,
          temperature: 0.85,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }],
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Claude API 오류 (${res.status}): ${errText.slice(0, 300)}`);
      }
      const data = await res.json();
      const text =
        data?.content?.[0]?.text ??
        (Array.isArray(data?.content)
          ? data.content.map((c: { text?: string }) => c.text ?? "").join("")
          : "");
      if (!text) throw new Error("Claude 응답이 비어있습니다.");
      return text.trim();
    },
  };
}
