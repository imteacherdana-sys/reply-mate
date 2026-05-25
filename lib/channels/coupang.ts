import { ChannelAdapter } from "./types";

// 쿠팡 윙 리뷰 엑셀 샘플 받는 즉시 추가 예정.
const COUPANG_MARKERS = ["판매자 답글", "리뷰 평점"];

export const coupangAdapter: ChannelAdapter = {
  id: "coupang",
  label: "쿠팡",

  detect(headers) {
    return COUPANG_MARKERS.some((m) =>
      headers.some((h) => (h ?? "").trim() === m),
    );
  },

  parse() {
    throw new Error(
      "쿠팡 어댑터는 아직 준비 중입니다. 샘플 엑셀을 첨부해주시면 추가됩니다.",
    );
  },

  resultColumns: { priority: "우선순위", reply: "AI 답글 (GEO)" },
};
