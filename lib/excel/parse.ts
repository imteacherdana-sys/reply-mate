import * as XLSX from "xlsx";
import { detectChannel } from "../channels/detect";
import { ChannelAdapter, ReviewRow } from "../channels/types";

export interface ParsedFile {
  adapter: ChannelAdapter;
  headers: string[];
  rows: ReviewRow[];
  rawRows: unknown[][];
  originalWorkbook: XLSX.WorkBook;
  originalSheetName: string;
}

export async function parseExcel(file: File): Promise<ParsedFile> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const sheetName = wb.SheetNames[0];
  const ws = wb.Sheets[sheetName];
  const aoa: unknown[][] = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
  if (aoa.length === 0) {
    throw new Error("엑셀이 비어있습니다.");
  }
  const headers = (aoa[0] as unknown[]).map((h) => String(h ?? "").trim());
  const dataRows = aoa.slice(1).filter((r) => r.some((c) => String(c ?? "").trim() !== ""));

  const adapter = detectChannel(headers);
  if (!adapter) {
    throw new Error(
      `지원하지 않는 엑셀 형식입니다. 현재 ESM Plus 형식을 지원합니다.\n발견된 컬럼: ${headers.slice(0, 6).join(", ")}...`,
    );
  }
  const rows = adapter.parse(dataRows, headers);
  return { adapter, headers, rows, rawRows: dataRows, originalWorkbook: wb, originalSheetName: sheetName };
}
