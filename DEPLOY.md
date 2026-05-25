# 답글요정 배포 가이드

## 1️⃣ GitHub에 코드 올리기

### 옵션 A: 자동 (GitHub CLI 사용, 추천)

이 머신에 `gh` 인증이 이미 돼있다면:

```powershell
cd C:\Users\atll\Desktop\ai실험실\reply-mate
gh repo create reply-mate --public --source=. --remote=origin --description "답글요정 — 셀러용 무료 GEO 리뷰 답글 자동 생성기"
git push -u origin main
```

→ `https://github.com/imteacherdana-sys/reply-mate` 가 생성되고 코드가 올라감.

### 옵션 B: 수동 (웹에서)

1. https://github.com/new 접속
2. **Repository name**: `reply-mate`
3. **Description**: `답글요정 — 셀러용 무료 GEO 리뷰 답글 자동 생성기`
4. **Public** 선택 (Vercel 무료 플랜은 public이 가장 깔끔)
5. README·.gitignore·license는 추가하지 마세요 (이미 있음)
6. **Create repository** 클릭
7. 만들어진 페이지의 명령어 복사 → PowerShell에 붙여넣기:
   ```powershell
   cd C:\Users\atll\Desktop\ai실험실\reply-mate
   git remote add origin https://github.com/imteacherdana-sys/reply-mate.git
   git branch -M main
   git push -u origin main
   ```

---

## 2️⃣ Vercel 배포

### 사전 준비
- 위 단계 완료 (코드가 GitHub에 올라가 있어야 함)
- Vercel 계정 (없으면 https://vercel.com 가서 **Continue with GitHub**)

### 배포 단계
1. https://vercel.com/new 접속
2. **Import Git Repository** 섹션에서 `reply-mate` 찾기
3. **Import** 클릭
4. 설정 화면:
   - **Framework Preset**: Next.js (자동 감지됨)
   - **Root Directory**: `./` (기본값)
   - **Build Command**: `next build` (기본값)
   - **Environment Variables**: **추가 안 함** ✅ (모든 처리가 클라이언트 사이드)
5. **Deploy** 클릭
6. 2~5분 대기 → 완료
7. `replymate-imteacherdanasys.vercel.app` 같은 URL 발급됨

### 자동 재배포
이후 `git push`만 하면 Vercel이 자동으로 새 버전 빌드·배포합니다.

---

## 3️⃣ 커스텀 도메인 연결 (선택)

### 도메인 구매
- [가비아](https://www.gabia.com) / [후이즈](https://domain.whois.co.kr) / [Namecheap](https://namecheap.com)
- 추천 도메인 후보:
  - `dapyojeong.com` (답글요정 영문)
  - `dapyojeong.kr` (한국 한정, 더 저렴)
  - `reply-mate.com` / `replymate.co.kr`
- 가격: `.com` ~1만 5천원/년, `.kr` ~1만원/년

### Vercel에 연결
1. Vercel 대시보드 → 프로젝트 → **Settings → Domains**
2. 구매한 도메인 입력 → **Add**
3. 안내된 DNS 레코드를 도메인 등록업체 관리 페이지에 입력:
   - Vercel이 알려주는 `A` 레코드 (예: `76.76.21.21`)
   - 또는 `CNAME` 레코드 (예: `cname.vercel-dns.com`)
4. DNS 전파 대기 (보통 10분~몇 시간)
5. 자동으로 HTTPS 인증서 발급됨

### 환경변수 (도메인 연결 후)
Vercel 대시보드 → Settings → Environment Variables에 추가:

```
NEXT_PUBLIC_SITE_URL = https://본인도메인.com
```

이거 추가하면 sitemap·robots·OG 메타에 정확한 URL이 들어감.
재배포 한 번 필요: `git commit --allow-empty -m "trigger redeploy" && git push`

---

## 4️⃣ 검색엔진 등록

### 구글 서치 콘솔
1. https://search.google.com/search-console
2. **Add Property** → 도메인 입력
3. 소유권 확인 (DNS TXT 레코드 또는 HTML 파일 업로드)
4. **Sitemaps** 메뉴 → `https://본인도메인.com/sitemap.xml` 제출

### 네이버 웹마스터 도구
1. https://searchadvisor.naver.com
2. 사이트 등록 → 소유권 확인
3. **요청 → 사이트맵 제출**
4. **요청 → 웹페이지 수집** 으로 빠른 인덱싱

---

## 트러블슈팅

### Vercel 빌드 실패 시
- 빌드 로그 확인 (보통 TypeScript 에러)
- 로컬에서 `npm run build` 먼저 통과시키고 푸시

### OG 이미지가 카톡에서 안 보일 때
- 카톡 캐시 문제 — `https://developers.kakao.com/tool/clear/og` 에서 캐시 삭제
- 페이스북 디버거: https://developers.facebook.com/tools/debug/

### 무료 한도 초과 우려
- Vercel 무료 플랜: 월 100GB 트래픽 / 100GB-Hours 함수 실행
- 답글요정은 모든 처리가 클라이언트 사이드라 실제 사용량은 정적 파일 다운로드 수준
- 월 5만~10만 방문 정도까지는 무료로 충분
