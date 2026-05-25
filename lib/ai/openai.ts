import { GenerateInput, ProviderClient } from "./types";

export function createOpenAIClient(apiKey: string, model = "gpt-4o-mini"): ProviderClient {
  return {
    async generate({ systemPrompt, userPrompt }: GenerateInput): Promise<string> {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.85,
          max_tokens: 512,
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`OpenAI API 오류 (${res.status}): ${errText.slice(0, 300)}`);
      }
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content ?? "";
      if (!text) throw new Error("OpenAI 응답이 비어있습니다.");
      return text.trim();
    },
  };
}
