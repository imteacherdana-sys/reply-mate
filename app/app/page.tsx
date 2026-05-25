"use client";
import { useEffect, useMemo, useState } from "react";
import { ApiKeyForm, loadProviderFromStorage, ProviderState } from "@/components/ApiKeyForm";
import { FileUpload } from "@/components/FileUpload";
import { Footer, Header } from "@/components/Header";
import { ReviewPreview } from "@/components/ReviewPreview";
import { generateRepliesFor, makeClient } from "@/lib/ai/generate";
import { DEFAULT_MODELS } from "@/lib/ai/types";
import { ChannelAdapter, CHANNEL_LABEL, ReviewRow } from "@/lib/channels/types";
import { buildHtmlHelper, downloadBlob } from "@/lib/excel/html";
import { parseExcel } from "@/lib/excel/parse";
import { buildResultWorkbook, downloadWorkbook } from "@/lib/excel/write";

type Phase = "idle" | "parsed" | "generating" | "done";

export default function AppPage() {
  const [provider, setProvider] = useState<ProviderState>({
    id: "gemini",
    apiKey: "",
    model: DEFAULT_MODELS.gemini,
  });
  const [phase, setPhase] = useState<Phase>("idle");
  const [adapter, setAdapter] = useState<ChannelAdapter | null>(null);
  const [headers, setHeaders] = useState<string[]>([]);
  const [allRows, setAllRows] = useState<ReviewRow[]>([]);
  const [storeName, setStoreName] = useState("");
  const [brandTone, setBrandTone] = useState("친근하고 전문적, 공감 우선");
  const [includeReplied, setIncludeReplied] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number; err?: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadProviderFromStorage();
    if (loaded) setProvider(loaded);
  }, []);

  const targetRows = useMemo(
    () => (includeReplied ? allRows : allRows.filter((r) => r.needsReply)),
    [allRows, includeReplied],
  );

  async function handleFile(file: File) {
    setErrorMsg(null);
    try {
      const parsed = await parseExcel(file);
      setAdapter(parsed.adapter);
      setHeaders(parsed.headers);
      setAllRows(parsed.rows);
      setPhase("parsed");
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
    }
  }

  async function handleGenerate() {
    if (!provider.apiKey.trim()) {
      setErrorMsg("API 키를 먼저 입력해주세요.");
      return;
    }
    if (targetRows.length === 0) {
      setErrorMsg("처리할 리뷰가 없습니다.");
      return;
    }
    setErrorMsg(null);
    setPhase("generating");
    setProgress({ done: 0, total: targetRows.length });
    try {
      const client = makeClient(provider);
      const generated = await generateRepliesFor(targetRows, {
        client,
        ctx: { storeName: storeName || undefined, brandTone: brandTone || undefined },
        onProgress: (p) =>
          setProgress({ done: p.done, total: p.total, err: p.error }),
      });

      const byIndex = new Map(generated.map((g) => [g.rowIndex, g]));
      setAllRows((prev) =>
        prev.map((r) => byIndex.get(r.rowIndex) ?? r),
      );
      setPhase("done");
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
      setPhase("parsed");
    }
  }

  function handleDownload() {
    if (!adapter) return;
    const generatedRows = allRows.filter((r) => r.generatedReply);
    if (generatedRows.length === 0) return;
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");

    const wb = buildResultWorkbook(headers, allRows, adapter);
    downloadWorkbook(wb, `replymate_${adapter.id}_${date}.xlsx`);

    const html = buildHtmlHelper(allRows, `답글요정 — ${CHANNEL_LABEL[adapter.id]} 답글 도우미`);
    downloadBlob(html, `replymate_답글복사_${date}.html`);
  }

  function handleReset() {
    setPhase("idle");
    setAdapter(null);
    setHeaders([]);
    setAllRows([]);
    setProgress(null);
    setErrorMsg(null);
  }

  return (
    <>
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-5 py-10 w-full space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">✨ 답글 생성</h1>
          <p className="text-slate-600 mt-1">엑셀 한 장으로 GEO 최적화 답글을 만들어드려요.</p>
        </div>

        <ApiKeyForm value={provider} onChange={setProvider} />

        {phase === "idle" && <FileUpload onFile={handleFile} />}

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-sm whitespace-pre-wrap">
            ⚠️ {errorMsg}
          </div>
        )}

        {phase !== "idle" && adapter && (
          <div className="bg-white border border-violet-100 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center flex-wrap gap-3">
              <div>
                <div className="text-xs text-slate-500">감지된 채널</div>
                <div className="font-bold text-violet-700">{CHANNEL_LABEL[adapter.id]}</div>
              </div>
              <button
                onClick={handleReset}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                다른 파일 올리기
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-600 block mb-1">스토어명 (선택)</label>
                <input
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="예: 미뉴트리 공식스토어"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 block mb-1">브랜드 톤 (선택)</label>
                <input
                  value={brandTone}
                  onChange={(e) => setBrandTone(e.target.value)}
                  placeholder="예: 친근하고 전문적"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={includeReplied}
                onChange={(e) => setIncludeReplied(e.target.checked)}
              />
              이미 답글이 달린 리뷰도 다시 생성
            </label>

            <div className="pt-2">
              <div className="text-sm text-slate-700 mb-2">
                미리보기 ({targetRows.length}건 처리 예정)
              </div>
              <ReviewPreview rows={targetRows} showAll={phase === "done"} />
            </div>

            {phase === "parsed" && (
              <button
                onClick={handleGenerate}
                disabled={targetRows.length === 0 || !provider.apiKey.trim()}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl disabled:bg-slate-300 disabled:cursor-not-allowed transition"
              >
                ✨ {targetRows.length}건 답글 생성 시작
              </button>
            )}

            {phase === "generating" && progress && (
              <div className="space-y-2 pt-1">
                <div className="bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-violet-500 to-pink-500 h-full transition-all"
                    style={{ width: `${(progress.done / progress.total) * 100}%` }}
                  />
                </div>
                <div className="text-sm text-slate-600 text-center">
                  생성 중... {progress.done} / {progress.total}
                  {progress.err && <span className="text-red-600"> · 최근 오류: {progress.err.slice(0, 60)}</span>}
                </div>
              </div>
            )}

            {phase === "done" && (
              <div className="space-y-3 pt-2">
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 text-sm">
                  ✅ {allRows.filter((r) => r.generatedReply).length}건 답글 생성 완료!
                </div>
                <button
                  onClick={handleDownload}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition"
                >
                  📥 결과 엑셀 + HTML 도우미 다운로드
                </button>
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
