// 콘텐츠 스키마 — 템플릿(온보딩사이트)의 docs.ts에서 분리.
// 콘텐츠는 src/data/sections/*.ts 에, 조립은 src/data/docs.ts 에서 한다.

export interface DocSection {
  id: string;
  title: string;
  items: DocItem[];
}

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  headings: TocHeading[];
  content: {
    lead: string;
    sections: {
      heading?: string;
      headingId?: string;
      text?: string;
      code?: {
        tabs?: { name: string; code: string; lang: string }[];
        singleCode?: string;
        lang?: string;
      };
      callout?: {
        type: 'note' | 'tip' | 'important' | 'warning';
        title: string;
        message: string;
      };
      list?: string[];
      table?: {
        headers: string[];
        rows: string[][];
      };
      interactiveTourDemo?: boolean;
      interactivePlayground?: boolean;
      interactiveHintsDemo?: boolean;
    }[];
  };
}
