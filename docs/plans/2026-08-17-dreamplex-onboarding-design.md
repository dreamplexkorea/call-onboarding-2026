# 드림플렉스 온보딩 공식 가이드 문서 포털 상세 설계서 (Design Specification)

## 1. 개요 및 목표
* **목표**: Driver.js 공식 문서([driverjs.com/docs/installation](https://driverjs.com/docs/installation))의 깔끔하고 세련된 UI/UX를 그대로 구현한 **드림플렉스(Dreamplex) 사내 온보딩 & 개발 가이드 포털** 구축.
* **디자인 레퍼런스**: Driver.js 공식 문서 레이아웃 (헤더 + 좌측 사이드바 트리 + 중앙 문서 및 코드 블록 + 우측 온페이지 목차 TOC).
* **브랜드 자산**: 드림플렉스 캐릭터 로고(`C:\Users\c\Desktop\초반키트\2_투명배경_얼굴채움.png`)를 상단 헤더 및 히어로 섹션에 정갈하게 배치.
* **디자인 원칙**: 불필요한 체크리스트, 진행률 바, 외부 문의 버튼을 모두 배제하고 **순수한 고품질 가이드 문서 및 코드 스니펫 중심의 미니멀 인터페이스** 유지.

---

## 2. 화면 구성 및 레이아웃 (Layout Architecture)

### 2.1 3열 반응형 레이아웃 구조

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│  [드림플렉스 캐릭터 로고]  Dreamplex Guides                [🔍 Search docs... Ctrl+K]  │
├───────────────────┬─────────────────────────────────────────────────┬──────────────────┤
│ 📂 Introduction   │ # 설치 및 환경 설정 (Installation)              │ 📌 On this page  │
│  • 시작하기       │ 드림플렉스 프로젝트를 세팅하고 시작하는 가이드  │  • 패키지 설치   │
│  • 설치 가이드    │                                                 │  • 초기 환경설정 │
│  • 빠른 시작      │ ```bash (탭: npm | pnpm | yarn | bun)           │  • 사내 툴 연동 │
│ 📂 Core Guides    │ npm install @dreamplex/core                     │  • 라이브 데모   │
│  • 프로젝트 구조  │ ``` [📋 Copy]                                   │                  │
│  • 환경 변수 설정 │                                                 │ [🚀 라이브 투어] │
│  • 코딩 컨벤션    │ ## 라이브 온보딩 투어 데모                      │                  │
│ 📂 Workflows      │ [▶️ Driver.js 인터랙티브 투어 실행하기]         │                  │
│  • Git & PR 규칙  │                                                 │                  │
│  • 배포 파이프라인│ > [!NOTE]                                       │                  │
│ 📂 Resources      │ > 사내 저장소 접근 권한은 관리자 승인 후 부여.  │                  │
└───────────────────┴─────────────────────────────────────────────────┴──────────────────┘
```

1. **상단 글로벌 헤더 (Global Header)**:
   - 좌측: 드림플렉스 캐릭터 로고(`2_투명배경_얼굴채움.png`) + `Dreamplex Guides` (또는 Onboarding)
   - 중앙: 모던 단축키 검색 바 (`Ctrl + K` / `Cmd + K`)
   - 우측: GitHub 저장소 링크 및 다크/라이트 테마 토글

2. **좌측 네비게이션 트리 (Left Navigation Sidebar - 260px)**:
   - **Introduction**: 시작하기 (Getting Started), 설치 가이드 (Installation), 빠른 셋업 (Quick Start)
   - **Core Guides**: 사내 툴 셋업, 프로젝트 아키텍처, 환경 변수(`.env`) 설정, 코딩 컨벤션
   - **Workflows**: Git 브랜치 전략 & PR 규칙, 코드 리뷰 가이드, 배포 파이프라인
   - **Resources**: 사내 공용 라이브러리 목록, API 레퍼런스, 유용한 단축키

3. **중앙 메인 콘텐츠 (Main Content Area)**:
   - 카테고리 브레드크럼(Breadcrumb)
   - 아티클 제목, 설명 요약
   - **Driver.js 공식 스타일 코드 블록**: 패키지 매니저 탭(npm / pnpm / yarn / bun / bash), 문법 하이라이팅, 원클릭 복사
   - **Driver.js 인터랙티브 가이드 투어 데모**: 온보딩 툴팁 및 스포트라이트 하이라이트 인터랙션 내장
   - **깃허브 스타일 알림 콜아웃**: Note, Tip, Important, Warning 박스
   - 이전 / 다음 페이지 이동 네비게이션 링크

4. **우측 온페이지 목차 (Right Table of Contents - 220px)**:
   - 현재 페이지의 H2 / H3 헤딩 실시간 스크롤 스파이(Scroll Spy)
   - 페이지 내 빠른 스크롤 이동 지원

---

## 3. 기술 스택 (Tech Stack)
* **Framework**: Next.js 14+ (App Router), React
* **Styling**: Tailwind CSS (Driver.js 미니멀 모노톤 테마 스타일)
* **Icons**: Lucide React
* **Interactive Tour**: `driver.js` + `driver.js/dist/driver.css`
* **Assets**: `public/assets/dreamplex-logo.png` (`2_투명배경_얼굴채움.png`)
