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
  Layers,
  Eye,
  EyeOff,
  ListTree,
  Calendar,
  ArrowRight,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  ALL_YEARS,
  PAPERS_BY_YEAR,
  getQuestionsByModule,
} from '@/data/pastPapers';
import { MODULES, MODULE_BY_SLUG, TRACK_META } from '@/data/modules';
import type { PastPaperQuestion } from '@/types/atlas';
import { QuestionCard } from '@/components/QuestionCard';
import { QuestionFigure } from '@/components/QuestionFigure';
import { useStudyProgress } from '@/hooks/useStudyProgress';

type ExamTab = 'topics' | 'simulator' | 'bank';
type StatusFilter = 'all' | 'unanswered' | 'missed' | 'mastered' | 'recurring';

const YEAR_META: Record<number, { highlight: string; accent: string }> = {
  2025: {
    highlight: 'Tramadol, asprosin, U-tube osmosis, histidine buffer, DNA/PCR/ELISA, Newman φ, Glu pI, syn Z-DNA, cyclic mannose, Trehalose, ALA, PDH, chemiosmosis.',
    accent: '#126d5f',
  },
  2024: {
    highlight: 'α-AA, D-Serine, Newman ψ, Kyte–Doolittle transmembrane, C3′-endo/C2′-endo, Collagen repeat, Arachidonic vs. Arachidic, EPA, cyclic fructose, Xanomeline.',
    accent: '#2d5986',
  },
  2023: {
    highlight: 'Thr 2 chiral centers, cis-Proline, transmembrane Leu, 18-aa α-helix turns, Glu pI, acetate buffer + HCl, D-fructose epimer, Trehalose, glycolysis/TCA net yields, SDS & STRs.',
    accent: '#b85828',
  },
  2022: {
    highlight: 'L-α-AA stereochemistry, D-Serine, Glu–Cys peptide bond, phosphatidic acid ester bond, Maltose 10 chiral centers, D-glucose epimers, G1P→G6P ΔG°′, Melamine, ELISA Fc enzyme.',
    accent: '#4a6b39',
  },
  2021: {
    highlight: 'Ornithine α-AA, Leu–Ala dipeptide bonds 1–4 & steric clash, ssDNA hairpins, closed-DNA unwinding (+Wr), Aspirin MW, 100-nm vesicle count, Sucrose 9 chiral centers, β-ox C20 (9 NADH), ω-9 PUFA, Proteinase K 55°C.',
    accent: '#6b4c8c',
  },
  2020: {
    highlight: 'D416G spike mutation, O–H/N–H/C–H bond lengths, 40-nm synaptic vesicle, Pokfulamase ATP coupling, D-galactofuranose C5, β-D-arabinopyranose, Syndecan, PDH phosphatase, SARS-CoV-2 ELISA curve, L-ODAP vs D-Glu, heptad repeat, tRNA 5′-AUG-3′ → His.',
    accent: '#1f6f8b',
  },
  2019: {
    highlight: 'Capped hexapeptide (6 AAs, Met), A-form DNA Lk invariance, Adenine deamination → Hypoxanthine:C, RNA→dsDNA %G, Sucrose, β-D-arabinose, Vitamin B9 neural tube defects, Cocaine 303 g/mol, MgCl₂ trap, His at pH 5, two-locus STR paternity gel.',
    accent: '#8c5300',
  },
};

