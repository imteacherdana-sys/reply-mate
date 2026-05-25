import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "답글요정 — 리뷰 답글 AI 자동 생성기";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #f5f3ff 0%, #fce7f3 50%, #ffffff 100%)",
          fontFamily: "sans-serif",
          padding: "60px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "rgba(139, 92, 246, 0.12)",
            padding: "8px 18px",
            borderRadius: 999,
            color: "#6d28d9",
            fontSize: 22,
            fontWeight: 600,
            marginBottom: 36,
          }}
        >
          🎁 셀러 무료 · 본인 API 키 사용 · 서버 저장 X
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 26,
          }}
        >
          <div style={{ fontSize: 88 }}>✨</div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: "#1e1b4b",
              letterSpacing: "-0.02em",
            }}
          >
            답글요정
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 44,
            color: "#475569",
            lineHeight: 1.25,
            fontWeight: 500,
          }}
        >
          <span>리뷰 답글,</span>
          <span style={{ color: "#7c3aed", fontWeight: 700 }}>엑셀 하나로 끝.</span>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 50,
            display: "flex",
            gap: 22,
            fontSize: 24,
            color: "#64748b",
          }}
        >
          <span>📊 자동 분류</span>
          <span>·</span>
          <span>🤖 GEO·AIO·AIDC</span>
          <span>·</span>
          <span>🔒 브라우저에서만 처리</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
