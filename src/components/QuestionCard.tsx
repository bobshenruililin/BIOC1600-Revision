'use client';

import { useState } from 'react';
import { Bookmark, CheckCircle2, XCircle, RotateCcw, Sparkles, AlertTriangle } from 'lucide-react';
import type { PastPaperQuestion } from '@/types/atlas';
import { QuestionFigure } from './QuestionFigure';
import { RichGlossaryText } from './RichGlossaryText';
import { useStudyProgress } from '@/hooks/useStudyProgress';

export function QuestionCard({
  question,
  compact = false,
  forceReveal = false,
}: {
  question: PastPaperQuestion;
  compact?: boolean;
  forceReveal?: boolean;
}) {
  const { progress, recordAnswer, toggleBookmark } = useStudyProgress();
  const savedAttempt = progress.attempts[question.id];
  const isBookmarked = Boolean(progress.bookmarks[question.id]);

  const [selected, setSelected] = useState<string | null>(savedAttempt?.selected ?? null);
  const [revealed, setRevealed] = useState<boolean>(Boolean(savedAttempt));

  const isRevealed = revealed || forceReveal;
  const isStudyPreviewOnly = forceReveal && !revealed;

  const handleSelect = (label: string) => {
    if (isRevealed) return;
    setSelected(label);
    setRevealed(true);
    recordAnswer(question.id, label, label === question.correctLabel);
  };

  const handleReset = () => {
    setSelected(null);
    setRevealed(false);
  };

  const isCorrect = selected === question.correctLabel;

  return (
    <div
      className={`rounded-xl border bg-[#fffefa] transition-colors ${
        revealed
          ? isCorrect
            ? 'border-[#126d5f]/50'
            : 'border-[#b85828]/60'
          : forceReveal
          ? 'border-[#2d5986]/40'
          : 'border-[#dcd5c5]'
      } ${compact ? 'p-4' : 'p-5'}`}
    >
      {/* Top badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-code text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#16333a] text-[#fffefa]">
            {question.year} · Q{question.questionNumber}
          </span>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#ecf4f0] text-[#126d5f]">
            {question.conceptTag}
          </span>
          {question.alsoAppearedIn && question.alsoAppearedIn.length > 0 ? (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#fbf0e1] text-[#b85828]">
              Recurring: {question.alsoAppearedIn.slice(0, 3).join(', ')}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5">
          {revealed ? (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold text-[#50686d] hover:bg-[#f5f2ea] transition-colors"
              title="Retry this question"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => toggleBookmark(question.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
              isBookmarked
                ? 'bg-[#fbf0e1] text-[#b85828] border-[#e6c7a1]'
                : 'bg-white text-[#50686d] border-[#dcd5c5] hover:bg-[#faf7f0]'
            }`}
            title="Save to Review Queue"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#b85828]' : ''}`} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Stem */}
      <div className="text-[15px] font-medium text-[#16333a] leading-relaxed mb-3">
        <RichGlossaryText text={question.stem} />
      </div>

      {/* Figure if present */}
      {question.figureId ? <QuestionFigure figureId={question.figureId} /> : null}

      {/* Options */}
      <div className="space-y-2 mt-3">
        {question.options.map((opt) => {
          const isThisSelected = selected === opt.label;
          const isThisCorrect = opt.label === question.correctLabel;

          let btnStyle =
            'bg-[#faf7f0] border-[#e5dfd0] text-[#16333a] hover:bg-[#ecf4f0] hover:border-[#126d5f]/50 cursor-pointer';
          if (isRevealed) {
            if (isThisCorrect) {
              btnStyle = 'bg-[#ecf4f0] border-[#126d5f] text-[#16333a] ring-1 ring-[#126d5f]';
            } else if (isThisSelected && !isThisCorrect) {
              btnStyle = 'bg-[#fbe9e4] border-[#b85828] text-[#16333a]';
            } else {
              btnStyle = 'bg-[#faf7f0]/60 border-[#e5dfd0] text-[#50686d] opacity-80';
            }
          }

          return (
            <button
              key={opt.label}
              type="button"
              disabled={isRevealed}
              onClick={() => handleSelect(opt.label)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition-all flex items-start gap-3 ${btnStyle}`}
            >
              <span
                className={`shrink-0 w-6 h-6 rounded-md font-code text-xs font-bold flex items-center justify-center mt-0.5 ${
                  isRevealed && isThisCorrect
                    ? 'bg-[#126d5f] text-white'
                    : isRevealed && isThisSelected
                    ? 'bg-[#b85828] text-white'
                    : 'bg-white border border-[#dcd5c5] text-[#16333a]'
                }`}
              >
                {opt.label}
              </span>
              <span className="flex-1 leading-snug">{opt.text}</span>
              {isRevealed && isThisCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-[#126d5f] shrink-0 mt-0.5" />
              ) : null}
              {isRevealed && isThisSelected && !isThisCorrect ? (
                <XCircle className="w-5 h-5 text-[#b85828] shrink-0 mt-0.5" />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Step-by-step worked solution & distractor breakdown */}
      {isRevealed ? (
        <div className="mt-4 pt-4 border-t border-[#e5dfd0] space-y-3">
          <div
            className={`rounded-xl p-3.5 border ${
              isStudyPreviewOnly
                ? 'bg-[#eaf0f7]/70 border-[#b6cbe0]'
                : isCorrect
                ? 'bg-[#ecf4f0]/75 border-[#b8d8cc]'
                : 'bg-[#fbe9e4]/75 border-[#e4b6a7]'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles
                className={`w-4 h-4 ${
                  isStudyPreviewOnly
                    ? 'text-[#2d5986]'
                    : isCorrect
                    ? 'text-[#126d5f]'
                    : 'text-[#b85828]'
                }`}
              />
              <span
                className={
                  isStudyPreviewOnly
                    ? 'text-[#2d5986]'
                    : isCorrect
                    ? 'text-[#126d5f]'
                    : 'text-[#9b3a24]'
                }
              >
                {isStudyPreviewOnly
                  ? `Study Mode · Verified Answer ${question.correctLabel} — Step-by-Step Solution`
                  : isCorrect
                  ? `Spot on! Answer ${question.correctLabel} — Step-by-Step Reasoning`
                  : `Not quite (you picked ${selected}; verified answer is ${question.correctLabel}) — Here’s Why`}
              </span>
            </div>
            <ol className="space-y-1.5 text-sm text-[#16333a] list-decimal list-inside">
              {question.stepByStep.map((s, idx) => (
                <li key={idx} className="leading-relaxed">
                  <span className="inline">
                    <RichGlossaryText text={s} className="inline" />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {Object.keys(question.whyOthersWrong).length > 0 ? (
            <div className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#50686d]">
                <AlertTriangle className="w-3.5 h-3.5 text-[#b85828]" />
                <span>Why the Other Choices Are Wrong (Avoid These Traps!)</span>
              </div>
              <div className="space-y-1 text-xs text-[#2c464c]">
                {(Object.entries(question.whyOthersWrong) as [string, string][]).map(([lbl, reason]) => (
                  <div key={lbl} className="leading-relaxed">
                    <strong className="font-code text-[#b85828]">Option {lbl}:</strong> {reason}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