function buildBalanced50(): PastPaperQuestion[] {
  const quotas: Record<string, number> = {
    'atoms-bonds': 2,
    thermodynamics: 6,
    'water-ph-buffers': 4,
    'amino-acids': 4,
    'protein-structure': 7,
    'nucleic-acids': 6,
    carbohydrates: 6,
    lipids: 4,
    'metabolism-vitamins': 6,
    'lab-practicals': 5,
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
  const initialTabParam = searchParams.get('tab');
  const initialModuleParam = searchParams.get('module');

  const { progress, hydrated, recordAnswer, recordExamRun, reviewQueueIds, weakQuestionIds } =
    useStudyProgress();

  const resolvedInitialTab: ExamTab =
    initialFilter === 'review' || initialTabParam === 'bank'
      ? 'bank'
      : initialTabParam === 'simulator'
      ? 'simulator'
      : 'topics';

  const [activeTab, setActiveTab] = useState<ExamTab>(resolvedInitialTab);

  // --- By-Topic Hub State ---
  const [selectedModuleSlug, setSelectedModuleSlug] = useState<string>(
    initialModuleParam && MODULE_BY_SLUG[initialModuleParam]
      ? initialModuleParam
      : MODULES[0].slug
  );
  const [topicGroupByLo, setTopicGroupByLo] = useState<boolean>(true);
  const [topicStatus, setTopicStatus] = useState<StatusFilter>('all');
  const [topicYearFilter, setTopicYearFilter] = useState<string>('all');
  const [studyMode, setStudyMode] = useState<boolean>(false);

  // --- Bank Explorer State ---
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [onlyReview, setOnlyReview] = useState<boolean>(initialFilter === 'review');
  const [searchText, setSearchText] = useState<string>('');

  // --- Timed Exam / Focused Drill Runner State ---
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

  const launchCustomSession = (qs: PastPaperQuestion[], label: string) => {
    if (qs.length === 0) return;
    const dur = Math.max(5 * 60, Math.round(qs.length * 1.8 * 60)); // 1.8 min/Q = 90 min for 50 Qs
    setExamQuestions(qs);
    setExamLabel(label);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setTotalDuration(dur);
    setSecondsLeft(dur);
    setExamSubmitted(false);
    setExamActive(true);
    setActiveTab('simulator');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const startYearExam = (year: number) => {
    const qs = PAPERS_BY_YEAR[year] ?? [];
    launchCustomSession(qs, `Full HKU ${year} Final Paper (${qs.length} MCQs)`);
  };

  const startBlueprintExam = () => {
    launchCustomSession(buildBalanced50(), 'Balanced 10-Module Blueprint Mock (50 MCQs)');
  };

  const startWeakRescue = () => {
    const reviewPool = ALL_QUESTIONS.filter((q) => reviewQueueIds.includes(q.id));
    const qs = reviewPool.length > 0 ? reviewPool : ALL_QUESTIONS.slice(0, 20);
    launchCustomSession(qs, `Weak-Spot & Bookmark Rescue (${qs.length} MCQs)`);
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

  // --- Per-module live mastery statistics across all 350 Qs ---
  const moduleStats = useMemo(() => {
    return MODULES.map((mod) => {
      const qs = getQuestionsByModule(mod.slug);
      let attempted = 0;
      let mastered = 0;
      let missed = 0;
      if (hydrated) {
        for (const q of qs) {
          const att = progress.attempts[q.id];
          if (att) {
            attempted += 1;
            if (att.correct) mastered += 1;
            else missed += 1;
          }
        }
      }
      const pct = qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0;
      const acc = attempted > 0 ? Math.round((mastered / attempted) * 100) : null;
      return { mod, total: qs.length, attempted, mastered, missed, pct, acc };
    });
  }, [hydrated, progress.attempts]);

  const activeModule = MODULE_BY_SLUG[selectedModuleSlug] ?? MODULES[0];
  const activeModuleQuestions = useMemo(
    () =>
      getQuestionsByModule(activeModule.slug).sort(
        (a, b) => b.year - a.year || a.questionNumber - b.questionNumber
      ),
    [activeModule.slug]
  );

  const activeModuleUnmastered = useMemo(() => {
    if (!hydrated) return activeModuleQuestions;
    return activeModuleQuestions.filter((q) => !progress.attempts[q.id]?.correct);
  }, [activeModuleQuestions, hydrated, progress.attempts]);

  const filteredTopicQuestions = useMemo(() => {
    return activeModuleQuestions.filter((q) => {
      if (topicYearFilter !== 'all' && String(q.year) !== topicYearFilter) return false;
      const att = hydrated ? progress.attempts[q.id] : undefined;
      if (topicStatus === 'unanswered' && att) return false;
      if (topicStatus === 'missed' && !(att && !att.correct) && !progress.bookmarks[q.id])
        return false;
      if (topicStatus === 'mastered' && !(att && att.correct)) return false;
      if (topicStatus === 'recurring' && !(q.alsoAppearedIn && q.alsoAppearedIn.length > 0))
        return false;
      return true;
    });
  }, [activeModuleQuestions, topicYearFilter, topicStatus, hydrated, progress.attempts, progress.bookmarks]);

  const groupedByLo = useMemo(() => {
    const groups = activeModule.learningOutcomes.map((lo) => ({
      lo,
      questions: filteredTopicQuestions.filter((q) => q.loId === lo.id),
    }));
    const mappedLoIds = new Set(activeModule.learningOutcomes.map((l) => l.id));
    const extras = filteredTopicQuestions.filter((q) => !mappedLoIds.has(q.loId));
    return { groups, extras };
  }, [activeModule, filteredTopicQuestions]);

  // Overall 350-Q progress
  const totalMastered = useMemo(() => {
    if (!hydrated) return 0;
    return ALL_QUESTIONS.filter((q) => progress.attempts[q.id]?.correct).length;
  }, [hydrated, progress.attempts]);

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
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbf0e1] text-[#b85828] text-xs font-bold uppercase tracking-wider">
              <ClipboardCheck className="w-3.5 h-3.5" />
              Complete 7-Year Bank · {ALL_QUESTIONS.length} / 350 HKU MCQs (2019–2025)
            </span>
            {hydrated ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {totalMastered} / {ALL_QUESTIONS.length} Mastered
              </span>
            ) : null}
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
            Past Papers By Topic &amp; 7-Year Exam Simulator
          </h1>
          <p className="text-sm text-[#50686d] max-w-2xl leading-relaxed">
            Every single MCQ from all 7 HKU BIOC1600 Final Exams (50/50 per year, 2019–2025). Drill an entire module in one focused marathon grouped by Learning Objective, flip on Study Mode to read all worked solutions straight through, or sit any full 90-minute paper.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setExamActive(false);
              setActiveTab('topics');
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === 'topics'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>By Topic (10 Modules)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('simulator')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === 'simulator'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>7-Year Timed Exams</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setExamActive(false);
              setActiveTab('bank');
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
              activeTab === 'bank'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>
              Browse All {ALL_QUESTIONS.length}{' '}
              {hydrated && reviewQueueIds.length > 0 ? `(${reviewQueueIds.length} Review)` : ''}
            </span>
          </button>
        </div>
      </div>

      {/* ===== TAB 1: BY TOPIC / MODULE MARATHON HUB ===== */}
      {activeTab === 'topics' ? (
        <div className="space-y-6">
          {/* 10-Module Topic Mastery Grid */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-xl font-semibold text-[#16333a]">
                Pick a Module to Tackle Every Past-Paper MCQ in One Go
              </h2>
              <span className="text-xs text-[#50686d]">
                Click any module below to load all of its 2019–2025 questions
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {moduleStats.map(({ mod, total, mastered, missed, pct }) => {
                const isSelected = mod.slug === activeModule.slug;
                const trackColor = TRACK_META[mod.track].accentHex;
                return (
                  <button
                    key={mod.slug}
                    type="button"
                    onClick={() => {
                      setSelectedModuleSlug(mod.slug);
                      setTopicStatus('all');
                      setTopicYearFilter('all');
                    }}
                    className={`text-left rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#16333a] text-white border-[#16333a] shadow-sm ring-2 ring-[#126d5f]/40'
                        : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]/70 hover:bg-[#faf7f0]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-code text-[11px] font-bold px-2 py-0.5 rounded-md text-white"
                          style={{ backgroundColor: trackColor }}
                        >
                          M{mod.number}
                        </span>
                        <span
                          className={`font-code text-xs font-bold ${
                            isSelected ? 'text-[#9ee0d1]' : 'text-[#126d5f]'
                          }`}
                        >
                          {total} Qs
                        </span>
                      </div>
                      <div className="font-editorial text-base font-semibold leading-snug">
                        {mod.shortTitle}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className={isSelected ? 'text-[#c9d7da]' : 'text-[#50686d]'}>
                          {mastered}/{total} mastered
                        </span>
                        {missed > 0 ? (
                          <span
                            className={`font-bold px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-[#b85828] text-white'
                                : 'bg-[#fbe9e4] text-[#b85828]'
                            }`}
                          >
                            {missed} missed
                          </span>
                        ) : (
                          <span className={isSelected ? 'text-[#9ee0d1] font-code' : 'text-[#50686d] font-code'}>
                            {pct}%
                          </span>
                        )}
                      </div>
                      <div
                        className={`h-1.5 rounded-full overflow-hidden ${
                          isSelected ? 'bg-white/20' : 'bg-[#ebe4d6]'
                        }`}
                      >
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isSelected ? '#7be3cf' : '#126d5f',
                          }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Topic Workspace Banner + Controls */}
          <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-[#efeadd]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-code text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
                    style={{ backgroundColor: TRACK_META[activeModule.track].accentHex }}
                  >
                    Module {activeModule.number}
                  </span>
                  <span className="text-xs font-semibold text-[#50686d]">
                    {activeModule.lecturer} · {activeModule.learningOutcomes.length} Learning Outcomes ·{' '}
                    {activeModuleQuestions.length} Total Past-Paper MCQs (2019–2025)
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a]">
                  {activeModule.title}
                </h2>
                <Link
                  href={`/module/${activeModule.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#126d5f] hover:underline"
                >
                  <span>Need a quick refresher? Open M{activeModule.number} Notes &amp; Visualizers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    launchCustomSession(
                      activeModuleQuestions,
                      `M${activeModule.number} Full Topic Marathon (${activeModuleQuestions.length} MCQs)`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Focus Drill All ({activeModuleQuestions.length})</span>
                </button>
                {activeModuleUnmastered.length > 0 &&
                activeModuleUnmastered.length < activeModuleQuestions.length ? (
                  <button
                    type="button"
                    onClick={() =>
                      launchCustomSession(
                        activeModuleUnmastered,
                        `M${activeModule.number} Unmastered Rescue (${activeModuleUnmastered.length} MCQs)`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#b85828] hover:bg-[#9c4920] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Target className="w-4 h-4" />
                    <span>Drill Remaining ({activeModuleUnmastered.length})</span>
                  </button>
                ) : null}
              </div>
            </div>

            {/* Filter & Mode Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Status pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: `All (${activeModuleQuestions.length})` },
                    { id: 'unanswered', label: 'Unanswered' },
                    { id: 'missed', label: 'Missed / Saved' },
                    { id: 'mastered', label: 'Mastered' },
                    { id: 'recurring', label: 'Recurring Favorites' },
                  ] as { id: StatusFilter; label: string }[]
                ).map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setTopicStatus(pill.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      topicStatus === pill.id
                        ? 'bg-[#126d5f] text-white border-[#126d5f]'
                        : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Layout + Year + Study Mode toggles */}
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={topicYearFilter}
                  onChange={(e) => setTopicYearFilter(e.target.value)}
                  className="h-9 px-3 rounded-lg bg-[#faf7f0] border border-[#dcd5c5] text-xs font-semibold text-[#16333a]"
                >
                  <option value="all">All 7 Years (2019–2025)</option>
                  {ALL_YEARS.map((y) => (
                    <option key={y} value={String(y)}>
                      {y} Only
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setTopicGroupByLo((v) => !v)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                    topicGroupByLo
                      ? 'bg-[#ecf4f0] text-[#126d5f] border-[#126d5f]/50'
                      : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  {topicGroupByLo ? <ListTree className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
                  <span>{topicGroupByLo ? 'Grouped by LO' : 'Flat 2025→2019'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-bold border transition-colors ${
                    studyMode
                      ? 'bg-[#2d5986] text-white border-[#2d5986]'
                      : 'bg-[#faf7f0] text-[#2d5986] border-[#b6cbe0] hover:bg-[#eaf0f7]'
                  }`}
                >
                  {studyMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{studyMode ? 'Study Mode ON (Solutions Shown)' : 'Study Mode (Reveal All)'}</span>
                </button>
              </div>
            </div>

            {studyMode ? (
              <div className="rounded-xl bg-[#eaf0f7]/80 border border-[#b6cbe0] px-4 py-2.5 text-xs text-[#16333a] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2d5986] shrink-0" />
                <span>
                  <strong>Study Mode active:</strong> Every verified answer, step-by-step calculation, and distractor trap is expanded below so you can read straight through this module without clicking. Toggle off anytime to test yourself interactively.
                </span>
              </div>
            ) : null}
          </div>

          {/* Question Feed (Grouped by LO OR Flat Chronological) */}
          {filteredTopicQuestions.length === 0 ? (
            <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-10 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-[#50686d] mx-auto" />
              <div className="font-editorial text-xl font-semibold text-[#16333a]">
                No questions match this filter inside M{activeModule.number}
              </div>
              <button
                type="button"
                onClick={() => {
                  setTopicStatus('all');
                  setTopicYearFilter('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#16333a] text-white text-xs font-semibold"
              >
                Show All {activeModuleQuestions.length} Questions in M{activeModule.number}
              </button>
            </div>
          ) : topicGroupByLo ? (
            <div className="space-y-6">
              {groupedByLo.groups.map(({ lo, questions }) => {
                if (questions.length === 0) return null;
                const loMastered = hydrated
                  ? questions.filter((q) => progress.attempts[q.id]?.correct).length
                  : 0;
                return (
                  <section key={lo.id} className="space-y-3">
                    <div className="rounded-2xl bg-[#faf7f0] border border-[#dcd5c5] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-code text-xs font-bold px-2.5 py-0.5 rounded-md text-white"
                            style={{ backgroundColor: TRACK_META[activeModule.track].accentHex }}
                          >
                            {lo.code}
                          </span>
                          <span className="text-xs font-semibold text-[#50686d]">
                            {questions.length} Past-Paper MCQ{questions.length > 1 ? 's' : ''}
                          </span>
                          {hydrated ? (
                            <span className="font-code text-xs font-bold text-[#126d5f]">
                              · {loMastered}/{questions.length} mastered
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-editorial text-lg font-semibold text-[#16333a]">
                          {lo.officialText}
                        </h3>
                      </div>
                      <Link
                        href={`/module/${activeModule.slug}#${lo.id}`}
                        className="shrink-0 text-xs font-bold text-[#126d5f] hover:underline"
                      >
                        Study {lo.code} Notes →
                      </Link>
                    </div>

                    <div className="space-y-3.5 pl-0 sm:pl-2">
                      {questions.map((q) => (
                        <QuestionCard key={q.id} question={q} forceReveal={studyMode} />
                      ))}
                    </div>
                  </section>
                );
              })}

              {groupedByLo.extras.length > 0 ? (
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#faf7f0] border border-[#dcd5c5] px-4 py-2.5 text-xs font-bold text-[#50686d]">
                    Additional Module Questions
                  </div>
                  {groupedByLo.extras.map((q) => (
                    <QuestionCard key={q.id} question={q} forceReveal={studyMode} />
                  ))}
                </section>
              ) : null}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTopicQuestions.map((q) => (
                <QuestionCard key={q.id} question={q} forceReveal={studyMode} />
              ))}
            </div>
          )}
        </div>
      ) : activeTab === 'simulator' ? (
        /* ===== TAB 2: 7-YEAR TIMED EXAM SIMULATOR & FOCUS DRILL RUNNER ===== */
        !examActive ? (
          <div className="space-y-6">
            {/* Smart Adaptive Mocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#126d5f]/60 transition-colors">
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white bg-[#b85828]">
                    Randomized Mock · 50 MCQs · 90 Min
                  </span>
                  <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
                    Balanced 10-Module Exam Blueprint Mock
                  </h2>
                  <p className="text-sm text-[#50686d] leading-relaxed">
                    Fresh 50-MCQ exam sampled proportionally across Prof. Tanner, Prof. Ling, Dr. Yuen, and Labs 1 &amp; 3 from the entire 350-question 2019–2025 bank.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startBlueprintExam}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Start Fresh 50-MCQ Blueprint Mock</span>
                </button>
              </div>

              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#126d5f]/60 transition-colors">
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white bg-[#4a6b39]">
                    {hydrated && reviewQueueIds.length > 0
                      ? `${reviewQueueIds.length} Queued Questions`
                      : 'Adaptive Spaced Rescue'}
                  </span>
                  <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
                    Weak-Spot &amp; Bookmarked Rescue Drill
                  </h2>
                  <p className="text-sm text-[#50686d] leading-relaxed">
                    {hydrated && reviewQueueIds.length > 0
                      ? `Targets the exact ${weakQuestionIds.length} missed & bookmarked questions sitting in your Review Queue so you eliminate mistakes before exam day!`
                      : 'As you miss or bookmark questions anywhere on the site, they appear here for targeted mastery testing (launches a 20-Q starter mix right now).'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={startWeakRescue}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Start Rescue Session</span>
                </button>
              </div>
            </div>

            {/* All 7 Complete 50-MCQ Papers (2025 → 2019) */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
                  All 7 Complete HKU Final Papers (50 MCQs · 90 Minutes Each)
                </h2>
                <span className="font-code text-xs font-bold text-[#126d5f]">350 / 350 Verified</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ALL_YEARS.map((year) => {
                  const paper = PAPERS_BY_YEAR[year];
                  const meta = YEAR_META[year];
                  const doneCount = hydrated
                    ? paper.filter((q) => progress.attempts[q.id]?.correct).length
                    : 0;
                  return (
                    <div
                      key={year}
                      className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#126d5f]/60 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: meta.accent }}
                          >
                            {year} · Full {paper.length} MCQs · 90 Min
                          </span>
                          {hydrated && doneCount > 0 ? (
                            <span className="font-code text-xs font-bold text-[#126d5f]">
                              {doneCount}/50
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-[#16333a]">
                          HKU BIOC1600 {year} Final Exam
                        </h3>
                        <p className="text-xs text-[#50686d] leading-relaxed">{meta.highlight}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => startYearExam(year)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
                      >
                        <Play className="w-4 h-4" />
                        <span>Sit {year} Full Paper</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {hydrated && progress.examRuns.length > 0 ? (
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-3">
                <h3 className="font-editorial text-xl font-semibold text-[#16333a]">
                  Recent Simulated Exam History
                </h3>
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
                          <span className="font-code text-xs text-[#50686d]">
                            {formatTime(run.elapsedSeconds)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : !examSubmitted && currentQ ? (
          /* ACTIVE TIMED EXAM / TOPIC DRILL INTERFACE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#efeadd]">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">
                      {examLabel}
                    </div>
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
                        secondsLeft < 600
                          ? 'bg-[#fbe9e4] text-[#b85828]'
                          : 'bg-[#ecf4f0] text-[#126d5f]'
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
                            isPicked
                              ? 'bg-[#126d5f] text-white'
                              : 'bg-white border border-[#dcd5c5] text-[#16333a]'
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
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                      }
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
                      Finish &amp; Grade Session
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
                <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-[380px] overflow-y-auto pr-0.5">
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
                  <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                    Exam Diagnostic Report
                  </div>
                  <h2 className="font-editorial text-3xl font-semibold text-[#16333a] mt-1">
                    {examLabel}
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-code text-3xl font-bold text-[#126d5f]">
                      {examQuestions.filter((q) => answers[q.id] === q.correctLabel).length} /{' '}
                      {examQuestions.length}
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
                    <span>New Session</span>
                  </button>
                </div>
              </div>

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
                          <div className="text-[11px] text-[#50686d] mt-0.5">
                            Click to review notes &amp; visualizer →
                          </div>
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
                        Your pick:{' '}
                        <span className={ok ? 'text-[#126d5f]' : 'text-[#b85828]'}>
                          {picked || 'Blank'}
                        </span>{' '}
                        · Answer: <span className="text-[#126d5f]">{q.correctLabel}</span>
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
        /* ===== TAB 3: BROWSE ALL 350 QUESTIONS ===== */
        <div className="space-y-5">
          <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-4 flex items-center gap-2 px-3.5 h-10 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] focus-within:ring-2 focus-within:ring-[#126d5f]">
                <Search className="w-4 h-4 text-[#50686d] shrink-0" />
                <input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search PDH, fructose, ELISA, pI, cocaine..."
                  className="w-full bg-transparent text-sm text-[#16333a] focus:outline-none"
                />
              </div>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="md:col-span-3 h-10 px-3 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] text-sm font-medium text-[#16333a]"
              >
                <option value="all">All 7 Years (350 Qs)</option>
                {ALL_YEARS.map((y) => (
                  <option key={y} value={String(y)}>
                    {y} (All 50 Qs)
                  </option>
                ))}
              </select>
              <select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value)}
                className="md:col-span-3 h-10 px-3 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] text-sm font-medium text-[#16333a]"
              >
                <option value="all">All 10 Modules</option>
                {MODULES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    M{m.number} · {m.shortTitle} ({getQuestionsByModule(m.slug).length})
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
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#50686d]">
              <span>
                Showing <strong className="text-[#16333a]">{filteredBank.length}</strong> of{' '}
                {ALL_QUESTIONS.length} verified HKU past-paper questions
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStudyMode((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                    studyMode
                      ? 'bg-[#2d5986] text-white border-[#2d5986]'
                      : 'bg-[#faf7f0] text-[#2d5986] border-[#b6cbe0]'
                  }`}
                >
                  {studyMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{studyMode ? 'Study Mode ON' : 'Study Mode (Reveal All)'}</span>
                </button>
                <span className="inline-flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#b85828]" />
                  Model solutions are independently verified for learning (not an official HKU key).
                </span>
              </div>
            </div>
          </div>

          {filteredBank.length === 0 ? (
            <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-10 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-[#50686d] mx-auto" />
              <div className="font-editorial text-xl font-semibold text-[#16333a]">
                {onlyReview
                  ? 'Your Review Queue is empty — great job!'
                  : 'No questions matched your filter'}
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
                <QuestionCard key={q.id} question={q} forceReveal={studyMode} />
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
        <div className="max-w-[1220px] mx-auto px-4 py-12 text-center text-sm text-[#50686d]">
          Loading All 350 Past Papers &amp; By-Topic Hub...
        </div>
      }
    >
      <ExamHubInner />
    </Suspense>
  );
}
