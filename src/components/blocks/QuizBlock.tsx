'use client';

import React, { useState } from 'react';

interface QuizQuestion {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

export function QuizBlock({
  passScore,
  questions,
}: {
  passScore: number;
  questions: QuizQuestion[];
}) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-6">
      <p className="text-sm text-zinc-500">
        합격 기준 {passScore}점 · 문항 {questions.length}개 · 보기를 고르면 해설이 열립니다.
      </p>
      {questions.map((q, qi) => {
        const picked = selected[q.id];
        const open = revealed[q.id];
        return (
          <div key={q.id} className="rounded-xl border border-zinc-200 p-5">
            <h3 className="text-base font-semibold text-zinc-900 mb-3">
              {qi + 1}. {q.prompt}
            </h3>
            <ul className="space-y-2">
              {q.choices.map((choice, ci) => {
                const isPick = picked === ci;
                const isAnswer = open && ci === q.answerIndex;
                const isWrong = open && isPick && ci !== q.answerIndex;
                return (
                  <li key={ci}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected((s) => ({ ...s, [q.id]: ci }));
                        setRevealed((s) => ({ ...s, [q.id]: true }));
                      }}
                      className={`w-full rounded-lg border px-3 py-2 text-left text-[14.5px] transition ${
                        isAnswer
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                          : isWrong
                            ? 'border-amber-300 bg-amber-50 text-amber-950'
                            : isPick
                              ? 'border-zinc-900 bg-zinc-50 text-zinc-950'
                              : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      {choice}
                    </button>
                  </li>
                );
              })}
            </ul>
            {open && (
              <div className="mt-3 rounded-lg bg-zinc-50 border border-zinc-200 px-3 py-2 text-[14px] text-zinc-700 leading-relaxed">
                {q.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
