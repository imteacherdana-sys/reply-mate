import { ChannelAdapter } from "./types";

// 스마트스토어 실제 엑셀 샘플을 받는 즉시 컬럼 매핑 추가 예정.
// 현재는 검출만 되도록 알려진 후보 헤더로 placeholder.
const SMARTSTORE_MARKERS = ["답글여부", "리뷰내용"];

export const smartstoreAdapter: ChannelAdapter = {
  id: "smartstore",
  label: "스마트스토어",

  detect(headers) {
    return SMARTSTORE_MARKERS.every((m) =>
      headers.some((h) => (h ?? "").trim() === m),
    );
  },

  parse() {
    throw new Error(
      "스마트스토어 어댑터는 아직 준비 중입니다. 샘플 엑셀을 첨부해주시면 추가됩니다.",
    );
  },

  resultColumns: { priority: "우선순위", reply: "AI 답글 (GEO)" },
};
