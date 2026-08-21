'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { TableOfContents } from '@/components/TableOfContents';
import { SearchModal } from '@/components/SearchModal';
import { startDreamplexTour } from '@/components/DriverTour';
import { BlockRenderer } from '@/components/BlockRenderer';
import { DOCS_DATA } from '@/data/docs';
import { ChevronRight, ChevronLeft, Menu, X } from 'lucide-react';

function OnboardingShell() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const allDocs = DOCS_DATA.flatMap((section) => section.items);
  const requested = searchParams.get('doc') || 'cheatsheet';
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentDocIndex = Math.max(
    0,
    allDocs.findIndex((doc) => doc.slug === requested)
  );
  const currentDoc = allDocs[currentDocIndex] || allDocs[0];
  const prevDoc = currentDocIndex > 0 ? allDocs[currentDocIndex - 1] : null;
  const nextDoc = currentDocIndex < allDocs.length - 1 ? allDocs[currentDocIndex + 1] : null;

  const setSlug = (slug: string) => {
    router.replace(`${pathname}?doc=${encodeURIComponent(slug)}`, { scroll: false });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsMobileMenuOpen(false);
  }, [currentDoc.slug]);

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-zinc-900 selection:text-white">
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onStartTour={() => startDreamplexTour()}
      />

      <div className="md:hidden flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center gap-2 text-xs font-semibold text-zinc-700 hover:text-zinc-900"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>가이드 목차 {isMobileMenuOpen ? '닫기' : '열기'}</span>
        </button>
        <span className="text-xs text-zinc-500 font-medium truncate max-w-[200px]">
          {currentDoc.navLabel}
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-start">
        <div className="hidden md:block">
          <Sidebar sections={DOCS_DATA} activeSlug={currentDoc.slug} onSelectDoc={setSlug} />
        </div>

        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 bg-zinc-900/40 backdrop-blur-xs md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div
              className="h-full w-4/5 max-w-xs bg-white shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-zinc-200 p-4">
                <span className="text-sm font-bold text-zinc-900">가이드 목차</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <Sidebar
                sections={DOCS_DATA}
                activeSlug={currentDoc.slug}
                onSelectDoc={(slug) => {
                  setSlug(slug);
                  setIsMobileMenuOpen(false);
                }}
              />
            </div>
          </div>
        )}

        <main id="tour-main-content" className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 max-w-3xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mb-3">
            <span>{currentDoc.category}</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
            <span className="text-zinc-700">{currentDoc.navLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-3">
            {currentDoc.title}
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed mb-8 border-b border-zinc-200 pb-6">
            {currentDoc.content.lead}
          </p>

          <BlockRenderer blocks={currentDoc.content.blocks} />

          <div className="mt-14 flex items-center justify-between border-t border-zinc-200 pt-6">
            {prevDoc ? (
              <button
                onClick={() => setSlug(prevDoc.slug)}
                className="group flex flex-col items-start rounded-xl border border-zinc-200 p-4 transition hover:border-zinc-400 hover:bg-zinc-50/70 text-left"
              >
                <span className="flex items-center gap-1 text-xs font-semibold text-zinc-400">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>이전 가이드</span>
                </span>
                <span className="mt-1 text-sm font-bold text-zinc-900">{prevDoc.navLabel}</span>
              </button>
            ) : (
              <div />
            )}
            {nextDoc ? (
              <button
                onClick={() => setSlug(nextDoc.slug)}
                className="group flex flex-col items-end rounded-xl border border-zinc-200 p-4 transition hover:border-zinc-400 hover:bg-zinc-50/70 text-right"
              >
                <span className="flex items-center gap-1 text-xs font-semibold text-zinc-400">
                  <span>다음 가이드</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 text-sm font-bold text-zinc-900">{nextDoc.navLabel}</span>
              </button>
            ) : (
              <div />
            )}
          </div>

          <div className="mt-16 text-center text-xs text-zinc-400 pb-10">
            © {new Date().getFullYear()} Dreamplex. All rights reserved.
          </div>
        </main>

        <TableOfContents headings={currentDoc.headings} />
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDoc={setSlug}
      />
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <OnboardingShell />
    </Suspense>
  );
}
