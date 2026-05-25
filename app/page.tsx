import Link from "next/link";
import { Footer, Header } from "@/components/Header";

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-5 pt-16 pb-20 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-medium mb-5">
            🎁 셀러 무료 · 본인 API 키 사용 · 서버 데이터 저장 X
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            리뷰 답글, <span className="text-violet-600">엑셀 하나로 끝.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            ESM Plus·스마트스토어에서 받은 리뷰 엑셀을 올리면<br />
            GEO·AIO·AIDC 최적화된 답글을 자동으로 만들어드려요.<br />
            <span className="text-slate-500 text-sm">생성형 AI(ChatGPT·Perplexity·Cue)가 인용할 수 있는 형식</span>
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <Link
              href="/app"
              className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition"
            >
              지금 답글 만들기 →
            </Link>
            <Link
              href="/setup"
              className="bg-white hover:bg-violet-50 text-violet-700 font-semibold px-6 py-3 rounded-xl border border-violet-200 transition"
            >
              Gemini API 키 받는 법 (무료, 5분)
            </Link>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-5 pb-20">
          <div className="grid sm:grid-cols-3 gap-4">
            <Feature
              icon="📊"
              title="엑셀 한 장으로 시작"
              desc="ESM Plus·스마트스토어 리뷰 엑셀을 그대로 드래그앤드롭. 채널 자동 감지."
            />
            <Feature
              icon="🤖"
              title="GEO·AIO·AIDC 최적화"
              desc="AI 검색엔진이 상품 정보로 인용할 수 있도록 구체적 사실·실사용 시나리오·사용 팁을 자동 포함."
            />
            <Feature
              icon="🔒"
              title="서버 안 거침"
              desc="모든 처리는 브라우저에서. API 키와 리뷰 데이터가 우리 서버에 저장되지 않습니다."
            />
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-5 pb-20">
          <h2 className="text-2xl font-bold text-center mb-8">3단계로 끝</h2>
          <div className="space-y-4">
            <Step n={1} title="엑셀 다운로드" desc="ESM Plus 또는 스마트스토어에서 리뷰 엑셀 다운로드" />
            <Step n={2} title="업로드 + API 키 입력" desc="답글요정에 엑셀 올리고 Gemini API 키 한 번만 입력 (브라우저 저장)" />
            <Step n={3} title="결과 다운로드" desc="우선순위·답글이 추가된 엑셀 + 클립보드 복사 HTML 도우미 받기" />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/app"
              className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold px-7 py-3 rounded-xl shadow-sm transition"
            >
              ✨ 무료로 시작하기
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Feature({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-violet-100">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-xl p-5 border border-violet-100">
      <div className="shrink-0 w-9 h-9 rounded-full bg-violet-600 text-white font-bold flex items-center justify-center">
        {n}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-600">{desc}</p>
      </div>
    </div>
  );
}
