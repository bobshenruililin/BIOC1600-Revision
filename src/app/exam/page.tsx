'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Clock,
  ClipboardCheck,
  Search,
  Flag,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import { ALL_QUESTIONS, PAPER_2025, PAPER_2024 } from '@/data/pastPapers';
import { MODULES, MODULE_BY_SLUG } from '@/data/modules';
import type { PastPaperQuestion } from '@/types/atlas';
import { QuestionCard } from '@/components/QuestionCard';
import { QuestionFigure } from '@/components/QuestionFigure';
import { useStudyProgress } from '@/hooks/useStudyProgress';

type ExamMode = '2025' | '2024' | 'blueprint' | 'weak';

function buildBalanced50(): PastPaperQuestion[] {
  // Balanced blueprint mimicking real HKU exam: M1(2), M2(6), M3(5), M4(5), M5(7), M6(7), M7(5), M8(4), M9(5), M10(4) = 50
  const quotas: Record<string, number> = {
    'atoms-bonds': 2,
    thermodynamics: 6,
    'water-ph-buffers': 5,
    'amino-acids': 5,
    'protein-structure': 7,
    'nucleic-acids': 7,
    carbohydrates: 5,
    lipids: 4,
    'metabolism-vitamins': 5,
    'lab-practicals': 4,
  };
  const chosen: PastPaperQuestion[] = [];
  const used = new Set<string>();
  for (const [slug, qCount] of Object.entries(quotas)) {
    const pool = ALL_QUESTIONS.filter((q) => q.moduleSlug === slug).sort(() => Math.random() - 0.5);
    for (const q of pool.slice(0, qCount)) {
      chosen.push(q);
      used.add(q.id);
    }
  }
  if (chosen.length < 50) {
    const rest = ALL_QUESTIONS.filter((q) => !used.has(q.id)).sort(() => Math.random() - 0.5);
    chosen.push(...rest.slice(0, 50 - chosen.length));
  }
  return chosen.slice(0, 50);
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function ExamHubInner() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('filter');
  const { progress, hydrated, recordAnswer, recordExamRun, reviewQueueIds, weakQuestionIds } =
    useStudyProgress();

  const [activeTab, setActiveTab] = useState<'simulator' | 'bank'>(
    initialFilter === 'review' ? 'bank' : 'simulator'
  );

  // --- Bank Explorer State ---
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [onlyReview, setOnlyReview] = useState<boolean>(initialFilter === 'review');
  const [searchText, setSearchText] = useState<string>('');

  // --- Timed Exam Simulator State ---
  const [examActive, setExamActive] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examLabel, setExamLabel] = useState('');
  const [examQuestions, setExamQuestions] = useState<PastPaperQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [totalDuration, setTotalDuration] = useState(90 * 60);

  useEffect(() => {
    if (!examActive || examSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examActive, examSubmitted]);

  const startExam = (mode: ExamMode) => {
    let qs: PastPaperQuestion[] = [];
    let label = '';
    if (mode === '2025') {
      qs = PAPER_2025;
      label = 'Full HKU 2025 Final Paper (50 MCQs)';
    } else if (mode === '2024') {
      qs = PAPER_2024;
      label = 'Full HKU 2024 Final Paper (50 MCQs)';
    } else if (mode === 'blueprint') {
      qs = buildBalanced50();
      label = 'Balanced 10-Module Blueprint Mock (50 MCQs)';
    } else {
      const reviewPool = ALL_QUESTIONS.filter((q) => reviewQueueIds.includes(q.id));
      qs = reviewPool.length > 0 ? reviewPool : ALL_QUESTIONS.slice(0, 20);
      label = `Weak-Spot & Bookmark Rescue (${qs.length} MCQs)`;
    }
    const dur = Math.max(10 * 60, Math.round(qs.length * 1.8 * 60)); // 1.8 min/Q = 90 min for 50 Qs
    setExamQuestions(qs);
    setExamLabel(label);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setTotalDuration(dur);
    setSecondsLeft(dur);
    setExamSubmitted(false);
    setExamActive(true);
  };

  const submitExam = () => {
    let score = 0;
    for (const q of examQuestions) {
      const picked = answers[q.id];
      const ok = picked === q.correctLabel;
      if (ok) score += 1;
      if (picked) {
        recordAnswer(q.id, picked, ok);
      }
    }
    recordExamRun({
      id: `run-${Date.now()}`,
      mode: examLabel,
      date: Date.now(),
      score,
      total: examQuestions.length,
      elapsedSeconds: totalDuration - secondsLeft,
    });
    setExamSubmitted(true);
  };

  const filteredBank = useMemo(() => {
    const qLower = searchText.trim().toLowerCase();
    return ALL_QUESTIONS.filter((q) => {
      if (onlyReview && !reviewQueueIds.includes(q.id)) return false;
      if (yearFilter !== 'all' && String(q.year) !== yearFilter) return false;
      if (moduleFilter !== 'all' && q.moduleSlug !== moduleFilter) return false;
      if (qLower) {
        const hay = `${q.stem} ${q.conceptTag} ${q.options.map((o) => o.text).join(' ')}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [onlyReview, reviewQueueIds, yearFilter, moduleFilter, searchText]);

  const moduleBreakdown = useMemo(() => {
    if (!examSubmitted) return [];
    const map: Record<string, { slug: string; title: string; correct: number; total: number }> = {};
    for (const q of examQuestions) {
      const mod = MODULE_BY_SLUG[q.moduleSlug];
      if (!map[q.moduleSlug]) {
        map[q.moduleSlug] = {
          slug: q.moduleSlug,
          title: mod ? `M${mod.number} · ${mod.shortTitle}` : q.moduleSlug,
          correct: 0,
          total: 0,
        };
      }
      map[q.moduleSlug].total += 1;
      if (answers[q.id] === q.correctLabel) map[q.moduleSlug].correct += 1;
    }
    return Object.values(map).sort((a, b) => a.correct / a.total - b.correct / b.total);
  }, [examSubmitted, examQuestions, answers]);

  const currentQ = examQuestions[currentIdx];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbf0e1] text-[#b85828] text-xs font-bold uppercase tracking-wider">
            <ClipboardCheck className="w-3.5 h-3.5" />
            210 Verified HKU Past-Paper MCQs (2019–2025)
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
            Past Paper Bank &amp; 90-Minute Exam Simulator
          </h1>
          <p className="text-sm text-[#50686d] max-w-2xl leading-relaxed">
            Test yourself under real 90-minute exam pressure on full 2025 or 2024 papers, or browse every past-paper question with full step-by-step solutions and distractor breakdowns. Every missed question automatically enters your Weak-Spot Queue.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === 'simulator'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            Timed Exam Simulator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bank')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === 'bank'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            Browse All 210 Qs {hydrated && reviewQueueIds.length > 0 ? `(${reviewQueueIds.length} Review)` : ''}
          </button>
        </div>
      </div>

      {/* ===== TAB 1: TIMED EXAM SIMULATOR ===== */}
      {activeTab === 'simulator' ? (
        !examActive ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  mode: '2025' as ExamMode,
                  badge: 'Latest Full Paper · 50 MCQs · 90 Min',
                  title: 'HKU BIOC1600 2025 Final Examination',
                  desc: 'All 50 verified MCQs from Dec 2025 — Tramadol, asprosin, U-tube osmosis, histidine buffer, DNA extraction/PCR/ELISA, Newman φ, Glu pI, syn Z-DNA, cyclic D-mannose, Trehalose, ALA, Folate, PDH, chemiosmosis.',
                  accent: '#126d5f',
                },
                {
                  mode: '2024' as ExamMode,
                  badge: 'Full Paper · 50 MCQs · 90 Min',
                  title: 'HKU BIOC1600 2024 Final Examination',
                  desc: 'All 50 verified MCQs from Dec 2024 — α-AA, D-Serine, Newman ψ, Kyte–Doolittle transmembrane, C3′-endo/C2′-endo, Collagen repeat, Arachidonic vs. Arachidic trap, EPA, cyclic fructose, gluconeogenesis, Xanomeline.',
                  accent: '#2d5986',
                },
                {
                  mode: 'blueprint' as ExamMode,
                  badge: 'Randomized Mock · 50 MCQs · 90 Min',
                  title: 'Balanced 10-Module Exam Blueprint Mock',
                  desc: 'Fresh 50-MCQ exam sampled proportionally across Prof. Tanner, Prof. Ling, Dr. Yuen, and Labs 1 & 3 from all 2019–2025 papers.',
                  accent: '#b85828',
                },
                {
                  mode: 'weak' as ExamMode,
                  badge:
                    hydrated && reviewQueueIds.length > 0
                      ? `${reviewQueueIds.length} Queued Questions`
                      : 'Adaptive Spaced Rescue',
                  title: 'Weak-Spot & Bookmarked Rescue Drill',
                  desc:
                    hydrated && reviewQueueIds.length > 0
                      ? `Targets the exact ${weakQuestionIds.length} missed & bookmarked questions sitting in your Review Queue so you eliminate mistakes before exam day!`
                      : 'As you miss or bookmark questions anywhere on the site, they appear here for targeted mastery testing (launches a 20-Q starter mix right now).',
                  accent: '#4a6b39',
                },
              ].map((card) => (
                <div
                  key={card.mode}
                  className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#126d5f]/60 transition-colors"
                >
                  <div className="space-y-2">
                    <span
                      className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: card.accent }}
                    >
                      {card.badge}
                    </span>
                    <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">{card.title}</h2>
                    <p className="text-sm text-[#50686d] leading-relaxed">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(card.mode)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    <span>Start Timed Session</span>
                  </button>
                </div>
              ))}
            </div>

            {hydrated && progress.examRuns.length > 0 ? (
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-3">
                <h3 className="font-editorial text-xl font-semibold text-[#16333a]">Recent Simulated Exam History</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {progress.examRuns.slice(0, 6).map((run) => {
                    const pct = Math.round((run.score / run.total) * 100);
                    return (
                      <div key={run.id} className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] p-3.5">
                        <div className="text-xs font-bold text-[#16333a] truncate">{run.mode}</div>
                        <div className="flex items-baseline justify-between mt-1.5">
                          <span className="font-code text-xl font-bold text-[#126d5f]">
                            {run.score}/{run.total} ({pct}%)
                          </span>
                          <span className="font-code text-xs text-[#50686d]">{formatTime(run.elapsedSeconds)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : !examSubmitted && currentQ ? (
          /* ACTIVE TIMED EXAM INTERFACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#efeadd]">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">{examLabel}</div>
                    <div className="font-editorial text-xl font-semibold text-[#16333a]">
                      Question {currentIdx + 1} of {examQuestions.length}{' '}
                      <span className="font-code text-xs text-[#50686d]">
                        ({currentQ.year} Q{currentQ.questionNumber})
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-code text-sm font-bold ${
                        secondsLeft < 600 ? 'bg-[#fbe9e4] text-[#b85828]' : 'bg-[#ecf4f0] text-[#126d5f]'
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(secondsLeft)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                      }
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        flagged[currentQ.id]
                          ? 'bg-[#fbf0e1] text-[#b85828] border-[#e6c7a1]'
                          : 'bg-white text-[#50686d] border-[#dcd5c5]'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>{flagged[currentQ.id] ? 'Flagged' : 'Flag'}</span>
                    </button>
                  </div>
                </div>

                <p className="text-base font-medium text-[#16333a] leading-relaxed whitespace-pre-line">
                  {currentQ.stem}
                </p>

                {currentQ.figureId ? <QuestionFigure figureId={currentQ.figureId} /> : null}

                <div className="space-y-2.5 pt-1">
                  {currentQ.options.map((opt) => {
                    const isPicked = answers[currentQ.id] === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.label }))}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-3 ${
                          isPicked
                            ? 'bg-[#16333a] text-white border-[#16333a]'
                            : 'bg-[#faf7f0] text-[#16333a] border-[#e5dfd0] hover:bg-[#ecf4f0]'
                        }`}
                      >
                        <span
                          className={`shrink-0 w-6 h-6 rounded-md font-code text-xs font-bold flex items-center justify-center ${
                            isPicked ? 'bg-[#126d5f] text-white' : 'bg-white border border-[#dcd5c5] text-[#16333a]'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="leading-snug">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#efeadd]">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="px-4 py-2 rounded-lg text-sm font-semibold border border-[#dcd5c5] bg-white text-[#16333a] disabled:opacity-40 hover:bg-[#faf7f0]"
                  >
                    ← Previous
                  </button>
                  {currentIdx < examQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                      className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#126d5f] text-white hover:bg-[#0f5b4f]"
                    >
                      Next Question →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={submitExam}
                      className="px-5 py-2 rounded-lg text-sm font-bold bg-[#b85828] text-white hover:bg-[#9c4920]"
                    >
                      Finish &amp; Grade Exam
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Question Navigator Grid */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">
                    Answer Sheet ({Object.keys(answers).length}/{examQuestions.length})
                  </div>
                  <button
                    type="button"
                    onClick={() => setExamActive(false)}
                    className="text-xs font-semibold text-[#50686d] hover:text-[#b85828]"
                  >
                    Exit
                  </button>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
                  {examQuestions.map((q, idx) => {
                    const isAns = Boolean(answers[q.id]);
                    const isFlag = Boolean(flagged[q.id]);
                    const isCur = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-9 rounded-lg font-code text-xs font-bold border relative transition-all ${
                          isCur
                            ? 'ring-2 ring-[#16333a] bg-[#16333a] text-white border-[#16333a]'
                            : isAns
                            ? 'bg-[#ecf4f0] text-[#126d5f] border-[#126d5f]/50'
                            : 'bg-[#faf7f0] text-[#50686d] border-[#e5dfd0] hover:bg-white'
                        }`}
                      >
                        {idx + 1}
                        {isFlag ? (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#b85828]" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={submitExam}
                  className="w-full py-2.5 rounded-xl bg-[#b85828] hover:bg-[#9c4920] text-white text-sm font-bold transition-colors"
                >
                  Submit &amp; See Diagnostic Report
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* DIAGNOSTIC REPORT AFTER SUBMISSION */
          <div className="space-y-6">
            <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Exam Diagnostic Report</div>
                  <h2 className="font-editorial text-3xl font-semibold text-[#16333a] mt-1">{examLabel}</h2>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-code text-3xl font-bold text-[#126d5f]">
                      {examQuestions.filter((q) => answers[q.id] === q.correctLabel).length} / {examQuestions.length}
                    </div>
                    <div className="text-xs text-[#50686d]">
                      {Math.round(
                        (examQuestions.filter((q) => answers[q.id] === q.correctLabel).length /
                          examQuestions.length) *
                          100
                      )}
                      % accuracy · Time {formatTime(totalDuration - secondsLeft)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExamActive(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#16333a] text-white text-sm font-semibold hover:bg-[#126d5f]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>New Exam</span>
                  </button>
                </div>
              </div>

              {/* Weakest-first module breakdown */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">
                  Module-by-Module Breakdown (Sorted Weakest First — Click Any Module to Revise!)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {moduleBreakdown.map((m) => {
                    const pct = Math.round((m.correct / m.total) * 100);
                    return (
                      <Link
                        key={m.slug}
                        href={`/module/${m.slug}`}
                        className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] hover:border-[#126d5f] p-3.5 transition-colors flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#16333a]">{m.title}</div>
                          <div className="text-[11px] text-[#50686d] mt-0.5">Click to review notes &amp; visualizer →</div>
                        </div>
                        <span
                          className={`font-code text-sm font-bold px-2.5 py-1 rounded-lg ${
                            pct >= 80
                              ? 'bg-[#ecf4f0] text-[#126d5f]'
                              : pct >= 50
                              ? 'bg-[#fbf0e1] text-[#b85828]'
                              : 'bg-[#fbe9e4] text-[#9b3a24]'
                          }`}
                        >
                          {m.correct}/{m.total}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full Answer Review */}
            <div className="space-y-4">
              <h3 className="font-editorial text-2xl font-semibold text-[#16333a]">
                Full Question-by-Question Review (Missed Questions Highlighted)
              </h3>
              {examQuestions.map((q, idx) => {
                const picked = answers[q.id];
                const ok = picked === q.correctLabel;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-5 bg-[#fffefa] ${
                      ok ? 'border-[#126d5f]/40' : 'border-[#b85828]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        {ok ? (
                          <CheckCircle2 className="w-5 h-5 text-[#126d5f]" />
                        ) : (
                          <XCircle className="w-5 h-5 text-[#b85828]" />
                        )}
                        <span className="font-code text-xs font-bold text-[#16333a]">
                          #{idx + 1} ({q.year} Q{q.questionNumber})
                        </span>
                        <span className="text-xs font-semibold text-[#50686d]">{q.conceptTag}</span>
                      </div>
                      <span className="font-code text-xs font-bold">
                        Your pick: <span className={ok ? 'text-[#126d5f]' : 'text-[#b85828]'}>{picked || 'Blank'}</span> ·
                        Answer: <span className="text-[#126d5f]">{q.correctLabel}</span>
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#16333a] mb-2">{q.stem}</p>
                    <ol className="text-xs text-[#2c464c] space-y-1 list-decimal list-inside bg-[#faf7f0] rounded-lg p-3 border border-[#e5dfd0]">
                      {q.stepByStep.map((s, si) => (
                        <li key={si}>{s}</li>
                      ))}
                    </ol>
                  </div>
                );
              })}
            </div>
          </div>
        )
      ) : (
        /* ===== TAB 2: PAST PAPER BANK EXPLORER ===== */
        <div className="space-y-5">
          <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-4 flex items-center gap-2 px-3.5 h-10 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] focus-within:ring-2 focus-within:ring-[#126d5f]">
                <Search className="w-4 h-4 text-[#50686d] shrink-0" />
                <input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search PDH, fructose, ELISA, pI..."
                  className="w-full bg-transparent text-sm text-[#16333a] focus:outline-none"
                />
              </div>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="md:col-span-3 h-10 px-3 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] text-sm font-medium text-[#16333a]"
              >
                <option value="all">All Years (2019–2025)</option>
                <option value="2025">2025 (All 50 Qs)</option>
                <option value="2024">2024 (All 50 Qs)</option>
                <option value="2023">2023 (36 High-Yield)</option>
                <option value="2022">2022 (28 High-Yield)</option>
                <option value="2021">2021 (15 High-Yield)</option>
                <option value="2020">2020 (22 High-Yield)</option>
                <option value="2019">2019 (9 High-Yield)</option>
              </select>
              <select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                className="md:col-span-3 h-10 px-3 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] text-sm font-medium text-[#16333a]"
              >
                <option value="all">All 10 Modules</option>
                {MODULES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    M{m.number} · {m.shortTitle}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setOnlyReview((v) => !v)}
                className={`md:col-span-2 h-10 px-3 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                  onlyReview
                    ? 'bg-[#b85828] text-white border-[#b85828]'
                    : 'bg-[#fbf0e1] text-[#b85828] border-[#e6c7a1]'
                }`}
              >
                {onlyReview ? 'Review Queue ON' : `Review (${hydrated ? reviewQueueIds.length : 0})`}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between text-xs text-[#50686d]">
              <span>
                Showing <strong className="text-[#16333a]">{filteredBank.length}</strong> verified HKU past-paper questions
              </span>
              <span className="inline-flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-[#b85828]" />
                Model solutions are independently verified for learning (not an official HKU key).
              </span>
            </div>
          </div>

          {filteredBank.length === 0 ? (
            <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-10 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-[#50686d] mx-auto" />
              <div className="font-editorial text-xl font-semibold text-[#16333a]">
                {onlyReview ? 'Your Review Queue is empty — great job!' : 'No questions matched your filter'}
              </div>
              <p className="text-sm text-[#50686d]">
                {onlyReview
                  ? 'Bookmark tricky questions or answer questions incorrectly to queue them here for spaced review.'
                  : 'Try clearing the search box or switching to All Years / All 10 Modules.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyReview(false);
                  setYearFilter('all');
                  setModuleFilter('all');
                  setSearchText('');
                }}
                className="px-4 py-2 rounded-lg bg-[#16333a] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBank.map((q) => (
                <QuestionCard key={q.id} question={q} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExamPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 py-12 text-center text-sm text-[#50686d]">
          Loading Past Paper Bank &amp; Exam Simulator...
        </div>
      }
    >
      <ExamHubInner />
    </Suspense>
  );
}
