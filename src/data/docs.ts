// 드림플렉스 전화 온보딩 — 콘텐츠 조립.
// 실제 콘텐츠는 src/data/sections/*.ts 에 섹션별로 나뉘어 있다.
// 원자료: 녹음본-세팅\통화기록\2026 통화 전사 약 350건 (분석: docs/analysis/)

import { DocSection } from './types';
import { GETTING_STARTED_ITEMS } from './sections/getting-started';
import { PHONE_BASICS_ITEMS } from './sections/phone-basics';
import { PLAYBOOK_ITEMS } from './sections/playbook';
import { REFERENCE_ITEMS } from './sections/reference';

export type { DocSection, DocItem, TocHeading } from './types';

export const DOCS_DATA: DocSection[] = [
  {
    id: 'getting-started',
    title: '시작하기',
    items: GETTING_STARTED_ITEMS,
  },
  {
    id: 'phone-basics',
    title: '전화 기본기',
    items: PHONE_BASICS_ITEMS,
  },
  {
    id: 'playbook',
    title: '질문 유형별 응대',
    items: PLAYBOOK_ITEMS,
  },
  {
    id: 'reference',
    title: '참고 자료',
    items: REFERENCE_ITEMS,
  },
];
