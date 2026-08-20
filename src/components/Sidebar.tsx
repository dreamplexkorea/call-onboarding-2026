'use client';

import React from 'react';
import { DocSection } from '@/data/docs';
import { ChevronRight, BookOpen, Phone, MessagesSquare, HelpCircle } from 'lucide-react';

interface SidebarProps {
  sections: DocSection[];
  activeSlug: string;
  onSelectDoc: (slug: string) => void;
}

export function Sidebar({ sections, activeSlug, onSelectDoc }: SidebarProps) {
  const getIconForSection = (id: string) => {
    switch (id) {
      case 'getting-started':
        return <BookOpen className="h-3.5 w-3.5" />;
      case 'phone-basics':
        return <Phone className="h-3.5 w-3.5" />;
      case 'playbook':
        return <MessagesSquare className="h-3.5 w-3.5" />;
      case 'reference':
        return <HelpCircle className="h-3.5 w-3.5" />;
      default:
        return <BookOpen className="h-3.5 w-3.5" />;
    }
  };

  return (
    <aside
      id="tour-sidebar"
      className="w-full shrink-0 md:w-64 lg:w-72 border-r border-zinc-200 bg-white py-6 pr-4 pl-4 sm:pl-6 lg:pl-8"
    >
      <div className="sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-2">
        <nav className="space-y-8">
          {sections.map((section) => (
            <div key={section.id} className="space-y-2">
              <div className="flex items-center gap-2 px-2 text-xs font-bold tracking-wider text-zinc-400 uppercase">
                {getIconForSection(section.id)}
                <span>{section.title}</span>
              </div>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = item.slug === activeSlug;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => onSelectDoc(item.slug)}
                        className={`group flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-zinc-100 text-zinc-950 font-semibold shadow-xs'
                            : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-900 shrink-0 ml-2" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
