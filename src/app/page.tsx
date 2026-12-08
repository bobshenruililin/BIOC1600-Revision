'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  BookMarked,
  Sliders,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Flame,
  FileSpreadsheet,
  Layers,
} from 'lucide-react';
import { MODULES, ALL_LEARNING_OUTCOMES, TRACK_META } from '@/data/modules';
import { ALL_QUESTIONS, getQuestionsByModule } from '@/data/pastPapers';
import { useStudyProgress } from '@/hooks/useStudyProgress';

export default function HomePage() {
  const { progress, hydrated, reviewQueueIds } = useStudyProgress();

  const totalLOs = ALL_LEARNING_OUTCOMES.length;
  const masteredLOs = hydrated
    ? ALL_LEARNING_OUTCOMES.filter((lo) => progress.completedLOs[lo.id]).length
    : 0;
  const attemptedEntries = hydrated ? Object.values(progress.attempts) : [];
  const totalSolved = attemptedEntries.length;
  const totalCorrect = attemptedEntries.filter((a) => a.correct).length;
  const accuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;

  return (
    <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* HERO: Learner-First Single Source of Truth */}
      <section className="relative overflow-hidden bg-[#fffefa] border border-[#dcd5c5] rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              HKU BIOC1600 / BBMS1003 · Complete Visual Revision Atlas
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#16333a] leading-[1.12] tracking-tight">
              Learn Biochemistry From Zero — Visually, Intuitively, and Tied Straight to Every Exam Question.
            </h1>
            <p className="text-base text-[#50686d] leading-relaxed max-w-2xl">
              Your single source of truth for all <strong className="text-[#16333a]">10 modules</strong>,{' '}
              <strong className="text-[#16333a]">{totalLOs} official HKU Learning Objectives</strong>, and{' '}
              <strong className="text-[#16333a]">{ALL_QUESTIONS.length} verified 2019–2025 past-paper MCQs</strong>.
              Every single phrase is explained in plain human English before it’s used — and clickable anywhere for an instant analogy!
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/module/atoms-bonds"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Module 1 From Scratch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/memory"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#ecf4f0] hover:bg-[#dceee6] text-[#126d5f] border border-[#b8d8cc] text-sm font-semibold transition-colors"
              >
                <Brain className="w-4 h-4" />
                <span>Memory Vault &amp; Mnemonics</span>
              </Link>
              <Link
                href="/flashcards"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#eaf0f7] hover:bg-[#dce7f3] text-[#2d5986] border border-[#c7d8ea] text-sm font-semibold transition-colors"
              >
                <Layers className="w-4 h-4" />
                <span>85 Spaced-Rep Flashcards</span>
              </Link>
              <Link
                href="/exam"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#fbf0e1] hover:bg-[#f5e1c6] text-[#b85828] border border-[#e6c7a1] text-sm font-semibold transition-colors"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Take 90-Min 2025 / 2024 Mock Exam</span>
              </Link>
              <Link
                href="/drills"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-[#ecf4f0] text-[#16333a] border border-[#dcd5c5] text-sm font-semibold transition-colors"
              >
                <Calculator className="w-4 h-4 text-[#126d5f]" />
                <span>Infinite Math Drills</span>
              </Link>
            </div>
          </div>

          {/* Live Mastery Cockpit */}
          <div className="lg:col-span-5 atlas-grid-canvas rounded-2xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#50686d]">
                Your Live Revision Progress
              </span>
              <span className="font-code text-xs font-bold text-[#126d5f]">
                {Math.round((masteredLOs / totalLOs) * 100)}% Syllabus Mastered
              </span>
            </div>

            <div className="h-3 rounded-full bg-[#e5dfd0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#126d5f] transition-all duration-300"
                style={{ width: `${Math.round((masteredLOs / totalLOs) * 100)}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#fffefa] border border-[#e5dfd0] p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#50686d]">LOs Mastered</div>
                <div className="font-code text-2xl font-bold text-[#16333a] mt-0.5">
                  {masteredLOs}
                  <span className="text-sm text-[#50686d] font-normal"> / {totalLOs}</span>
                </div>
              </div>
              <div className="rounded-xl bg-[#fffefa] border border-[#e5dfd0] p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#50686d]">Past Papers Done</div>
                <div className="font-code text-2xl font-bold text-[#2d5986] mt-0.5">
                  {totalSolved}
                  <span className="text-sm text-[#50686d] font-normal"> / {ALL_QUESTIONS.length}</span>
                </div>
              </div>
              <div className="rounded-xl bg-[#fffefa] border border-[#e5dfd0] p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#50686d]">MCQ Accuracy</div>
                <div className="font-code text-2xl font-bold text-[#126d5f] mt-0.5">
                  {totalSolved > 0 ? `${accuracy}%` : '—'}
                </div>
              </div>
              <div className="rounded-xl bg-[#fffefa] border border-[#e5dfd0] p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#b85828] flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> Drill Streak
                </div>
                <div className="font-code text-2xl font-bold text-[#b85828] mt-0.5">
                  {hydrated ? progress.drillStreak : 0}
                </div>
              </div>
            </div>

            {hydrated && reviewQueueIds.length > 0 ? (
              <Link
                href="/exam?filter=review"
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] text-xs font-bold text-[#b85828] hover:bg-[#f6e1c6] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{reviewQueueIds.length} Weak Spot / Bookmarked Qs waiting!</span>
                </span>
                <span>Rescue →</span>
              </Link>
            ) : (
              <div className="text-xs text-[#50686d] bg-[#fffefa]/90 rounded-xl p-3 border border-[#e5dfd0]">
                Progress auto-saves locally in your browser — check off LOs, bookmark hard questions, and watch weak spots disappear.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HOW YOU LEARN HERE (4-Step Active Learning Loop) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            step: '01',
            icon: BookOpen,
            title: 'Zero-Jargon Notes + Instant Glossary',
            desc: 'Every module starts with a 30-second plain-English story and defines every term up front. Click any dotted-underlined word anytime for an instant analogy.',
            accent: '#126d5f',
            href: '/glossary',
            cta: 'Open A–Z Glossary',
          },
          {
            step: '02',
            icon: Sliders,
            title: '10 Hands-On Visual Labs',
            desc: 'Predict before clicking! Twist C=C bonds, shift buffers, plot Ramachandran clashes, mirror D/L fructose, toggle Insulin/Glucagon on PDH, and run PCR/ELISA.',
            accent: '#2d5986',
            href: '/module/metabolism-vitamins',
            cta: 'Try Metabolism Lab',
          },
          {
            step: '03',
            icon: ClipboardCheck,
            title: 'All 350 Real HKU Past-Paper MCQs',
            desc: 'All 7 full exams (2019–2025, 50/50 each) organized BY TOPIC/MODULE and by Learning Objective — with Study Mode, vector figures, and distractor traps.',
            accent: '#b85828',
            href: '/exam',
            cta: 'Open By-Topic Past Papers',
          },
          {
            step: '04',
            icon: Calculator,
            title: 'Infinite Drills & Printable Sheet',
            desc: 'Drill randomized concentration, Avogadro, ΔG, buffer, pI, and helix problems endlessly — then print the 1-page Master Formula & Top 20 Traps sheet.',
            accent: '#4a6b39',
            href: '/reference',
            cta: 'View Formula Sheet',
          },
        ].map((card) => (
          <Link
            key={card.step}
            href={card.href}
            className="group bg-[#fffefa] border border-[#dcd5c5] hover:border-[#126d5f] rounded-2xl p-5 flex flex-col justify-between gap-3 transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span
                  className="w-8 h-8 rounded-lg text-white flex items-center justify-center"
                  style={{ backgroundColor: card.accent }}
                >
                  <card.icon className="w-4 h-4" />
                </span>
                <span className="font-code text-xs font-bold text-[#9aa8ab]">STEP {card.step}</span>
              </div>
              <h2 className="font-editorial text-lg font-semibold text-[#16333a] group-hover:text-[#126d5f] transition-colors">
                {card.title}
              </h2>
              <p className="text-xs text-[#50686d] leading-relaxed">{card.desc}</p>
            </div>
            <div className="text-xs font-bold text-[#126d5f] inline-flex items-center gap-1 pt-1">
              <span>{card.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </section>

      {/* HKU EXAM BLUEPRINT BAR */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
              Where Do the 50 Final-Exam Marks Come From?
            </h2>
            <p className="text-xs text-[#50686d] mt-0.5">
              Mapped directly across HKU BIOC1600 2019–2025 Final Exams (90 minutes · 50 equal-weight MCQs · no negative marking)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/glossary" className="inline-flex items-center gap-1 text-xs font-semibold text-[#126d5f] hover:underline">
              <BookMarked className="w-3.5 h-3.5" /> Plain-English Glossary
            </Link>
            <span className="text-[#dcd5c5]">·</span>
            <Link href="/reference" className="inline-flex items-center gap-1 text-xs font-semibold text-[#b85828] hover:underline">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Printable Formula Sheet
            </Link>
          </div>
        </div>

        {/* Visual weighted bar */}
        <div className="h-4 rounded-full overflow-hidden flex gap-0.5">
          <div className="bg-[#126d5f] h-full" style={{ width: '24%' }} title="Prof. Tanner (M1–M3): ~11–13 Qs" />
          <div className="bg-[#2d5986] h-full" style={{ width: '29%' }} title="Prof. Ling (M4–M6): ~13–16 Qs" />
          <div className="bg-[#b85828] h-full" style={{ width: '33%' }} title="Dr. Yuen (M7–M9): ~16–18 Qs" />
          <div className="bg-[#4a6b39] h-full" style={{ width: '14%' }} title="Labs 1 & 3 (M10): ~6–10 Qs" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { track: 'tanner' as const, mods: 'Modules 1–3', share: '~11–13 Qs / exam (24%)', focus: 'Skeletal mass, µg/mL→µM, ΔG, K′eq, Buffers, Osmosis' },
            { track: 'ling' as const, mods: 'Modules 4–6', share: '~13–16 Qs / exam (29%)', focus: 'Amino acids, pI, Ramachandran, α-helix, DNA A/B/Z, Transcription' },
            { track: 'yuen' as const, mods: 'Modules 7–9', share: '~16–18 Qs / exam (33%)', focus: 'Carbs, Essential/Trans Lipids, Glycolysis, PDH, TCA, Vitamins' },
            { track: 'labs' as const, mods: 'Module 10', share: '~6–10 Qs / exam (14%)', focus: 'SDS/EtOH DNA extraction, PCR 3 steps, STR gels, Indirect/Sandwich ELISA' },
          ].map((t) => (
            <div key={t.track} className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-3 space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: TRACK_META[t.track].accentHex }} />
                <span className="font-bold text-[#16333a]">{TRACK_META[t.track].label}</span>
              </div>
              <div className="font-code text-[11px] font-bold" style={{ color: TRACK_META[t.track].accentHex }}>
                {t.mods} · {t.share}
              </div>
              <p className="text-[11px] text-[#50686d] leading-snug">{t.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ALL 10 MODULES ATLAS GRID */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#16333a]">
              All 10 Syllabus Modules (Start Anywhere, Master Everything)
            </h2>
            <p className="text-sm text-[#50686d] mt-0.5">
              Each module packs Save-My-Exams-style readable notes, clickable definitions, a custom interactive lab, and every linked past paper question.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODULES.map((mod) => {
            const track = TRACK_META[mod.track];
            const loCount = mod.learningOutcomes.length;
            const loDone = hydrated
              ? mod.learningOutcomes.filter((lo) => progress.completedLOs[lo.id]).length
              : 0;
            const pct = Math.round((loDone / loCount) * 100);
            const qCount = getQuestionsByModule(mod.slug).length;

            return (
              <Link
                key={mod.slug}
                href={`/module/${mod.slug}`}
                className="group bg-[#fffefa] border border-[#dcd5c5] hover:border-[#126d5f] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-code text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
                        style={{ backgroundColor: track.accentHex }}
                      >
                        Module {mod.number}
                      </span>
                      <span className="text-xs font-medium text-[#50686d]">{mod.lecturer}</span>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f5f2ea] text-[#50686d]">
                      {mod.examWeight}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#16333a] group-hover:text-[#126d5f] transition-colors flex items-center gap-2">
                    <span>{mod.title}</span>
                    {pct === 100 ? <CheckCircle2 className="w-5 h-5 text-[#126d5f] shrink-0" /> : null}
                  </h3>

                  <p className="text-sm text-[#50686d] leading-relaxed">{mod.tagline}</p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#efeadd]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#16333a]">
                      {loDone}/{loCount} LOs Mastered · {qCount} Past-Paper Qs
                    </span>
                    <span className="font-code font-bold text-[#126d5f] inline-flex items-center gap-1">
                      Open Studio <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#e5dfd0] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: track.accentHex }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
