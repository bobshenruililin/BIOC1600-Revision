'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sliders,
  ClipboardList,
  Zap,
  CheckCircle2,
  Circle,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Eye,
  GraduationCap,
  PlayCircle,
  ExternalLink,
} from 'lucide-react';
import type { ModuleData, LearningOutcome } from '@/types/atlas';
import { MODULES, TRACK_META } from '@/data/modules';
import { MODULE_VIDEOS } from '@/data/moduleVideos';
import { getQuestionsByIds, getQuestionsByLo, getQuestionsByModule } from '@/data/pastPapers';
import { ModuleVisualizerSwitch } from '@/components/visualizers/ModuleVisualizerSwitch';
import { RichGlossaryText } from '@/components/RichGlossaryText';
import { VisualFormulaCard } from '@/components/VisualFormulaCard';
import { LOVisualBox } from '@/components/lo-visuals/LOVisualBox';
import { QuestionCard } from '@/components/QuestionCard';
import { useStudyProgress } from '@/hooks/useStudyProgress';

type StudioTab = 'learn' | 'visualize' | 'practice' | 'recall';

function LearningOutcomeCard({
  lo,
  trackColor,
  isDone,
  onToggleDone,
}: {
  lo: LearningOutcome;
  trackColor: string;
  isDone: boolean;
  onToggleDone: () => void;
}) {
  const [showQuestions, setShowQuestions] = useState(false);
  const [showSelfCheck, setShowSelfCheck] = useState(false);
  const byLo = getQuestionsByLo(lo.id);
  const byManual = getQuestionsByIds(lo.linkedQuestionIds);
  const seen = new Set<string>();
  const linkedQs = [...byLo, ...byManual]
    .filter((q) => {
      if (seen.has(q.id)) return false;
      seen.add(q.id);
      return true;
    })
    .sort((a, b) => b.year - a.year || a.questionNumber - b.questionNumber);

  return (
    <article
      id={lo.id}
      className={`scroll-mt-24 rounded-2xl border bg-[#fffefa] overflow-hidden transition-colors ${
        isDone ? 'border-[#126d5f]/60' : 'border-[#dcd5c5]'
      }`}
    >
      {/* Save My Exams-inspired Objective Header */}
      <div className="px-5 sm:px-6 py-4 bg-[#faf7f0] border-b border-[#e5dfd0] flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-code text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
              style={{ backgroundColor: trackColor }}
            >
              {lo.code}
            </span>
            <span className="text-xs font-medium text-[#50686d]">{lo.sourceSlide}</span>
            {linkedQs.length > 0 ? (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#fbf0e1] text-[#b85828]">
                Tested in {linkedQs.length} Past Paper Q{linkedQs.length > 1 ? 's' : ''}
              </span>
            ) : null}
          </div>
          <h3 className="font-editorial text-xl sm:text-[22px] font-semibold text-[#16333a] leading-snug">
            {lo.officialText}
          </h3>
        </div>

        <button
          type="button"
          onClick={onToggleDone}
          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            isDone
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0] hover:border-[#126d5f]'
          }`}
        >
          {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4 text-[#50686d]" />}
          <span>{isDone ? 'Mastered' : 'Mark Mastered'}</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-5">
        {/* Step 1: Zero-Background Plain-English Intuition */}
        <div className="rounded-xl bg-[#ecf4f0]/75 border border-[#b8d8cc] p-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#126d5f] shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm text-[#16333a]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">
              Start Here · Plain-English Intuition (Zero Background Assumed)
            </div>
            <RichGlossaryText text={lo.zeroPrereqIntuition} />
          </div>
        </div>

        {/* Step 1.5: Dedicated Inline Visual Diagram for This Exact LO */}
        <LOVisualBox loId={lo.id} loCode={lo.code} />

        {/* Step 2: Structured Revision Notes */}
        <div className="space-y-4">
          {lo.keyIdeas.map((idea, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#ebe4d6] bg-white p-4 sm:p-5 space-y-2.5"
            >
              <h4 className="font-editorial text-lg font-semibold text-[#16333a] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#f5f2ea] text-[#50686d] font-code text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{idea.heading}</span>
              </h4>
              <div className="text-[15px] text-[#223d44]">
                <RichGlossaryText text={idea.body} />
              </div>
              {idea.formula ? <VisualFormulaCard rawFormula={idea.formula} /> : null}
            </div>
          ))}
        </div>

        {/* Comparison Table if present */}
        {lo.comparisonTable ? (
          <div className="rounded-xl border border-[#dcd5c5] overflow-hidden">
            {lo.comparisonTable.title ? (
              <div className="px-4 py-2.5 bg-[#f5f2ea] border-b border-[#dcd5c5] text-xs font-bold uppercase tracking-wider text-[#16333a]">
                {lo.comparisonTable.title}
              </div>
            ) : null}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-[#faf7f0] border-b border-[#e5dfd0]">
                    {lo.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-2.5 text-xs font-bold text-[#16333a]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efeadd]">
                  {lo.comparisonTable.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-[#faf7f0]/70">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-2.5 text-xs sm:text-sm align-top ${
                            ci === 0 ? 'font-semibold text-[#16333a]' : 'text-[#2c464c]'
                          }`}
                        >
                          <RichGlossaryText text={cell} enableGlossary={ci > 0} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {/* Save My Exams Style Worked Example */}
        {lo.workedExample ? (
          <div className="rounded-xl border-2 border-[#126d5f]/40 bg-[#f6fbf9] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#126d5f]">
              <GraduationCap className="w-4 h-4" />
              <span>Worked Example · {lo.workedExample.title}</span>
            </div>
            <div className="text-sm font-semibold text-[#16333a] bg-white rounded-lg p-3 border border-[#d6e8e1]">
              {lo.workedExample.problem}
            </div>
            <ol className="space-y-1.5 text-sm text-[#16333a] list-decimal list-inside">
              {lo.workedExample.steps.map((st, si) => (
                <li key={si} className="leading-relaxed">
                  {st}
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#d6e8e1]">
              <span className="font-code text-sm font-bold text-[#126d5f]">
                Final Answer: {lo.workedExample.answer}
              </span>
              <span className="text-xs text-[#50686d]">{lo.workedExample.takeaway}</span>
            </div>
          </div>
        ) : null}

        {/* Save My Exams Style Examiner Tips & Common Traps */}
        {lo.examTraps.length > 0 ? (
          <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b85828]">
              <AlertTriangle className="w-4 h-4" />
              <span>Examiner Tips &amp; HKU Exam Traps</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#16333a]">
              {lo.examTraps.map((trap, ti) => (
                <li key={ti} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#b85828] shrink-0" />
                  <div className="flex-1">
                    <RichGlossaryText text={trap} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Memory Anchor + Active Recall Self-Check */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#eaf0f7]/75 border border-[#c4d5e8] p-3.5 text-xs sm:text-sm text-[#16333a]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2d5986] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Memory Anchor</span>
            </div>
            <p className="leading-relaxed font-medium">{lo.memoryHook}</p>
          </div>

          <div className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-3.5 text-xs sm:text-sm text-[#16333a]">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#50686d]">
                Cover &amp; Check · Active Recall
              </span>
              <button
                type="button"
                onClick={() => setShowSelfCheck((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#126d5f] hover:underline"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showSelfCheck ? 'Hide Key Check' : 'Check My Answer'}</span>
              </button>
            </div>
            <p className="text-xs text-[#50686d] leading-relaxed">
              Look away and explain in one sentence: <em>“{lo.officialText}”</em>
            </p>
            {showSelfCheck ? (
              <div className="mt-2 pt-2 border-t border-[#e5dfd0] text-xs text-[#16333a] leading-relaxed">
                <strong>Core Check:</strong> {lo.memoryHook}
              </div>
            ) : null}
          </div>
        </div>

        {/* Linked Real HKU Past Paper Questions */}
        {linkedQs.length > 0 ? (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowQuestions((v) => !v)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4" />
                <span>
                  Prove You Know {lo.code}: Try {linkedQs.length} Linked HKU Past-Paper Question
                  {linkedQs.length > 1 ? 's' : ''}
                </span>
              </span>
              {showQuestions ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            {showQuestions ? (
              <div className="mt-3 space-y-3">
                {linkedQs.map((q) => (
                  <QuestionCard key={q.id} question={q} compact />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function ModuleStudio({ moduleData }: { moduleData: ModuleData }) {
  const [tab, setTab] = useState<StudioTab>('learn');
  const [revealedChallenges, setRevealedChallenges] = useState<Record<number, boolean>>({});
  const { progress, hydrated, toggleLO } = useStudyProgress();

  const track = TRACK_META[moduleData.track];
  const moduleQuestions = getQuestionsByModule(moduleData.slug);

  const completedCount = hydrated
    ? moduleData.learningOutcomes.filter((lo) => progress.completedLOs[lo.id]).length
    : 0;
  const totalLOs = moduleData.learningOutcomes.length;
  const pct = totalLOs > 0 ? Math.round((completedCount / totalLOs) * 100) : 0;

  const prevModule = MODULES.find((m) => m.number === moduleData.number - 1);
  const nextModule = MODULES.find((m) => m.number === moduleData.number + 1);

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Compact 10-Module Quick Switcher */}
      <div className="overflow-x-auto pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          {MODULES.map((m) => {
            const active = m.slug === moduleData.slug;
            const modDone =
              hydrated && m.learningOutcomes.every((lo) => progress.completedLOs[lo.id]);
            return (
              <Link
                key={m.slug}
                href={`/module/${m.slug}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#16333a] text-white border-[#16333a]'
                    : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                }`}
              >
                <span className="font-code opacity-75">M{m.number}</span>
                <span>{m.shortTitle}</span>
                {modDone ? <CheckCircle2 className="w-3.5 h-3.5 text-[#58c4b0]" /> : null}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Module Header Banner */}
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: track.accentHex }}
              >
                Module {moduleData.number} of 10 · {track.label}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#f5f2ea] text-[#50686d]">
                {moduleData.examWeight}
              </span>
              <span className="text-xs font-semibold text-[#50686d]">
                ~{moduleData.estimatedMinutes} min study · {totalLOs} Official LOs
              </span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
              {moduleData.title}
            </h1>
            <p className="text-base text-[#50686d] leading-relaxed">{moduleData.tagline}</p>
          </div>

          {/* Live Mastery Gauge */}
          <div className="shrink-0 w-full lg:w-64 rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#16333a]">
              <span>Module LO Mastery</span>
              <span className="font-code text-[#126d5f]">
                {completedCount}/{totalLOs} ({pct}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#e5dfd0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#126d5f] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-[11px] text-[#50686d]">
              Tip: Click any <span className="underline decoration-dotted decoration-[#126d5f]">dotted word</span> in the notes for an instant plain-English definition!
            </p>
          </div>
        </div>

        {/* 4-Step Mastery Workflow Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#efeadd]">
          {[
            { id: 'learn' as StudioTab, icon: BookOpen, label: `1. Revision Notes (${totalLOs} LOs)` },
            { id: 'visualize' as StudioTab, icon: Sliders, label: '2. Interactive Lab' },
            {
              id: 'practice' as StudioTab,
              icon: ClipboardList,
              label: `3. Past Papers (${moduleQuestions.length} Qs)`,
            },
            { id: 'recall' as StudioTab, icon: Zap, label: '4. 1-Minute Recall' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                tab === id
                  ? 'bg-[#16333a] text-white border-[#16333a]'
                  : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ===== TAB 1: SAVE MY EXAMS REVISION NOTES ===== */}
      {tab === 'learn' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sticky LO Outline Sidebar on Desktop */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-20 space-y-3">
            <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">
                Learning Objectives Map
              </div>
              <nav className="space-y-1">
                <a
                  href="#big-picture"
                  className="block px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#126d5f] hover:bg-[#ecf4f0]"
                >
                  Start: Big Picture &amp; Words First
                </a>
                {moduleData.learningOutcomes.map((lo) => {
                  const done = hydrated && Boolean(progress.completedLOs[lo.id]);
                  return (
                    <a
                      key={lo.id}
                      href={`#${lo.id}`}
                      className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg text-xs text-[#16333a] hover:bg-[#faf7f0] transition-colors"
                    >
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#126d5f] shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-[#a0adaf] shrink-0 mt-0.5" />
                      )}
                      <span className="leading-snug line-clamp-2">
                        <strong className="font-code">{lo.code}:</strong> {lo.officialText}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => setTab('visualize')}
              className="w-full py-2.5 px-4 rounded-xl bg-[#126d5f] hover:bg-[#0f5b4f] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Open Interactive Visualizer →</span>
            </button>
          </aside>

          {/* Main Notes Column */}
          <div className="lg:col-span-9 space-y-6">
            {/* Big Picture + Prerequisite Vocabulary Reset */}
            <section
              id="big-picture"
              className="scroll-mt-24 bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 sm:p-6 space-y-5"
            >
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                  Step 0 · The 30-Second Big Picture (Before Any Jargon)
                </div>
                <div className="text-base text-[#16333a] leading-relaxed">
                  <RichGlossaryText text={moduleData.bigPicture} />
                </div>
              </div>

              <div className="pt-4 border-t border-[#efeadd] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">
                    Words You Need First (Zero-Background Vocabulary Reset)
                  </div>
                  <Link href="/glossary" className="text-xs font-semibold text-[#126d5f] hover:underline">
                    Full A–Z Glossary →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {moduleData.prerequisiteReset.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-3.5 space-y-1"
                    >
                      <div className="font-editorial font-semibold text-base text-[#16333a]">
                        {item.term}
                      </div>
                      <p className="text-xs sm:text-sm text-[#2c464c] leading-relaxed">
                        {item.plainMeaning}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Curated Video Companions (Modules 4–10) */}
            {MODULE_VIDEOS[moduleData.slug]?.length ? (
              <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2d5986]">
                    <PlayCircle className="w-4 h-4" />
                    <span>Watch First · Curated Visual Video Companions</span>
                  </div>
                  <span className="text-[11px] text-[#50686d]">
                    Watch at 1.25–1.5× to build the mental movie, then drill below!
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {MODULE_VIDEOS[moduleData.slug].map((v) => (
                    <a
                      key={v.title}
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl bg-[#faf7f0] hover:bg-[#eaf0f7] border border-[#e5dfd0] hover:border-[#2d5986] p-3.5 flex flex-col justify-between gap-2 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#2d5986]">
                          {v.channel}
                        </div>
                        <div className="font-editorial font-semibold text-sm text-[#16333a] group-hover:text-[#2d5986] leading-snug">
                          {v.title}
                        </div>
                        <p className="text-xs text-[#50686d] leading-relaxed">{v.focus}</p>
                      </div>
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2d5986]">
                        <span>Open on YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Every Learning Objective Card */}
            {moduleData.learningOutcomes.map((lo) => (
              <LearningOutcomeCard
                key={lo.id}
                lo={lo}
                trackColor={track.accentHex}
                isDone={hydrated && Boolean(progress.completedLOs[lo.id])}
                onToggleDone={() => toggleLO(lo.id)}
              />
            ))}
          </div>
        </div>
      ) : null}

      {/* ===== TAB 2: INTERACTIVE VISUALIZER LAB ===== */}
      {tab === 'visualize' ? (
        <div className="space-y-6">
          <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                Hands-On Intuition Workbench
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a]">
                {moduleData.visualizerTitle}
              </h2>
              <p className="text-sm text-[#50686d] leading-relaxed">{moduleData.visualizerSubtitle}</p>
            </div>

            {/* Predict-Before-Clicking Guided Challenges */}
            {moduleData.visualizerChallenges.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {moduleData.visualizerChallenges.map((ch, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#fbf0e1]/70 border border-[#e6c7a1] p-4 space-y-2"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#b85828]">
                      Predict Before Clicking · Challenge {idx + 1}
                    </div>
                    <p className="text-sm font-medium text-[#16333a] leading-snug">{ch.prompt}</p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedChallenges((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="text-xs font-bold text-[#126d5f] hover:underline"
                    >
                      {revealedChallenges[idx] ? 'Hide Explanation' : 'Reveal Why →'}
                    </button>
                    {revealedChallenges[idx] ? (
                      <div className="pt-2 border-t border-[#e6c7a1] text-xs text-[#16333a] leading-relaxed">
                        <RichGlossaryText text={ch.reveal} />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            {/* Live Module Interactive Simulator */}
            <ModuleVisualizerSwitch slug={moduleData.slug} />
          </div>
        </div>
      ) : null}

      {/* ===== TAB 3: MODULE PAST PAPERS ===== */}
      {tab === 'practice' ? (
        <div className="space-y-4">
          <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
                All {moduleQuestions.length} Real HKU Past-Paper MCQs for {moduleData.shortTitle}
              </h2>
              <p className="text-xs text-[#50686d] mt-0.5">
                Every question below came from HKU BIOC1600 2019–2025 exams. Missed questions are automatically added to your Review Queue.
              </p>
            </div>
            <Link
              href="/exam"
              className="px-4 py-2 rounded-xl bg-[#16333a] text-white text-xs font-semibold hover:bg-[#126d5f]"
            >
              Take Full 50-MCQ Timed Exam →
            </Link>
          </div>
          {moduleQuestions.map((q) => (
            <QuestionCard key={q.id} question={q} />
          ))}
        </div>
      ) : null}

      {/* ===== TAB 4: 1-MINUTE RECALL SHEET ===== */}
      {tab === 'recall' ? (
        <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">
              Exam-Eve Rapid Review
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a]">
              Module {moduleData.number} · 1-Minute Core Recall Sheet
            </h2>
            <p className="text-sm text-[#50686d]">
              If you can effortlessly explain every single bullet below aloud, you have locked down this module!
            </p>
          </div>
          <ul className="space-y-3">
            {moduleData.oneMinuteRecall.map((line, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#faf7f0] border border-[#e5dfd0] text-sm text-[#16333a]"
              >
                <span className="font-code text-xs font-bold w-6 h-6 rounded-md bg-[#126d5f] text-white flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 leading-relaxed">
                  <RichGlossaryText text={line} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Bottom Prev / Next Module Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#dcd5c5]">
        {prevModule ? (
          <Link
            href={`/module/${prevModule.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fffefa] border border-[#dcd5c5] text-sm font-semibold text-[#16333a] hover:bg-[#ecf4f0]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              M{prevModule.number}: {prevModule.shortTitle}
            </span>
          </Link>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fffefa] border border-[#dcd5c5] text-sm font-semibold text-[#16333a] hover:bg-[#ecf4f0]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Atlas Home</span>
          </Link>
        )}

        {nextModule ? (
          <Link
            href={`/module/${nextModule.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16333a] text-white text-sm font-semibold hover:bg-[#126d5f]"
          >
            <span>
              Next · M{nextModule.number}: {nextModule.shortTitle}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            href="/exam"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#b85828] text-white text-sm font-semibold hover:bg-[#9c4920]"
          >
            <span>Finished All 10 Modules! Launch 50-MCQ Exam Simulator</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
