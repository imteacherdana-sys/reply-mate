import { GenerateInput, ProviderClient } from "./types";

export function createGeminiClient(apiKey: string, model = "gemini-1.5-flash"): ProviderClient {
  return {
    async generate({ systemPrompt, userPrompt }: GenerateInput): Promise<string> {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const body = {
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: {
          temperature: 0.85,
          maxOutputTokens: 512,
          topP: 0.95,
        },
      };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Gemini API 오류 (${res.status}): ${errText.slice(0, 300)}`);
      }
      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ??
        data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ??
        "";
      if (!text) {
        throw new Error("Gemini 응답이 비어있습니다. (안전 필터 차단 가능성)");
      }
      return text.trim();
    },
  };
}
