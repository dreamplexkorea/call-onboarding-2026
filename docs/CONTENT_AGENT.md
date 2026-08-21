# 콘텐츠 에이전트 계약

작업 폴더: `C:\Users\c\Desktop\전화온보딩`
원문: `docs/source/*.md`
타입: `src/data/types.ts`의 `DocItem`, `ContentBlock`
스키마 필드(`id` `slug` `navLabel` `title` `category` `sourceFiles`)는 기존 파일 값을 **그대로** 둔다. `headings`와 `content.blocks`만 원문 전수로 채운다.

## 금지
- `src/app/page.tsx` `docs.ts` `types.ts` `components/` 수정 금지. 자기 섹션 ts만 덮어쓴다.
- 마크다운 렌더러 추가 금지.
- `prose.paragraphs`와 모든 문자열에 `# 제목`, `**굵게**`, ` ``` `, `mermaid`, `[x](./파일.md)`, ASCII 박스, `---` 금지.
- 수치·학교명·대표 발화 삭제/요약 금지. `00`은 특히 요약 금지.
- `.md` 링크는 슬러그로: cheatsheet, killer-lines, qa-60, price-faq, classroom-scenes, s2b, crisis-sop, roleplay, dont-vs-do, hidden-fear, golden-rules, roadmap, shadowing, quiz.

## 해야 할 일
1. 지정 원문을 처음부터 끝까지 읽는다.
2. 모든 `# ## ###` 제목을 `headings`와 `heading` 블록에 넣는다.
3. 표는 `table`/`timeline`/`dayPlan`, Q는 `qaCard`, Don't/Do는 `comparison`, 대본은 `dialogue`, SOP는 `sop`, 오감은 `flashcard`, 속마음은 `reversal`, 치트는 `flow`+`cheatsheet`, 퀴즈는 `quiz`, 수업 원문은 `courseScene`.
4. 파일 끝 주석: `// coverage: 원문 제목 N / 반영 N / 누락 없음`
5. TypeScript가 컴파일되게 export 이름은 기존과 동일하게 유지.
