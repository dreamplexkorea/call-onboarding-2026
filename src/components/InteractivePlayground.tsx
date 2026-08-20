'use client';

import React, { useState } from 'react';
import { highlightCustomElement } from '@/components/DriverTour';
import { Sparkles, Eye, Play, CheckCircle2 } from 'lucide-react';

export function InteractivePlayground() {
  const [selectedSide, setSelectedSide] = useState<'top' | 'right' | 'bottom' | 'left'>('bottom');
  const [customTitle, setCustomTitle] = useState('드림플렉스 UI 하이라이트');
  const [customDesc, setCustomDesc] = useState('Driver.js로 특정 컴포넌트를 조명하고 사용자 액션을 유도합니다.');

  const handleTestHighlight = () => {
    highlightCustomElement('#demo-target-box', customTitle, customDesc, selectedSide);
  };

  return (
    <div className="my-6 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-zinc-900" />
        <h4 className="text-base font-bold text-zinc-900">
          Driver.js 인터랙티브 스포트라이트 테스트 샌드박스
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              팝오버 위치 (Position)
            </label>
            <div className="flex items-center gap-1.5">
              {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
                <button
                  key={side}
                  onClick={() => setSelectedSide(side)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium uppercase transition-colors ${
                    selectedSide === side
                      ? 'bg-zinc-900 text-white shadow-xs'
                      : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  {side}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              팝오버 제목
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              팝오버 설명
            </label>
            <input
              type="text"
              value={customDesc}
              onChange={(e) => setCustomDesc(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
            />
          </div>

          <button
            onClick={handleTestHighlight}
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-zinc-800"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>타겟 박스 하이라이트 실행</span>
          </button>
        </div>

        {/* Demo Target Target Box */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center">
          <div
            id="demo-target-box"
            className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 p-5 shadow-xs transition-transform hover:scale-[1.02]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="text-sm font-bold text-zinc-900">#demo-target-box</div>
            <div className="text-xs text-zinc-500 max-w-[200px]">
              이 박스가 Driver.js 하이라이트의 대상(Element)입니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
