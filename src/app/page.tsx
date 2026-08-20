'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { TableOfContents } from '@/components/TableOfContents';
import { CodeBlock } from '@/components/CodeBlock';
import { Callout } from '@/components/Callout';
import { SearchModal } from '@/components/SearchModal';
import { InteractivePlayground } from '@/components/InteractivePlayground';
import { startDreamplexTour } from '@/components/DriverTour';
import { DOCS_DATA, DocItem } from '@/data/docs';
import { ChevronRight, ChevronLeft, Sparkles, BookOpen, ExternalLink, Menu, X } from 'lucide-react';

export default function OnboardingPage() {
  const [activeSlug, setActiveSlug] = useState<string>('welcome');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Flatten docs for next/prev navigation
  const allDocs = DOCS_DATA.flatMap((section) => section.items);
  const currentDocIndex = allDocs.findIndex((doc) => doc.slug === activeSlug);
  const currentDoc: DocItem = allDocs[currentDocIndex] || allDocs[0];

  const prevDoc = currentDocIndex > 0 ? allDocs[currentDocIndex - 1] : null;
  const nextDoc = currentDocIndex < allDocs.length - 1 ? allDocs[currentDocIndex + 1] : null;

  // Scroll to top when active document changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsMobileMenuOpen(false);
  }, [activeSlug]);

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-zinc-900 selection:text-white">
      {/* Header */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onStartTour={() => startDreamplexTour()}
      />

      {/* Mobile Menu Toggle Bar */}
      <div className="md:hidden flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center gap-2 text-xs font-semibold text-zinc-700 hover:text-zinc-900"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>가이드 목차 {isMobileMenuOpen ? '닫기' : '열기'}</span>
        </button>
        <span className="text-xs text-zinc-500 font-medium truncate max-w-[200px]">
          {currentDoc.title}
        </span>
      </div>

      {/* Main Container */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-start">
        {/* Left Sidebar (Desktop) */}
        <div className="hidden md:block">
          <Sidebar
            sections={DOCS_DATA}
            activeSlug={activeSlug}
            onSelectDoc={(slug) => setActiveSlug(slug)}
          />
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-zinc-900/40 backdrop-blur-xs md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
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
                activeSlug={activeSlug}
                onSelectDoc={(slug) => {
                  setActiveSlug(slug);
                  setIsMobileMenuOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Center Main Content */}
        <main
          id="tour-main-content"
          className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 max-w-3xl"
        >
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 mb-3">
            <span>{currentDoc.category}</span>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
            <span className="text-zinc-700">{currentDoc.title}</span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-3">
            {currentDoc.title}
          </h1>

          {/* Description */}
          <p className="text-base text-zinc-600 leading-relaxed mb-8 border-b border-zinc-200 pb-6">
            {currentDoc.content.lead}
          </p>

          {/* Interactive Tour Demo Banner on Welcome page */}
          {currentDoc.slug === 'welcome' && (
            <div className="my-6 rounded-2xl border border-zinc-200 bg-gradient-to-r from-zinc-50 to-zinc-100/70 p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm">
                  <Sparkles className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">
                    Driver.js 인터랙티브 투어 가이드
                  </h4>
                  <p className="text-xs text-zinc-600">
                    사이트 구조와 주요 기능을 스포트라이트 팝오버로 한눈에 안내합니다.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => startDreamplexTour()}
                className="shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus:outline-none"
              >
                🚀 1분 투어 시작하기
              </button>
            </div>
          )}

          {/* Dynamic Content Sections */}
          <div className="space-y-8">
            {currentDoc.content.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                {section.heading && (
                  <h2
                    id={section.headingId}
                    className="text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight border-b border-zinc-200 pb-2 mt-8 mb-3"
                  >
                    {section.heading}
                  </h2>
                )}

                {section.text && (
                  <p className="text-[15px] text-zinc-700 leading-relaxed whitespace-pre-line">
                    {section.text}
                  </p>
                )}

                {section.list && (
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-zinc-700 leading-relaxed">
                    {section.list.map((item, lIdx) => (
                      <li key={lIdx}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.code && (
                  <CodeBlock
                    tabs={section.code.tabs}
                    singleCode={section.code.singleCode}
                    lang={section.code.lang}
                  />
                )}

                {section.callout && (
                  <Callout
                    type={section.callout.type}
                    title={section.callout.title}
                    message={section.callout.message}
                  />
                )}

                {section.table && (
                  <div className="my-5 overflow-x-auto rounded-xl border border-zinc-200 shadow-xs">
                    <table className="w-full text-left text-sm text-zinc-700">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-xs uppercase font-bold text-zinc-500">
                        <tr>
                          {section.table.headers.map((th, hIdx) => (
                            <th key={hIdx} className="px-4 py-3">
                              {th}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 bg-white">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-zinc-50/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0 ? 'font-semibold text-zinc-900' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.interactivePlayground && <InteractivePlayground />}

                {section.interactiveTourDemo && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => startDreamplexTour()}
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-xs transition hover:bg-zinc-50 hover:border-zinc-400"
                    >
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      <span>대화형 투어 가이드 실행하기</span>
                    </button>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Next / Previous Navigation */}
          <div className="mt-14 flex items-center justify-between border-t border-zinc-200 pt-6">
            {prevDoc ? (
              <button
                onClick={() => setActiveSlug(prevDoc.slug)}
                className="group flex flex-col items-start rounded-xl border border-zinc-200 p-4 transition hover:border-zinc-400 hover:bg-zinc-50/70 text-left"
              >
                <span className="flex items-center gap-1 text-xs font-semibold text-zinc-400">
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>이전 가이드</span>
                </span>
                <span className="mt-1 text-sm font-bold text-zinc-900 group-hover:text-zinc-950">
                  {prevDoc.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextDoc ? (
              <button
                onClick={() => setActiveSlug(nextDoc.slug)}
                className="group flex flex-col items-end rounded-xl border border-zinc-200 p-4 transition hover:border-zinc-400 hover:bg-zinc-50/70 text-right"
              >
                <span className="flex items-center gap-1 text-xs font-semibold text-zinc-400">
                  <span>다음 가이드</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 text-sm font-bold text-zinc-900 group-hover:text-zinc-950">
                  {nextDoc.title}
                </span>
              </button>
            ) : (
              <div />
            )}
          </div>

          {/* Footer note */}
          <div className="mt-16 text-center text-xs text-zinc-400 pb-10">
            © {new Date().getFullYear()} Dreamplex. All rights reserved.
          </div>
        </main>

        {/* Right Table of Contents */}
        <TableOfContents headings={currentDoc.headings} />
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDoc={(slug) => setActiveSlug(slug)}
      />
    </div>
  );
}
