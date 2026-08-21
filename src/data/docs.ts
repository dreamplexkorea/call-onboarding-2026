import { DocSection } from './types';
import { CHEATSHEET_ITEMS } from './sections/01-cheatsheet';
import { KILLER_LINE_ITEMS } from './sections/02-killer-lines';
import { QA_ITEMS } from './sections/03-qa';
import { PRICE_FAQ_ITEMS } from './sections/04-price-faq';
import { CLASSROOM_ITEMS } from './sections/05-classroom';
import { S2B_ITEMS } from './sections/06-s2b';
import { CRISIS_ITEMS } from './sections/07-crisis';
import { ROLEPLAY_ITEMS } from './sections/08-roleplay';
import { SPEECH_ITEMS } from './sections/09-speech';
import { TRAINING_ITEMS } from './sections/10-training';

export type { DocSection, DocItem, TocHeading, ContentBlock } from './types';

export const DOCS_DATA: DocSection[] = [
  {
    id: 'desk',
    title: '실전 데스크',
    items: [...CHEATSHEET_ITEMS, ...KILLER_LINE_ITEMS, ...QA_ITEMS],
  },
  {
    id: 'programs',
    title: '수업·견적',
    items: [...PRICE_FAQ_ITEMS, ...CLASSROOM_ITEMS],
  },
  {
    id: 'admin',
    title: '행정·위기',
    items: [...S2B_ITEMS, ...CRISIS_ITEMS],
  },
  {
    id: 'speech',
    title: '말·심리',
    items: [...SPEECH_ITEMS, ...ROLEPLAY_ITEMS],
  },
  {
    id: 'training',
    title: '훈련',
    items: TRAINING_ITEMS,
  },
];
