# 드림플렉스 온보딩 & 기술 문서 디자인 시스템 가이드 (CLAUDE.md)

본 문서는 **드림플렉스(Dreamplex) 온보딩 포털**의 디자인 일관성을 영구적으로 유지하기 위한 표준 가이드입니다. 향후 새로운 문서를 추가하거나 기존 UI를 수정할 때 이 규칙을 엄격히 준수해야 합니다.

---

## 1. 브랜드 및 헤더 (Header) 디자인 규칙

- **로고 에셋**: `public/assets/dreamplex-logo.png`
  - 이미지 자체에 안경 쓴 캐릭터와 필기체 `Deamplex` 텍스트가 함께 포함되어 있습니다.
  - **절대 로고 옆에 별도의 텍스트(예: "Dreamplex", "Guides" 등)를 중복으로 넣지 마세요.**
  - `h-9` 높이의 단일 이미지 로고만 단독으로 렌더링합니다.
- **헤더 구성 요소 (3개만 유지)**:
  1. 좌측: 드림플렉스 단일 이미지 로고 (클릭 시 홈 이동)
  2. 중앙: 단축키 지원 검색창 (`Ctrl + K` / `Cmd + K` 뱃지 포함)
  3. 우측: `[사이트 둘러보기]` (Driver.js 투어 실행 버튼)
- **금지 요소**: 슬랙 문의하기, 깃허브 아이콘, 기타 외부 링크 아이콘 등은 추가하지 않습니다.

---

## 2. 글로벌 타이포그래피 (Typography) 및 색상 토큰

