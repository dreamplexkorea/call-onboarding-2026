'use client';

import React, { useEffect, useState } from 'react';
import { TocHeading } from '@/data/docs';
import { AlignLeft, ArrowUp } from 'lucide-react';

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = headings
        .map((h) => ({ id: h.id, el: document.getElementById(h.id) }))
        .filter((item): item is { id: string; el: HTMLElement } => item.el !== null);

      const scrollPosition = window.scrollY + 120;

      for (let i = headingElements.length - 1; i >= 0; i--) {
        const item = headingElements[i];
        if (item.el.offsetTop <= scrollPosition) {
          setActiveId(item.id);
          return;
        }
      }
      if (headingElements.length > 0) {
        setActiveId(headingElements[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!headings || headings.length === 0) return null;

  return (
    <div
      id="tour-toc"
      className="hidden xl:block w-64 shrink-0 py-8 pl-8 pr-4"
    >
      <div className="sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-900 mb-3">
          <AlignLeft className="h-3.5 w-3.5 text-zinc-500" />
          <span>On this page</span>
        </div>
        <ul className="space-y-2 text-sm border-l border-zinc-200 pl-3">
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li key={heading.id} className={heading.level === 3 ? 'pl-3' : ''}>
                <button
                  onClick={() => scrollToHeading(heading.id)}
                  className={`block text-left transition-colors ${
                    isActive
                      ? 'font-semibold text-zinc-950 -ml-[13px] border-l-2 border-zinc-900 pl-3'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  {heading.text}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 pt-6 border-t border-zinc-200">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>맨 위로 이동</span>
          </button>
        </div>
      </div>
    </div>
  );
}
