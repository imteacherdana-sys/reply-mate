# ✨ 답글요정 (Reply Mate)

엑셀 한 장으로 끝나는 GEO·AIO·AIDC 최적화 리뷰 답글 자동 생성기.
ESM Plus·스마트스토어 셀러를 위한 무료 웹 서비스.

## 핵심 특징

- 🆓 **셀러 무료** — 사용자가 본인 Gemini API 키 사용 (일 1,500회 무료)
- 🔒 **서버 안 거침** — 엑셀 데이터·API 키 모두 브라우저에서만 처리
- 🤖 **다중 AI 지원** — Gemini(무료) / OpenAI / Claude (BYOK)
- 📊 **다채널 자동 감지** — ESM Plus(지원중) / 스마트스토어·쿠팡(준비중)
- 🎯 **GEO·AIO·AIDC 최적화** — 생성형 AI 검색엔진이 인용할 수 있는 형식

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 접속.

## 빌드 / 배포

```bash
npm run build
npm start
```

### Vercel 배포 (무료)

1. GitHub에 푸시
2. https://vercel.com 접속 → Import Project
3. 환경변수 설정 **불필요** (모든 처리가 클라이언트 사이드)
4. Deploy 클릭 → 5분 내 라이브

## 채널 어댑터 추가하기

`lib/channels/`에 새 어댑터 파일을 만들고 `ChannelAdapter` 인터페이스 구현:

```ts
// lib/channels/yourchannel.ts
import { ChannelAdapter } from "./types";

export const yourChannelAdapter: ChannelAdapter = {
  id: "yourchannel",
  label: "채널명",
  detect(headers) { /* 헤더로 채널 식별 */ },
  parse(rows, headers) { /* ReviewRow[]로 정규화 */ },
  resultColumns: { priority: "우선순위", reply: "AI 답글 (GEO)" },
};
```

그리고 `lib/channels/detect.ts`의 `ADAPTERS` 배열에 추가.

## 폴더 구조

```
app/
  page.tsx              # 랜딩 /
  app/page.tsx          # 메인 앱 /app
  setup/page.tsx        # API 키 가이드 /setup
  guide/page.tsx        # 채널 가이드 /guide
components/
  Header.tsx
  FileUpload.tsx
  ApiKeyForm.tsx
  ReviewPreview.tsx
lib/
  channels/             # 채널 어댑터
    types.ts
    detect.ts
    esmplus.ts
    smartstore.ts (stub)
    coupang.ts (stub)
  ai/                   # AI 프로바이더
    types.ts
    prompt.ts           # GEO/AIO/AIDC 시스템 프롬프트
    gemini.ts
    openai.ts
    anthropic.ts
    generate.ts
  excel/
    parse.ts            # 엑셀 파싱
    write.ts            # 결과 엑셀 생성
    html.ts             # HTML 도우미 생성
```

## 라이선스

MIT
