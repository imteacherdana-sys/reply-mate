import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Gemini API 키 발급 가이드",
  description:
    "Google AI Studio에서 무료 Gemini API 키 발급받는 5분 단계별 안내. 신용카드 등록 없이 일 1,500회 무료.",
  alternates: { canonical: "/setup" },
};

export default function SetupPage() {
  return (
    <>
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-5 py-10 w-full space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">🔑 Gemini API 키 발급하기</h1>
          <p className="text-slate-600 mt-2 leading-relaxed">
            구글 계정만 있으면 <strong className="text-violet-700">무료로 발급</strong>받을 수 있어요.
            <br />Gemini 1.5 Flash 무료 티어는 <strong>일 1,500회</strong>까지 사용 가능 (셀러 한 명에겐 사실상 무제한).
          </p>
        </div>

        <Step n={1} title="Google AI Studio 접속">
          <p className="text-slate-700">
            아래 링크에 들어가서 구글 계정으로 로그인하세요.
          </p>
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener"
            className="inline-block mt-2 text-violet-700 font-semibold hover:underline"
          >
            👉 https://aistudio.google.com/apikey
          </a>
        </Step>

        <Step n={2} title='"Create API Key" 또는 "API 키 만들기" 버튼 클릭'>
          <p className="text-slate-700">
            화면 상단의 파란색 버튼을 누르세요. 처음이면 약관 동의 화면이 한 번 뜹니다.
          </p>
        </Step>

        <Step n={3} title="새 프로젝트 선택 (또는 기존 프로젝트)">
          <p className="text-slate-700">
            팝업에서 <strong>"Create API key in new project"</strong>를 선택하면 자동으로 새 프로젝트가 만들어집니다.
            (이미 다른 구글 프로젝트가 있으면 거기에 추가해도 됩니다.)
          </p>
        </Step>

        <Step n={4} title="생성된 API 키 복사">
          <p className="text-slate-700">
            <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">AIzaSy...</code> 형식의 키가 표시됩니다.
            우측의 복사 버튼을 누르세요.
          </p>
          <div className="mt-2 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-900">
            ⚠️ 이 키는 다시 표시되지 않습니다. 안전한 곳(메모장·비밀번호 관리자)에 따로 저장해두세요.
          </div>
        </Step>

        <Step n={5} title="답글요정에 붙여넣기">
          <p className="text-slate-700">
            답글요정 메인 앱의 <strong>API 키</strong> 칸에 붙여넣으면 끝!
            <br />API 키는 이 브라우저에만 저장되고, 우리 서버로 전송되지 않습니다.
          </p>
          <Link
            href="/app"
            className="inline-block mt-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-2.5 rounded-lg transition"
          >
            답글 생성하러 가기 →
          </Link>
        </Step>

        <div className="bg-violet-50 border border-violet-200 rounded-2xl p-5">
          <h3 className="font-bold text-violet-900">💰 정말 무료인가요?</h3>
          <ul className="mt-2 space-y-1 text-sm text-violet-900 list-disc pl-5">
            <li>Gemini 1.5 Flash 무료 티어: 분당 15회, 일 1,500회</li>
            <li>요청 결제 카드 등록 <strong>불필요</strong> (무료 한도 안에서)</li>
            <li>리뷰 100건 처리해도 무료 한도의 7%만 사용</li>
            <li>OpenAI/Claude는 본인 계정 사용량만큼 본인 부담</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 w-9 h-9 rounded-full bg-violet-600 text-white font-bold flex items-center justify-center">
        {n}
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-slate-900 mb-1.5">{title}</h3>
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
