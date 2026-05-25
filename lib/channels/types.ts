export type Priority = "urgent" | "normal" | "thanks";

export const PRIORITY_LABEL: Record<Priority, string> = {
  urgent: "🔴 긴급",
  normal: "🟡 일반",
  thanks: "🟢 감사",
};

export type ChannelId = "esmplus" | "smartstore" | "coupang" | "unknown";

export const CHANNEL_LABEL: Record<ChannelId, string> = {
  esmplus: "ESM Plus (지마켓/옥션)",
  smartstore: "스마트스토어",
  coupang: "쿠팡",
  unknown: "알 수 없음",
};

export interface ReviewRow {
  rowIndex: number;
  productName: string;
  rating: number;
  reviewText: string;
  existingReply: string;
  productNo: string;
  orderNo: string;
  buyerId: string;
  receivedAt: string;
  status: string;
  priority?: Priority;
  generatedReply?: string;
  needsReply: boolean;
  raw: Record<string, unknown>;
}

export interface ChannelAdapter {
  id: ChannelId;
  label: string;
  detect(headers: string[]): boolean;
  parse(rows: unknown[][], headers: string[]): ReviewRow[];
  resultColumns: { priority: string; reply: string };
}

export function classifyPriority(row: ReviewRow): Priority {
  const text = row.reviewText.toLowerCase();
  const negativeKeywords = [
    "불량", "환불", "교환", "최악", "실망", "별로", "쓰레기",
    "불만", "사기", "엉터리", "고장", "파손", "문제", "이상해",
    "안 와", "안왔", "늦어", "지연", "오배송", "다른 상품",
  ];
  const hasNegative = negativeKeywords.some((k) => text.includes(k));
  if (row.rating <= 2 || (row.rating <= 3 && hasNegative)) return "urgent";
  if (row.rating <= 4) return "normal";
  return "thanks";
}
