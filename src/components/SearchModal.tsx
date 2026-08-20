'use client';

import React, { useEffect, useState } from 'react';
import { DOCS_DATA, DocItem } from '@/data/docs';
import { Search, FileText, ChevronRight, X } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDoc: (slug: string) => void;
}

export function SearchModal({ isOpen, onClose, onSelectDoc }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const allDocs = DOCS_DATA.flatMap((s) => s.items);

  const filteredDocs = query.trim()
    ? allDocs.filter(
        (doc) =>
          doc.title.toLowerCase().includes(query.toLowerCase()) ||
          doc.description.toLowerCase().includes(query.toLowerCase()) ||
          doc.headings.some((h) => h.text.toLowerCase().includes(query.toLowerCase()))
      )
    : allDocs;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-zinc-900/50 backdrop-blur-xs">
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="flex items-center border-b border-zinc-200 px-4 py-3">
          <Search className="h-5 w-5 text-zinc-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="가이드, 환경설정, 사내 룰 검색..."
            className="w-full text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filteredDocs.length > 0 ? (
            <div className="space-y-1">
              {filteredDocs.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => {
                    onSelectDoc(doc.slug);
                    onClose();
                  }}
                  className="flex w-full items-start justify-between rounded-lg p-3 text-left transition hover:bg-zinc-100"
                >
                  <div className="flex items-start gap-3">
                    <FileText className="h-4 w-4 text-zinc-500 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-zinc-400 uppercase">
                        {doc.category}
                      </div>
                      <div className="text-sm font-semibold text-zinc-900">
                        {doc.title}
                      </div>
                      <div className="text-xs text-zinc-500 line-clamp-1 mt-0.5">
                        {doc.description}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-zinc-400 shrink-0 mt-2" />
                </button>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-zinc-500">
              "{query}"에 대한 검색 결과가 없습니다.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-4 py-2 text-xs text-zinc-400">
          <div>검색 결과 {filteredDocs.length}건</div>
          <div className="flex items-center gap-2">
            <span>ESC로 닫기</span>
          </div>
        </div>
      </div>
    </div>
  );
}
