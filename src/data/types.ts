export type Speaker = 'staff' | 'teacher';

export type ContentBlock =
  | { type: 'heading'; id: string; text: string; level: 2 | 3 }
  | { type: 'prose'; paragraphs: string[] }
  | {
      type: 'callout';
      variant: 'tip' | 'important' | 'warning' | 'note';
      title: string;
      body: string;
    }
  | { type: 'statGrid'; items: { label: string; value: string; hint?: string }[] }
  | { type: 'personaCards'; items: { role: string; cares: string; fear: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | {
      type: 'qaCard';
      code: string;
      title: string;
      context?: string;
      school?: string;
      teacherQ: string;
      answer: string;
      dont?: string;
      checkpoints?: string[];
    }
  | {
      type: 'comparison';
      domain: string;
      rows: { situation: string; dont: string; do: string; coaching: string }[];
    }
  | {
      type: 'dialogue';
      title: string;
      difficulty?: string;
      school?: string;
      goal?: string;
      background?: string;
      turns: { speaker: Speaker; label: string; text: string }[];
    }
  | {
      type: 'sop';
      title: string;
      school?: string;
      cause?: string;
      risk?: string;
      steps: { title: string; body: string }[];
    }
  | {
      type: 'flashcard';
      title: string;
      senses: { kind: string; text: string }[];
      quote?: { school?: string; text: string };
      killerLine: string;
    }
  | {
      type: 'reversal';
      surface: string;
      hiddenFear: string;
      steps: { title: string; line: string }[];
    }
  | {
      type: 'flow';
      title: string;
      tracks: { name: string; when: string; steps: string[] }[];
    }
  | { type: 'cheatsheet'; title: string; sections: { heading: string; lines: string[] }[] }
  | {
      type: 'quiz';
      passScore: number;
      questions: {
        id: string;
        prompt: string;
        choices: string[];
        answerIndex: number;
        explanation: string;
      }[];
    }
  | { type: 'quote'; school?: string; text: string }
  | {
      type: 'timeline';
      items: { period: string; volume: string; situation: string; action: string }[];
    }
  | {
      type: 'dayPlan';
      day: string;
      goal: string;
      rows: { time: string; module: string; content: string; refs: string }[];
    }
  | {
      type: 'courseScene';
      title: string;
      facts: string[];
      quotes: { school?: string; text: string }[];
    }
  | { type: 'list'; items: string[] };

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocItem {
  id: string;
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  category: string;
  sourceFiles: string[];
  headings: TocHeading[];
  content: {
    lead: string;
    blocks: ContentBlock[];
  };
}

export interface DocSection {
  id: string;
  title: string;
  items: DocItem[];
}
