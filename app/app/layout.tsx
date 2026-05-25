import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "답글 생성",
  description:
    "ESM Plus·스마트스토어 리뷰 엑셀을 업로드하고 GEO·AIO·AIDC 최적화 답글을 자동 생성. 결과는 엑셀과 HTML 복사 도우미로 다운로드.",
  alternates: { canonical: "/app" },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
