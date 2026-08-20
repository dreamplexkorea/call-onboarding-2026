# 드림플렉스 온보딩 포털 상세 구현 계획서 (Implementation Plan)

> **For Claude / AGY:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Driver.js 공식 문서(driverjs.com/docs/installation)의 타이포그래피, 3열 레이아웃, 코드 블록, 목차, 그리고 드림플렉스 캐릭터 로고 에셋을 100% 동일한 퀄리티로 재현한 사내 온보딩 가이드 웹 포털을 구축한다.

**Architecture:** Next.js 14+ App Router 기반으로 클라이언트 라우팅과 문서 렌더링을 구성한다. Driver.js 공식 스타일의 글로벌 타이포그래피(Inter + Pretendard + JetBrains Mono)와 테마(라이트/다크)를 적용하고, 실제 Driver.js 패키지를 연동하여 사이트 내 인터랙티브 스포트라이트 투어를 완벽 구동한다.

**Tech Stack:** Next.js, React, Tailwind CSS, Lucide React, Driver.js (`driver.js`), Shiki / Prism 스타일 코드 하이라이팅, 드림플렉스 브랜드 로고 에셋.

---

### Task 1: 프로젝트 환경 구성 및 에셋 세팅

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `public/assets/dreamplex-logo.png` (원본 `C:\Users\c\Desktop\초반키트\2_투명배경_얼굴채움.png` 복사)

**Step 1: package.json 및 의존성 정의**
Next.js 14, React 18/19, Tailwind CSS, Lucide React, driver.js 패키지 정의.

**Step 2: 드림플렉스 캐릭터 로고 에셋 복사**
`C:\Users\c\Desktop\초반키트\2_투명배경_얼굴채움.png`를 `public/assets/dreamplex-logo.png`로 복사.

**Step 3: Tailwind 및 폰트 설정**
Driver.js와 동일한 `Inter`, `Pretendard`, `JetBrains Mono` 폰트 스택 및 색상 토큰(Zinc 계열) 구성.

---

### Task 2: Driver.js 공식 스타일 글로벌 CSS 및 타이포그래피 구현

**Files:**
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`

**Step 1: globals.css 작성**
- Driver.js 공식 문서의 타이포그래피 규칙 완벽 적용:
  - Base font: `Inter`, `Pretendard`, `-apple-system`, `sans-serif`
  - Monospace font: `JetBrains Mono`, `Fira Code`, `monospace`
  - H1: 32px / 2rem, font-bold (700), tracking-tight
  - H2: 22px / 1.375rem, font-semibold (600), border-b border-zinc-200 pb-2 mt-10 mb-4
  - H3: 17px / 1.0625rem, font-semibold (600), mt-6 mb-2
  - Code Block: 배경색 `#18181b`, 13.5px, 탭 바, 라인 넘버, 클립보드 복사 버튼
  - Driver.js popover 스타일 오버라이드 (드림플렉스 폰트 적용)

**Step 2: 루트 레이아웃 (layout.tsx) 작성**
- HTML 메타데이터, 파비콘, 폰트 링크, 테마 프로바이더 및 글로벌 래퍼 구성.

---

### Task 3: 문서 데이터 모델 및 가이드 콘텐츠 정의

**Files:**
- Create: `src/data/docs.ts`

**Step 1: 드림플렉스 사내 가이드 문서 데이터 구조화**
- **Introduction**:
  - `welcome`: 환영 인사 및 드림플렉스 비전
  - `installation`: 개발 및 업무 환경 초기 셋업 (Driver.js docs와 동일한 형식)
  - `quick-start`: 10분 만에 첫 프로젝트 실행하기
- **Core Guides**:
  - `tools`: 사내 공용 툴(Notion, Google Workspace, GitHub) 사용 가이드
  - `conventions`: 코딩 스타일 및 브랜치 규칙
  - `security`: 보안 수칙 및 계정 관리
- **Resources**:
  - `faq`: 신규 입사자 자주 묻는 질문
  - `api`: 사내 API 및 배포 인프라 가이드

---

### Task 4: Driver.js 공식 스타일 컴포넌트 개발

**Files:**
- Create: `src/components/Header.tsx` (드림플렉스 로고, 단축키 검색창, 테마 토글, 투어 실행 버튼)
- Create: `src/components/Sidebar.tsx` (좌측 카테고리 트리, 액티브 하이라이트)
- Create: `src/components/TableOfContents.tsx` (우측 On this page 목차 & 스크롤스파이)
- Create: `src/components/CodeBlock.tsx` (npm/pnpm/yarn/bun 탭 전환, 원클릭 복사)
- Create: `src/components/Callout.tsx` (Note, Tip, Important, Warning 알림 박스)
- Create: `src/components/DriverTour.tsx` (Driver.js 라이브 투어 실행 엔진)
- Create: `src/components/SearchModal.tsx` (Ctrl+K 단축키 실시간 검색 모달)

**Step 1: Header 컴포넌트**
- 드림플렉스 캐릭터 로고 이미지 표시
- 검색 인풋 버튼 (`Ctrl+K` 배지 포함)
- [🚀 투어 시작하기] 버튼

**Step 2: CodeBlock 컴포넌트**
- 상단 패키지 매니저 탭 (npm, pnpm, yarn, bun)
- 깔끔한 다크 코드 윈도우 UI 및 복사 성공 피드백

**Step 3: DriverTour 컴포넌트**
- 실제 `driver.js` 라이브러리를 연동하여 헤더 로고 → 사이드바 → 본문 코드 블록 → 검색창을 순서대로 스포트라이트 안내하는 인터랙티브 투어 구현.

---

### Task 5: 메인 문서 뷰어 및 페이지 통합

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/app/docs/[slug]/page.tsx`

**Step 1: 메인 뷰어 구현**
- 3열 그리드 레이아웃 (Sidebar - Main Article - TableOfContents)
- 브레드크럼, 아티클 본문, 코드 블록, 콜아웃, 하단 이전/다음 문서 네비게이션 카드 결합.

---

### Task 6: 빌드 검증 및 브라우저 프리뷰 확인

**Step 1: 의존성 설치 및 빌드 테스트**
Run: `npm run build` or `npm run dev`
Expected: 에러 없이 정상 구동

**Step 2: UI 및 타이포그래피 검증**
- Driver.js 공식 문서 대비 폰트, 자간, 패딩, 코드 블록, 반응형 레이아웃 100% 일치 확인
- 드림플렉스 캐릭터 로고가 선명하게 렌더링되는지 확인
- Driver.js 인터랙티브 투어 실행 검증
