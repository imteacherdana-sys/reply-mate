import * as XLSX from "xlsx";
import { ChannelAdapter, PRIORITY_LABEL, ReviewRow } from "../channels/types";

export function buildResultWorkbook(
  parsedHeaders: string[],
  parsedRows: ReviewRow[],
  adapter: ChannelAdapter,
): XLSX.WorkBook {
  const newHeaders = [...parsedHeaders, adapter.resultColumns.priority, adapter.resultColumns.reply];
  const aoa: unknown[][] = [newHeaders];
  for (const row of parsedRows) {
    const baseRow = parsedHeaders.map((h) => (row.raw[h] ?? "") as unknown);
    const priorityCell = row.priority ? PRIORITY_LABEL[row.priority] : "";
    const replyCell = row.generatedReply ?? "";
    aoa.push([...baseRow, priorityCell, replyCell]);
  }
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "reviews");

  const colWidths = newHeaders.map((h) => {
    if (h === adapter.resultColumns.reply) return { wch: 60 };
    if (h === adapter.resultColumns.priority) return { wch: 12 };
    if (h.includes("리뷰") || h.includes("상품명")) return { wch: 40 };
    return { wch: 16 };
  });
  (ws as { ["!cols"]?: unknown[] })["!cols"] = colWidths;

  return wb;
}

export function downloadWorkbook(wb: XLSX.WorkBook, filename: string) {
  XLSX.writeFile(wb, filename, { bookType: "xlsx", type: "binary" });
}
