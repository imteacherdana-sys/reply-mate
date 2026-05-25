"use client";
import { useEffect, useState } from "react";
import { DEFAULT_MODELS, PROVIDER_LABEL, ProviderId } from "@/lib/ai/types";

const STORAGE_KEY = "replymate_provider_v1";

export interface ProviderState {
  id: ProviderId;
  apiKey: string;
  model: string;
}

interface Props {
  value: ProviderState;
  onChange: (v: ProviderState) => void;
}

export function loadProviderFromStorage(): ProviderState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<ProviderState>;
    if (!v.id || !v.apiKey) return null;
    return {
      id: v.id as ProviderId,
      apiKey: v.apiKey,
      model: v.model || DEFAULT_MODELS[v.id as ProviderId],
    };
  } catch {
    return null;
  }
}

export function saveProviderToStorage(s: ProviderState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

export function ApiKeyForm({ value, onChange }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (value.apiKey) saveProviderToStorage(value);
  }, [value]);

  return (
    <div className="bg-white border border-violet-100 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className="font-bold text-slate-900">🔑 AI 제공자</h3>
        <a href="/setup" target="_blank" className="text-xs text-violet-600 hover:underline">
          Gemini API 키 발급 가이드 →
        </a>
      </div>

      <div className="grid sm:grid-cols-3 gap-2">
        {(Object.keys(PROVIDER_LABEL) as ProviderId[]).map((id) => (
          <button
            key={id}
            onClick={() => onChange({ ...value, id, model: DEFAULT_MODELS[id] })}
            className={[
              "border rounded-lg px-3 py-2 text-sm font-medium transition text-left",
              value.id === id
                ? "border-violet-500 bg-violet-50 text-violet-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-violet-300",
            ].join(" ")}
          >
            <div>{PROVIDER_LABEL[id]}</div>
            <div className="text-xs text-slate-500 mt-0.5">{DEFAULT_MODELS[id]}</div>
          </button>
        ))}
      </div>

      <div>
        <label className="text-xs text-slate-600 block mb-1">API 키</label>
        <div className="flex gap-2">
          <input
            type={show ? "text" : "password"}
            value={value.apiKey}
            onChange={(e) => onChange({ ...value, apiKey: e.target.value })}
            placeholder={value.id === "gemini" ? "AIza... (Google AI Studio에서 발급)" : "sk-..."}
            className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
          />
          <button
            onClick={() => setShow((s) => !s)}
            className="px-3 text-sm text-slate-500 hover:text-slate-700"
            type="button"
          >
            {show ? "숨김" : "표시"}
          </button>
        </div>
        <div className="text-xs text-slate-500 mt-1.5">
          🔒 API 키는 이 브라우저에만 저장됩니다. 우리 서버로 전송되지 않습니다.
        </div>
      </div>
    </div>
  );
}
