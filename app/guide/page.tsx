import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "채널별 리뷰 엑셀 다운로드",
  description:
    "ESM Plus(지마켓·옥션)·스마트스토어·쿠팡 윙에서 리뷰 엑셀 받는 절차. 답글요정에 올려서 GEO 답글 자동 생성.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-5 py-10 w-full space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">📥 채널별 리뷰 엑셀 다운로드</h1>
          <p className="text-slate-600 mt-2">
            아래 단계로 엑셀을 받고 답글요정에 올려주세요.
          </p>
        </div>

        <Channel
          name="ESM Plus (지마켓 / 옥션)"
          status="ready"
          steps={[
            "ESM Plus 접속: https://www.esmplus.com",
            "왼쪽 메뉴 → 문의/리뷰 관리 → 리뷰 관리",
            "상단 필터에서 처리상태: 미처리 (또는 전체), 기간: 1년 권장",
            "검색 버튼 클릭",
            "우측 상단 [엑셀 다운로드] 클릭",
            "다운로드된 reviews.xlsx 파일을 답글요정에 업로드",
          ]}
        />

        <Channel
          name="스마트스토어 (네이버)"
          status="coming"
          steps={[
            "판매자센터 접속: https://sell.smartstore.naver.com",
            "왼쪽 메뉴 → 문의/리뷰관리 → 리뷰 관리",
            "리뷰작성일·답글여부 등 필터 설정 후 검색",
            "엑셀 다운로드",
            "(어댑터 추가 작업 중 — 샘플 엑셀 받는 즉시 지원 예정)",
          ]}
        />

        <Channel
          name="쿠팡 윙"
          status="coming"
          steps={[
            "쿠팡 윙 접속: https://wing.coupang.com",
            "리뷰 메뉴에서 리뷰 다운로드",
            "(어댑터 추가 작업 중 — 샘플 엑셀 받는 즉시 지원 예정)",
          ]}
        />

        <div className="text-center pt-4">
          <Link
            href="/app"
            className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            엑셀 올리러 가기 →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Channel({
  name,
  status,
  steps,
}: {
  name: string;
  status: "ready" | "coming";
  steps: string[];
}) {
  return (
    <div className="bg-white border border-violet-100 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h3 className="font-bold text-slate-900 text-lg">{name}</h3>
        {status === "ready" ? (
          <span className="text-xs font-medium bg-green-100 text-green-700 px-2.5 py-1 rounded-full">
            ✅ 지원중
          </span>
        ) : (
          <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
            🚧 준비중
          </span>
        )}
      </div>
      <ol className="space-y-1.5 text-sm text-slate-700 list-decimal pl-5">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  );
}
