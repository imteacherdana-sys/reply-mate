import Link from "next/link";

export function Header() {
  return (
    <header className="w-full border-b border-violet-100 bg-white/70 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-violet-700">
          <span className="text-2xl">✨</span>
          <span>답글요정</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-slate-600">
          <Link href="/app" className="hover:text-violet-700">답글 생성</Link>
          <Link href="/setup" className="hover:text-violet-700">API 키 발급</Link>
          <Link href="/guide" className="hover:text-violet-700">엑셀 다운로드</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-violet-100 bg-white/50 py-6 text-center text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-5 space-y-1">
        <div>✨ 답글요정 — 셀러를 위한 무료 GEO 리뷰 답글 자동 생성기</div>
        <div>API 키는 브라우저에만 저장됩니다. 리뷰 데이터는 우리 서버를 거치지 않습니다.</div>
      </div>
    </footer>
  );
}
