import { ChannelAdapter, ReviewRow, classifyPriority } from "./types";

const HEADER_MARKERS = ["답변 상태", "리뷰 노출 여부"];

function findCol(headers: string[], name: string): number {
  return headers.findIndex((h) => (h ?? "").trim() === name);
}

export const esmplusAdapter: ChannelAdapter = {
  id: "esmplus",
  label: "ESM Plus (지마켓/옥션)",

  detect(headers) {
    return HEADER_MARKERS.every((m) =>
      headers.some((h) => (h ?? "").trim() === m),
    );
  },

  parse(rows, headers) {
    const colStatus = findCol(headers, "답변 상태");
    const colName = findCol(headers, "상품명");
    const colRating = findCol(headers, "별점");
    const colReview = findCol(headers, "리뷰 내용");
    const colReply = findCol(headers, "답변 내용");
    const colProductNo = findCol(headers, "상품 번호");
    const colOrderNo = findCol(headers, "주문 번호");
    const colBuyerId = findCol(headers, "구매자 아이디");
    const colReceivedAt = findCol(headers, "접수일시");

    return rows.map((row, idx) => {
      const status = String(row[colStatus] ?? "").trim();
      const existingReply = String(row[colReply] ?? "").trim();
      const reviewText = String(row[colReview] ?? "")
        .replace(/\\n/g, "\n")
        .trim();
      const ratingRaw = row[colRating];
      const rating =
        typeof ratingRaw === "number"
          ? ratingRaw
          : parseInt(String(ratingRaw ?? "0"), 10) || 0;

      const review: ReviewRow = {
        rowIndex: idx + 2,
        productName: String(row[colName] ?? "").trim(),
        rating,
        reviewText,
        existingReply,
        productNo: String(row[colProductNo] ?? "").trim(),
        orderNo: String(row[colOrderNo] ?? "").trim(),
        buyerId: String(row[colBuyerId] ?? "").trim(),
        receivedAt: String(row[colReceivedAt] ?? "").trim(),
        status,
        needsReply: status === "미처리" && existingReply.length === 0,
        raw: Object.fromEntries(headers.map((h, i) => [h, row[i]])),
      };
      review.priority = classifyPriority(review);
      return review;
    });
  },

  resultColumns: {
    priority: "우선순위",
    reply: "AI 답글 (GEO)",
  },
};
