"use client";
import { PRIORITY_LABEL, ReviewRow } from "@/lib/channels/types";

interface Props {
  rows: ReviewRow[];
  showAll?: boolean;
}

const ORDER: Record<string, number> = { urgent: 0, normal: 1, thanks: 2 };

export function ReviewPreview({ rows, showAll }: Props) {
  const sorted = [...rows].sort(
    (a, b) => (ORDER[a.priority ?? "thanks"] ?? 9) - (ORDER[b.priority ?? "thanks"] ?? 9),
  );
  const display = showAll ? sorted : sorted.slice(0, 5);
  const urgent = rows.filter((r) => r.priority === "urgent").length;
  const normal = rows.filter((r) => r.priority === "normal").length;
  const thanks = rows.filter((r) => r.priority === "thanks").length;

  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-sm">
        <Badge color="red">🔴 긴급 {urgent}</Badge>
        <Badge color="amber">🟡 일반 {normal}</Badge>
        <Badge color="green">🟢 감사 {thanks}</Badge>
        <span className="text-slate-500 self-center ml-1">합계 {rows.length}건</span>
      </div>
      <div className="space-y-2">
        {display.map((r, i) => (
          <div
            key={i}
            className={[
              "bg-white rounded-xl p-4 border-l-4 border border-slate-100",
              r.priority === "urgent"
                ? "border-l-red-400"
                : r.priority === "normal"
                  ? "border-l-amber-400"
                  : "border-l-green-400",
            ].join(" ")}
          >
            <div className="flex justify-between items-start gap-3 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-slate-500">
                  {r.priority && PRIORITY_LABEL[r.priority]} · {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)} ({r.rating})
                </div>
                <div className="font-semibold text-slate-900 truncate">{r.productName}</div>
              </div>
              <div className="text-xs text-slate-500">{r.buyerId} · {r.receivedAt}</div>
            </div>
            <div className="mt-2 text-sm text-slate-700 whitespace-pre-wrap bg-slate-50 rounded-md p-2.5">
              💬 {r.reviewText}
            </div>
            {r.generatedReply && (
              <div className="mt-2 text-sm text-violet-900 whitespace-pre-wrap bg-violet-50 rounded-md p-2.5">
                ✨ {r.generatedReply}
              </div>
            )}
          </div>
        ))}
        {!showAll && sorted.length > 5 && (
          <div className="text-center text-sm text-slate-500 py-2">
            ... 외 {sorted.length - 5}건 (상위 5건만 미리보기)
          </div>
        )}
      </div>
    </div>
  );
}

function Badge({ color, children }: { color: "red" | "amber" | "green"; children: React.ReactNode }) {
  const cls = {
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-700",
    green: "bg-green-100 text-green-700",
  }[color];
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>{children}</span>;
}
