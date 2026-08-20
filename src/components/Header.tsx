'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Compass, BookOpen } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onStartTour: () => void;
}

export function Header({ onOpenSearch, onStartTour }: HeaderProps) {
  return (
    <header
      id="tour-header"
      className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            id="tour-logo"
            className="flex items-center transition-opacity hover:opacity-85"
          >
            <img
              src="/assets/dreamplex-logo.png"
              alt="Dreamplex Logo"
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Center: Search Button */}
        <div className="flex flex-1 justify-center px-4 sm:px-12 max-w-md">
          <button
            type="button"
            id="tour-search"
            onClick={onOpenSearch}
            className="flex w-full items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-sm text-zinc-500 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-100/80 focus:outline-none"
          >
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-zinc-400" />
              <span>가이드 검색...</span>
            </div>
            <kbd className="hidden rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 shadow-sm sm:inline-block">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            id="tour-button"
            onClick={onStartTour}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm transition hover:bg-zinc-50 hover:border-zinc-300 focus:outline-none"
          >
            <Compass className="h-3.5 w-3.5 text-zinc-600" />
            <span className="hidden sm:inline">사이트 둘러보기</span>
            <span className="sm:hidden">투어</span>
          </button>
        </div>
      </div>
    </header>
  );
}
