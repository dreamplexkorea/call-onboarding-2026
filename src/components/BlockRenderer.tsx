'use client';

import React from 'react';
import { ContentBlock } from '@/data/types';
import { Callout } from '@/components/Callout';
import { QuizBlock } from '@/components/blocks/QuizBlock';

function headingClass(level: 2 | 3) {
  if (level === 3) {
    return 'text-lg font-semibold text-zinc-900 mt-6 mb-2';
  }
  return 'text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight border-b border-zinc-200 pb-2 mt-8 mb-3';
}

export function BlockRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => (
        <Block key={idx} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'heading':
      if (block.level === 3) {
        return (
          <h3 id={block.id} className={`${headingClass(3)} scroll-mt-20`}>
            {block.text}
          </h3>
        );
      }
      return (
        <h2 id={block.id} className={`${headingClass(2)} scroll-mt-20`}>
          {block.text}
        </h2>
      );
    case 'prose':
      return (
        <div className="space-y-3">
          {block.paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] text-zinc-700 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      );
    case 'list':
      return (
        <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-zinc-700 leading-relaxed">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'callout':
      return <Callout type={block.variant} title={block.title} message={block.body} />;
    case 'statGrid':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {block.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <div className="text-xs font-semibold text-zinc-500 mb-1">{item.label}</div>
              <div className="text-lg font-bold text-zinc-950">{item.value}</div>
              {item.hint && <div className="text-xs text-zinc-500 mt-1">{item.hint}</div>}
            </div>
          ))}
        </div>
      );
    case 'personaCards':
      return (
        <div className="grid grid-cols-1 gap-3">
          {block.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-zinc-200 p-4">
              <div className="text-sm font-bold text-zinc-950 mb-2">{item.role}</div>
              <p className="text-[14.5px] text-zinc-700 mb-1">
                <span className="font-semibold text-zinc-900">관심사 </span>
                {item.cares}
              </p>
              <p className="text-[14.5px] text-zinc-700">
                <span className="font-semibold text-zinc-900">불안 </span>
                {item.fear}
              </p>
            </div>
          ))}
        </div>
      );
    case 'table':
      return (
        <div className="my-5 overflow-x-auto rounded-xl border border-zinc-200 shadow-xs">
          <table className="w-full text-left text-sm text-zinc-700">
            <thead className="bg-zinc-50 border-b border-zinc-200 text-xs font-bold text-zinc-500">
              <tr>
                {block.headers.map((th, i) => (
                  <th key={i} className="px-4 py-3">
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 bg-white">
              {block.rows.map((row, ri) => (
                <tr key={ri} className="hover:bg-zinc-50/50">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-3 ${ci === 0 ? 'font-semibold text-zinc-900' : ''}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'qaCard':
      return (
        <article className="rounded-xl border border-zinc-200 overflow-hidden">
          <header className="bg-zinc-950 text-white px-4 py-3">
            <div className="text-xs font-mono text-zinc-300">{block.code}</div>
            <h3 className="text-base font-bold mt-0.5">{block.title}</h3>
            {block.school && <div className="text-xs text-zinc-400 mt-1">{block.school}</div>}
          </header>
          <div className="p-4 space-y-3">
            {block.context && (
              <p className="text-[13.5px] text-zinc-500">{block.context}</p>
            )}
            <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-3">
              <div className="text-xs font-bold text-zinc-500 mb-1">선생님 질문</div>
              <p className="text-[14.5px] text-zinc-800">{block.teacherQ}</p>
            </div>
            <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-3">
              <div className="text-xs font-bold text-emerald-800 mb-1">모범 답변</div>
              <p className="text-[14.5px] text-zinc-800 whitespace-pre-line">{block.answer}</p>
            </div>
            {block.dont && (
              <div className="rounded-lg bg-amber-50/80 border border-amber-200 p-3">
                <div className="text-xs font-bold text-amber-800 mb-1">하지 말 것</div>
                <p className="text-[14.5px] text-zinc-800">{block.dont}</p>
              </div>
            )}
            {block.checkpoints && block.checkpoints.length > 0 && (
              <ul className="list-disc pl-5 text-[13.5px] text-zinc-600 space-y-1">
                {block.checkpoints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      );
    case 'comparison':
      return (
        <div>
          {block.domain && (
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">{block.domain}</h3>
          )}
          <div className="overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs font-bold text-zinc-500">
                <tr>
                  <th className="px-3 py-2">상황</th>
                  <th className="px-3 py-2">초보</th>
                  <th className="px-3 py-2">프로</th>
                  <th className="px-3 py-2">코칭</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {block.rows.map((row, i) => (
                  <tr key={i}>
                    <td className="px-3 py-3 font-semibold text-zinc-900 align-top">{row.situation}</td>
                    <td className="px-3 py-3 bg-zinc-50 text-zinc-600 align-top">{row.dont}</td>
                    <td className="px-3 py-3 bg-emerald-50/60 text-zinc-800 align-top">{row.do}</td>
                    <td className="px-3 py-3 text-zinc-500 align-top">{row.coaching}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 'dialogue':
      return (
        <section className="rounded-xl border border-zinc-200 p-4 space-y-3">
          <div>
            <h3 className="text-base font-bold text-zinc-950">{block.title}</h3>
            <div className="flex flex-wrap gap-2 mt-1 text-xs text-zinc-500">
              {block.difficulty && <span>{block.difficulty}</span>}
              {block.school && <span>{block.school}</span>}
            </div>
            {block.background && (
              <p className="text-[13.5px] text-zinc-600 mt-2">{block.background}</p>
            )}
            {block.goal && (
              <p className="text-[13.5px] text-zinc-700 mt-1">
                <span className="font-semibold">목표 </span>
                {block.goal}
              </p>
            )}
          </div>
          <div className="space-y-2">
            {block.turns.map((turn, i) => (
              <div
                key={i}
                className={`rounded-lg px-3 py-2 text-[14.5px] leading-relaxed ${
                  turn.speaker === 'staff'
                    ? 'bg-zinc-950 text-white'
                    : 'bg-zinc-50 border border-zinc-200 text-zinc-800'
                }`}
              >
                <div
                  className={`text-[11px] font-bold mb-0.5 ${
                    turn.speaker === 'staff' ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {turn.label}
                </div>
                {turn.text}
              </div>
            ))}
          </div>
        </section>
      );
    case 'sop':
      return (
        <article className="rounded-xl border border-zinc-200 p-4">
          <h3 className="text-base font-bold text-zinc-950">{block.title}</h3>
          {(block.school || block.cause || block.risk) && (
            <p className="text-[13px] text-zinc-500 mt-1">
              {[block.school, block.cause, block.risk].filter(Boolean).join(' · ')}
            </p>
          )}
          <ol className="mt-3 space-y-2">
            {block.steps.map((step, i) => (
              <li key={i} className="rounded-lg bg-zinc-50 border border-zinc-200 p-3">
                <div className="text-xs font-bold text-zinc-500 mb-1">
                  {i + 1}. {step.title}
                </div>
                <p className="text-[14.5px] text-zinc-800">{step.body}</p>
              </li>
            ))}
          </ol>
        </article>
      );
    case 'flashcard':
      return (
        <article className="rounded-xl border border-zinc-200 p-4 space-y-3">
          <h3 className="text-base font-bold text-zinc-950">{block.title}</h3>
          <ul className="space-y-2">
            {block.senses.map((s, i) => (
              <li key={i} className="text-[14.5px] text-zinc-700">
                <span className="font-semibold text-zinc-900">{s.kind} </span>
                {s.text}
              </li>
            ))}
          </ul>
          {block.quote && (
            <blockquote className="border-l-4 border-zinc-900 bg-zinc-50 px-3 py-2 text-[14px] text-zinc-800 italic">
              {block.quote.school && (
                <div className="not-italic text-xs font-semibold text-zinc-500 mb-1">
                  {block.quote.school}
                </div>
              )}
              {block.quote.text}
            </blockquote>
          )}
          <div className="rounded-lg bg-zinc-950 text-white px-3 py-2 text-[14.5px]">
            <div className="text-[11px] font-bold text-zinc-400 mb-0.5">3초 킬러 멘트</div>
            {block.killerLine}
          </div>
        </article>
      );
    case 'reversal':
      return (
        <article className="rounded-xl border border-zinc-200 p-4 space-y-3">
          <div>
            <div className="text-xs font-bold text-zinc-500">겉으로 한 말</div>
            <p className="text-[15px] font-semibold text-zinc-950">{block.surface}</p>
          </div>
          <div>
            <div className="text-xs font-bold text-zinc-500">숨은 공포</div>
            <p className="text-[14.5px] text-zinc-700">{block.hiddenFear}</p>
          </div>
          <ol className="space-y-2">
            {block.steps.map((step, i) => (
              <li key={i} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
                <div className="text-xs font-bold text-zinc-500">
                  {i + 1}단계 · {step.title}
                </div>
                <p className="text-[14.5px] text-zinc-800 mt-1">{step.line}</p>
              </li>
            ))}
          </ol>
        </article>
      );
    case 'flow':
      return (
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 mb-3">{block.title}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {block.tracks.map((track, i) => (
              <div key={i} className="rounded-xl border border-zinc-200 p-4">
                <div className="text-sm font-bold text-zinc-950">{track.name}</div>
                <div className="text-xs text-zinc-500 mt-0.5 mb-2">{track.when}</div>
                <ol className="list-decimal pl-4 space-y-1 text-[14px] text-zinc-700">
                  {track.steps.map((s, si) => (
                    <li key={si}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      );
    case 'cheatsheet':
      return (
        <div className="rounded-xl border border-zinc-900 overflow-hidden">
          <div className="bg-zinc-950 text-white px-4 py-3 text-sm font-bold">{block.title}</div>
          <div className="divide-y divide-zinc-200">
            {block.sections.map((sec, i) => (
              <div key={i} className="p-4">
                <div className="text-xs font-bold text-zinc-500 mb-2">{sec.heading}</div>
                <ul className="space-y-1 text-[14.5px] text-zinc-800">
                  {sec.lines.map((line, li) => (
                    <li key={li}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    case 'quiz':
      return <QuizBlock passScore={block.passScore} questions={block.questions} />;
    case 'quote':
      return (
        <blockquote className="rounded-xl border-l-4 border-zinc-900 bg-zinc-50 p-4 text-[14px] text-zinc-800 italic">
          {block.school && (
            <div className="not-italic text-xs font-semibold text-zinc-500 mb-1">{block.school}</div>
          )}
          {block.text}
        </blockquote>
      );
    case 'timeline':
      return (
        <div className="overflow-x-auto rounded-xl border border-zinc-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-xs font-bold text-zinc-500">
              <tr>
                <th className="px-3 py-2">시기</th>
                <th className="px-3 py-2">통화량</th>
                <th className="px-3 py-2">현장</th>
                <th className="px-3 py-2">필수 액션</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {block.items.map((item, i) => (
                <tr key={i}>
                  <td className="px-3 py-3 font-semibold text-zinc-900">{item.period}</td>
                  <td className="px-3 py-3">{item.volume}</td>
                  <td className="px-3 py-3">{item.situation}</td>
                  <td className="px-3 py-3">{item.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'dayPlan':
      return (
        <section>
          <h3 className="text-lg font-semibold text-zinc-900">{block.day}</h3>
          <p className="text-[14.5px] text-zinc-600 mb-3">{block.goal}</p>
          <div className="overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs font-bold text-zinc-500">
                <tr>
                  <th className="px-3 py-2">시간</th>
                  <th className="px-3 py-2">모듈</th>
                  <th className="px-3 py-2">내용</th>
                  <th className="px-3 py-2">참조</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {block.rows.map((row, i) => (
                  <tr key={i}>
                    <td className="px-3 py-3 font-semibold text-zinc-900 whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="px-3 py-3">{row.module}</td>
                    <td className="px-3 py-3">{row.content}</td>
                    <td className="px-3 py-3 text-zinc-500">{row.refs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );
    case 'courseScene':
      return (
        <article className="rounded-xl border border-zinc-200 p-4 space-y-3">
          <h3 className="text-base font-bold text-zinc-950">{block.title}</h3>
          {block.facts.length > 0 && (
            <ul className="list-disc pl-5 text-[14.5px] text-zinc-700 space-y-1">
              {block.facts.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          )}
          {block.quotes.map((q, i) => (
            <blockquote
              key={i}
              className="border-l-4 border-zinc-900 bg-zinc-50 px-3 py-2 text-[14px] text-zinc-800 italic"
            >
              {q.school && (
                <div className="not-italic text-xs font-semibold text-zinc-500 mb-1">{q.school}</div>
              )}
              {q.text}
            </blockquote>
          ))}
        </article>
      );
    default:
      return null;
  }
}