Driver.js 공식 문서([driverjs.com](https://driverjs.com))와 100% 동일한 서체 계층을 유지합니다.

- **폰트 패밀리**:
  - 본문 서체: `Pretendard`, `Inter`, `-apple-system`, `sans-serif`
  - 코드 서체: `JetBrains Mono`, `Fira Code`, `ui-monospace`, `monospace`
- **제목 및 텍스트 스타일**:
  - **문서 제목 (H1)**: `text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-3`
  - **문서 요약문 (Lead Text)**: `text-base text-zinc-600 leading-relaxed mb-8 border-b border-zinc-200 pb-6`
  - **섹션 소제목 (H2)**: `text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight border-b border-zinc-200 pb-2 mt-8 mb-3`
  - **소소제목 (H3)**: `text-lg font-semibold text-zinc-900 mt-6 mb-2`
  - **일반 본문 (Paragraph)**: `text-[15px] text-zinc-700 leading-relaxed whitespace-pre-line` (줄간격 1.7)
  - **인라인 코드 (`<code>`)**: `bg-[#f4f4f5] text-[#09090b] px-1.5 py-0.5 rounded border border-[#e4e4e7] font-mono text-[0.875em]`
  - **불릿 리스트 (`<ul>`)**: `list-disc pl-5 space-y-1.5 text-[15px] text-zinc-700 leading-relaxed`

---

## 3. UI 컴포넌트 표준 상세 스펙

모든 문서 페이지는 `src/data/docs.ts`를 통해 선언적으로 렌더링되며, 아래의 표준 컴포넌트 디자인을 사용합니다.

### 3.1 테이블 (Table) 디자인 (예: 필수 요구 사양 안내 표)
반응형 둥근 외곽선 박스와 스트라이프 호버가 적용된 깔끔한 데이터 테이블입니다.
- **컨테이너**: `my-5 overflow-x-auto rounded-xl border border-zinc-200 shadow-xs`
- **테이블 헤더 (`<thead>`)**: `bg-zinc-50 border-b border-zinc-200 text-xs uppercase font-bold text-zinc-500`
- **테이블 본문 (`<tbody>`)**: `divide-y divide-zinc-200 bg-white`
- **행 호버 (`<tr>`)**: `hover:bg-zinc-50/50`
- **셀 패딩 (`<th>`, `<td>`)**: `px-4 py-3`
- **첫 번째 컬럼 강조**: `font-semibold text-zinc-900`

### 3.2 코드 블록 (CodeBlock) 디자인
다크 윈도우 스타일, 상단 패키지 매니저 탭 전환, 원클릭 복사 버튼이 필수입니다.
- **외곽 컨테이너**: `my-5 overflow-hidden rounded-xl border border-zinc-800 bg-[#18181b] text-zinc-200 shadow-md`
- **상단 탭 바**: `border-b border-zinc-800 bg-[#121214] px-4 py-2`
  - 지원 탭: `npm`, `pnpm`, `yarn`, `bun` (활성 탭: `bg-zinc-800 text-white font-semibold`)
- **복사 버튼**: 우측 상단 배치, 클릭 시 2초간 "복사됨!" 및 체크 아이콘 피드백
- **코드 폰트**: `text-[13.5px] leading-relaxed font-mono text-zinc-100 p-4`

### 3.3 알림 콜아웃 (Callout) 디자인
깃허브 / Driver.js 스타일의 4가지 알림 박스입니다.
- **`tip`**: `border-emerald-200 bg-emerald-50/60 text-emerald-950` (초록색 전구 아이콘)
- **`important`**: `border-purple-200 bg-purple-50/60 text-purple-950` (보라색 알림 아이콘)
- **`warning`**: `border-amber-200 bg-amber-50/60 text-amber-950` (주황색 경고 아이콘)
- **`note`**: `border-blue-200 bg-blue-50/60 text-blue-950` (파란색 정보 아이콘)

### 3.4 인터랙티브 투어 & 샌드박스 (Driver.js)
- Driver.js 팝오버는 `--driver-popover-font-family: var(--font-sans)` 폰트를 따릅니다.
- 버튼 문구: `다음 →`, `← 이전`, `완료하기 🎉`
- 실시간 하이라이트 테스트 샌드박스(`InteractivePlayground`) 지원

---

## 4. 사이드바 및 목차 (TOC) 규칙

- **좌측 네비게이션 트리 (Sidebar)**:
  - 카테고리 헤더: `text-xs font-bold tracking-wider text-zinc-400 uppercase`
  - 활성 아이템: `bg-zinc-100 text-zinc-950 font-semibold` + 우측 검은 점 인디케이터
  - 모바일에서는 햄버거 메뉴를 통한 슬라이드 드로어로 지원
- **우측 온페이지 목차 (Table of Contents)**:
  - `On this page` 헤더 + 문서 내 H2/H3 실시간 스크롤 스파이
  - 현재 보고 있는 섹션에 `border-l-2 border-zinc-900 font-semibold text-zinc-950` 하이라이트 적용
  - 하단 `맨 위로 이동` 퀵 버튼 포함

---

## 5. 금지 사항 (Anti-Patterns)
1. **체크리스트 & 진행도 바 추가 금지**: 사용자의 학습 흐름을 방해하지 않는 순수 기술 가이드 문서 포털 스타일을 유지합니다.
2. **슬랙/외부 문의 팝업 금지**: 문서와 코드 가이드에 온전히 집중하도록 불필요한 외부 버튼을 넣지 않습니다.
3. **임의의 폰트/알록달록한 색상 사용 금지**: 기본 모노톤(Zinc), 모던 화이트 테마를 깨뜨리지 않습니다.
4. **로고 텍스트 중복 금지**: 로고 이미지 옆에 텍스트를 추가하지 않습니다.

---

## 6. 새 문서 추가 방법

새로운 기술 가이드를 추가할 때는 `src/data/docs.ts`의 `DOCS_DATA` 배열에 아래 형식으로 항목을 추가합니다:

```typescript
{
  id: 'new-guide-id',
  slug: 'new-guide-slug',
  title: '가이드 제목 (English Title)',
  description: '가이드 한줄 요약 설명',
  category: 'Core Guides', // 카테고리명
  headings: [
    { id: 'section-1', text: '섹션 소제목', level: 2 },
  ],
  content: {
    lead: '가이드 도입부 상세 설명 문구',
    sections: [
      {
        heading: '섹션 소제목',
        headingId: 'section-1',
        text: '상세 설명 본문',
        code: {
          tabs: [
            { name: 'npm', lang: 'bash', code: 'npm install ...' },
            { name: 'pnpm', lang: 'bash', code: 'pnpm add ...' }
          ]
        },
        callout: {
          type: 'tip',
          title: 'Tip',
          message: '유용한 팁 설명'
        },
        table: {
          headers: ['항목', '값', '설명'],
          rows: [
            ['사양', 'v20.x', '권장 버전']
          ]
        }
      }
    ]
  }
}
```
