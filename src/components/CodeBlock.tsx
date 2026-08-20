'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface TabItem {
  name: string;
  code: string;
  lang: string;
}

interface CodeBlockProps {
  tabs?: TabItem[];
  singleCode?: string;
  lang?: string;
}

export function CodeBlock({ tabs, singleCode, lang = 'bash' }: CodeBlockProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const currentCode = tabs ? tabs[activeTab]?.code || '' : singleCode || '';
  const currentLang = tabs ? tabs[activeTab]?.lang || lang : lang;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code', err);
    }
  };

  return (
    <div
      id="tour-codeblock"
      className="my-5 overflow-hidden rounded-xl border border-zinc-800 bg-[#18181b] text-zinc-200 shadow-md"
    >
      {/* Header bar with tabs or language badge and copy button */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-[#121214] px-4 py-2">
        {tabs ? (
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((tab, idx) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(idx)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  activeTab === idx
                    ? 'bg-zinc-800 text-white shadow-xs'
                    : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-zinc-500" />
            <span className="uppercase tracking-wider">{currentLang}</span>
          </div>
        )}

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-zinc-700 hover:text-white"
          title="코드 복사"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">복사됨!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
              <span>복사</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="overflow-x-auto p-4 text-[13.5px] leading-relaxed font-mono">
        <pre className="text-zinc-100">
          <code>{currentCode}</code>
        </pre>
      </div>
    </div>
  );
}
