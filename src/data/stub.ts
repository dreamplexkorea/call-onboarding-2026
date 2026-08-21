import { DocItem } from './types';

export function stubDoc(
  spec: Omit<DocItem, 'content' | 'headings'> & { lead: string }
): DocItem {
  return {
    id: spec.id,
    slug: spec.slug,
    navLabel: spec.navLabel,
    title: spec.title,
    description: spec.description,
    category: spec.category,
    sourceFiles: spec.sourceFiles,
    headings: [],
    content: {
      lead: spec.lead,
      blocks: [
        {
          type: 'prose',
          paragraphs: ['원문 전수를 사이트 카드로 옮기는 중입니다.'],
        },
      ],
    },
  };
}
