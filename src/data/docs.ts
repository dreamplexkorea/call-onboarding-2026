// 드림플렉스 학교 전화응대 온보딩 종합 마스터 포털
// 103개 학교 881건 전사본 전수 분석 기반 14종 온보딩 마스터 패키지 (총 345KB 무손실 탑재)

import { DocSection } from './types';
import { OVERVIEW_ITEMS } from './sections/01-overview';
import { QA_MASTER_ITEMS } from './sections/02-qa-master';
import { COURSES_RAW_ITEMS } from './sections/03-courses-raw';
import { VISUAL_ANCHORS_ITEMS } from './sections/04-visual-anchors';
import { PSYCHOLOGY_ITEMS } from './sections/05-psychology';
import { ROLEPLAY_ITEMS } from './sections/06-roleplay';
import { EXPRESSION_ITEMS } from './sections/07-expression';
import { ADMIN_S2B_ITEMS } from './sections/08-admin-s2b';
import { CRISIS_SOP_ITEMS } from './sections/09-crisis-sop';
import { SHADOWING_ITEMS } from './sections/10-shadowing';
import { CHEATSHEET_ITEMS } from './sections/11-cheatsheet';
import { QUIZ_ITEMS } from './sections/12-quiz';

export type { DocSection, DocItem, TocHeading } from './types';

export const DOCS_DATA: DocSection[] = [
  {
    id: 'overview',
    title: '🌟 1. 온보딩 로드맵 & 마인드셋',
    items: OVERVIEW_ITEMS,
  },
  {
    id: 'qa-master',
    title: '📖 2. 10대 카테고리 Q&A 대백과 (전수)',
    items: QA_MASTER_ITEMS,
  },
  {
    id: 'courses-raw',
    title: '🏛️ 3. 100여 개교 수업설명 전수 원문 DB',
    items: COURSES_RAW_ITEMS,
  },
  {
    id: 'visual-anchors',
    title: '🌺 4. 과목별 오감 시각화 앵커 카드',
    items: VISUAL_ANCHORS_ITEMS,
  },
  {
    id: 'psychology-reversal',
    title: '🧠 5. 선생님 속마음 해독 & 4단계 반론 격파',
    items: PSYCHOLOGY_ITEMS,
  },
  {
    id: 'roleplay-training',
    title: '🎭 6. 실전 롤플레잉 대본집 (10선)',
    items: ROLEPLAY_ITEMS,
  },
  {
    id: 'expression-dict',
    title: '📕 7. 초보실수 vs 프로표현 비교사전',
    items: EXPRESSION_ITEMS,
  },
  {
    id: 'admin-s2b',
    title: '📋 8. 학교 행정 & S2B 전자조달 가이드',
    items: ADMIN_S2B_ITEMS,
  },
  {
    id: 'crisis-sop',
    title: '🚨 9. 돌발상황 & 컴플레인 표준 매뉴얼',
    items: CRISIS_SOP_ITEMS,
  },
  {
    id: 'shadowing-drills',
    title: '🎙️ 10. 음성 섀도잉 & 3초 반사 드릴',
    items: SHADOWING_ITEMS,
  },
  {
    id: 'cheatsheet',
    title: '⚡ 11. 통화데스크 3초 치트시트 & 플로우차트',
    items: CHEATSHEET_ITEMS,
  },
  {
    id: 'quiz-assessment',
    title: '📝 12. 실전 자가진단 30문항 평가 & 해설',
    items: QUIZ_ITEMS,
  },
];
