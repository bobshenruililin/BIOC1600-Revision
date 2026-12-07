'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Flame,
  GraduationCap,
  Layers,
  Lightbulb,
  MessageCircleHeart,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  FLASHCARD_DECKS,
  type FlashcardDeckId,
  type FlashcardItem,
  type FlashcardStyle,
} from '@/data/flashcards';
import {
  useFlashcards,
  previewRatingLabel,
  type ReviewRating,
} from '@/hooks/useFlashcards';
import { RichGlossaryText } from '@/components/RichGlossaryText';

type StudyMode = 'srs' | 'interleaved' | 'weak' | 'browse';

const DECK_MAP = Object.fromEntries(FLASHCARD_DECKS.map((d) => [d.id, d])) as Record<
  FlashcardDeckId,
  (typeof FLASHCARD_DECKS)[number]
>;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function FlashcardsPage() {
  const {
    allCards,
    reviews,
    hydrated,
    stats,
    rateCard,
    addCustomCard,
    deleteCustomCard,
    resetAllReviews,
  } = useFlashcards();

  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeckId | 'all'>('all');
  const [studyMode, setStudyMode] = useState<StudyMode>('srs');
  const [queueIds, setQueueIds] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionAgainCount, setSessionAgainCount] = useState(0);
  const [showScience, setShowScience] = useState(false);
  const [showCreator, setShowCreator] = useState(false);
  const [browseQuery, setBrowseQuery] = useState('');

  // Custom card form state
  const [cDeck, setCDeck] = useState<FlashcardDeckId>('metabolism');
  const [cStyle, setCStyle] = useState<FlashcardStyle>('Exam Trap');
  const [cFront, setCFront] = useState('');
  const [cAnswer, setCAnswer] = useState('');
  const [cTrick, setCTrick] = useState('');
  const [cPlain, setCPlain] = useState('');
  const [cTag, setCTag] = useState('');

  const cardById = useMemo(
    () => Object.fromEntries(allCards.map((c) => [c.id, c])) as Record<string, FlashcardItem>,
    [allCards]
  );

  const buildQueue = useCallback(
    (deck: FlashcardDeckId | 'all', mode: StudyMode, nowTs: number) => {
      const pool = deck === 'all' ? allCards : allCards.filter((c) => c.deckId === deck);
      if (mode === 'browse') return pool.map((c) => c.id);

      if (mode === 'weak') {
        const weak = pool.filter((c) => {
          const r = reviews[c.id];
          return r && (r.lastRating === 'again' || r.lastRating === 'hard' || r.lapses > 0);
        });
        return shuffleArray(weak).map((c) => c.id);
      }

      if (mode === 'interleaved') {
        return shuffleArray(pool).map((c) => c.id);
      }

      // Smart SRS Queue: 1. Due reviews (most overdue first), 2. New cards (interleaved gently)
      const due: FlashcardItem[] = [];
      const fresh: FlashcardItem[] = [];
      for (const c of pool) {
        const r = reviews[c.id];
        if (!r) fresh.push(c);
        else if (r.dueAt <= nowTs) due.push(c);
      }
      due.sort((a, b) => (reviews[a.id]?.dueAt ?? 0) - (reviews[b.id]?.dueAt ?? 0));
      return [...due.map((c) => c.id), ...fresh.map((c) => c.id)];
    },
    [allCards, reviews]
  );

  // Initialize queue cleanly once hydrated or when mode/deck switches
  useEffect(() => {
    if (!hydrated) return;
    setQueueIds(buildQueue(selectedDeck, studyMode, Date.now()));
    setFlipped(false);
    setShowHint(false);
    // Intentionally rebuild only when deck/mode/hydration changes, not after every single rating
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, selectedDeck, studyMode]);

  const currentCard = queueIds.length > 0 ? cardById[queueIds[0]] : undefined;
  const currentReview = currentCard ? reviews[currentCard.id] : undefined;
  const currentDeckMeta = currentCard ? DECK_MAP[currentCard.deckId] : undefined;

  const handleRate = useCallback(
    (rating: ReviewRating) => {
      if (!currentCard) return;
      rateCard(currentCard.id, rating);
      setSessionReviewed((n) => n + 1);
      if (rating === 'again') setSessionAgainCount((n) => n + 1);

      setQueueIds((prev) => {
        const [, ...rest] = prev;
        if (rating === 'again') {
          // Re-insert 2–3 cards later inside the active session for immediate reinforcement!
          const insertAt = Math.min(2, rest.length);
          const next = [...rest];
          next.splice(insertAt, 0, currentCard.id);
          return next;
        }
        return rest;
      });
      setFlipped(false);
      setShowHint(false);
    },
    [currentCard, rateCard]
  );

  // Keyboard shortcuts: Space to flip, 1/2/3/4 to rate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (studyMode === 'browse' || showCreator) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        else if (e.key === '2') handleRate('hard');
        else if (e.key === '3') handleRate('good');
        else if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studyMode, showCreator, currentCard, flipped, handleRate]);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cFront.trim() || !cAnswer.trim()) return;
    const created = addCustomCard({
      deckId: cDeck,
      style: cStyle,
      front: cFront,
      answer: cAnswer,
      memoryTrick: cTrick,
      plainEnglish: cPlain,
      pastPaper: cTag,
    });
    // Put newly created card right at the front of the queue so you can test it immediately!
    setQueueIds((prev) => [created.id, ...prev]);
    setFlipped(false);
    setShowHint(false);
    setCFront('');
    setCAnswer('');
    setCTrick('');
    setCPlain('');
    setCTag('');
    setShowCreator(false);
  };

  const browseCards = useMemo(() => {
    const pool = selectedDeck === 'all' ? allCards : allCards.filter((c) => c.deckId === selectedDeck);
    const q = browseQuery.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter(
      (c) =>
        c.front.toLowerCase().includes(q) ||
        c.answer.toLowerCase().includes(q) ||
        c.memoryTrick.toLowerCase().includes(q) ||
        (c.pastPaper?.toLowerCase().includes(q) ?? false)
    );
  }, [allCards, selectedDeck, browseQuery]);

  const restartCramAll = () => {
    const pool = selectedDeck === 'all' ? allCards : allCards.filter((c) => c.deckId === selectedDeck);
    setQueueIds(shuffleArray(pool).map((c) => c.id));
    setFlipped(false);
    setShowHint(false);
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* HERO + STATS */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbf0e1] text-[#b85828] border border-[#e6c7a1] text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              SM-2 Spaced Repetition · {stats.total} Atomic Cards
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a] leading-[1.15]">
              Memory-Based Flashcards: Active Recall + Spaced Repetition Built for BIOC1600 MCQs.
            </h1>
            <p className="text-sm text-[#50686d] leading-relaxed">
              Every card tests <strong className="text-[#16333a]">one atomic past-paper fact or trap</strong>,
              pairs the answer with a <strong className="text-[#16333a]">sticky mnemonic</strong> and{' '}
              <strong className="text-[#16333a]">plain-English explanation</strong>, and automatically reschedules
              missed cards right before you forget them.
            </p>
          </div>

          {/* 4 Live SRS Counters */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#b85828]">Due Now</div>
              <div className="font-code text-2xl font-bold text-[#16333a] mt-0.5">
                {hydrated ? stats.dueCount : '—'}
              </div>
              <div className="text-[11px] text-[#50686d]">Ready for review</div>
            </div>
            <div className="rounded-xl bg-[#eaf0f7] border border-[#c7d8ea] p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#2d5986]">New Cards</div>
              <div className="font-code text-2xl font-bold text-[#16333a] mt-0.5">
                {hydrated ? stats.newCount : stats.total}
              </div>
              <div className="text-[11px] text-[#50686d]">Unseen atomic facts</div>
            </div>
            <div className="rounded-xl bg-[#ecf4f0] border border-[#b8d8cc] p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">Mastered (≥3d)</div>
              <div className="font-code text-2xl font-bold text-[#126d5f] mt-0.5">
                {hydrated ? stats.masteredCount : 0}
                <span className="text-xs text-[#50686d] font-normal"> / {stats.total}</span>
              </div>
              <div className="text-[11px] text-[#50686d]">Long-term memory</div>
            </div>
            <div className="rounded-xl bg-[#faf7f0] border border-[#dcd5c5] p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#50686d] flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#b85828]" /> Today
              </div>
              <div className="font-code text-2xl font-bold text-[#16333a] mt-0.5">
                {hydrated ? stats.reviewedToday : 0}
              </div>
              <div className="text-[11px] text-[#50686d]">Cards rated today</div>
            </div>
          </div>
        </div>

        {/* Collapsible Cognitive Science & How-To Strip */}
        <div className="border-t border-[#efeadd] pt-3">
          <button
            type="button"
            onClick={() => setShowScience((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-bold text-[#126d5f] hover:text-[#16333a] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              Why Flashcards Are Proven to Work &amp; How These 85 Cards Are Engineered for HKU BIOC1600
            </span>
            {showScience ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showScience ? (
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#16333a] leading-relaxed">
              <div className="rounded-xl bg-[#ecf4f0] border border-[#b8d8cc] p-3.5 space-y-1">
                <div className="font-bold text-[#126d5f]">1. The Testing Effect (Active Recall)</div>
                <p className="text-[#50686d]">
                  Dunlosky et al.’s landmark review rated <strong>practice testing</strong> and{' '}
                  <strong>spaced practice</strong> as the only two &ldquo;High Utility&rdquo; study methods. Trying to
                  retrieve an answer—even if you struggle—strengthens neural recall far more than re-reading notes.
                </p>
              </div>
              <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-3.5 space-y-1">
                <div className="font-bold text-[#b85828]">2. Spaced Repetition (SM-2)</div>
                <p className="text-[#50686d]">
                  Rating <strong>Again</strong> bounces a card back within 2–3 cards right now;{' '}
                  <strong>Good / Easy</strong> stretches intervals to 1 → 3 → 7+ days, hitting your memory right before
                  the Ebbinghaus forgetting curve drops.
                </p>
              </div>
              <div className="rounded-xl bg-[#eaf0f7] border border-[#c7d8ea] p-3.5 space-y-1">
                <div className="font-bold text-[#2d5986]">3. Atomic &amp; Trap-Paired Design</div>
                <p className="text-[#50686d]">
                  Each card isolates <strong>one</strong> exam decision—especially lookalike MCQ traps
                  (<em>Arachidonic vs. Arachidic</em>, <em>α-helix n−4 vs. 3₁₀ n−3</em>, <em>PDH-P OFF</em>). Switch to{' '}
                  <strong>Interleaved Mix</strong> to practice discriminating topics just like exam day!
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* MODE + DECK FILTER CONTROLS */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'srs' as const, label: 'Smart SRS Queue', icon: Brain },
              { id: 'interleaved' as const, label: 'Interleaved Mix (Exam Sim)', icon: Shuffle },
              { id: 'weak' as const, label: `Weak & Missed (${hydrated ? stats.weakCount : 0})`, icon: AlertTriangle },
              { id: 'browse' as const, label: `Browse All (${stats.total})`, icon: Search },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setStudyMode(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  studyMode === id
                    ? 'bg-[#16333a] text-white border-[#16333a]'
                    : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCreator((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#126d5f] hover:bg-[#0e574c] text-white transition-colors cursor-pointer"
            >
              {showCreator ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showCreator ? 'Close Creator' : 'Add My Own Card'}</span>
            </button>
            <Link
              href="/memory"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#faf7f0] hover:bg-[#ecf4f0] text-[#16333a] border border-[#dcd5c5] transition-colors"
            >
              <span>Memory Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 7 Deck Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#efeadd]">
          <button
            type="button"
            onClick={() => setSelectedDeck('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
              selectedDeck === 'all'
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#faf7f0]'
            }`}
          >
            All 7 Decks ({allCards.length})
          </button>
          {FLASHCARD_DECKS.map((d) => {
            const count = allCards.filter((c) => c.deckId === d.id).length;
            const active = selectedDeck === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDeck(d.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  active ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#faf7f0]'
                }`}
                style={active ? { backgroundColor: d.accentHex, borderColor: d.accentHex } : undefined}
              >
                {d.shortTitle} <span className="font-code opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* INLINE CUSTOM CARD CREATOR */}
      {showCreator ? (
        <form
          onSubmit={handleCreateCustom}
          className="bg-[#fffefa] border-2 border-[#126d5f] rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-semibold text-[#16333a]">
              Create a Personal BIOC1600 Flashcard
            </h2>
            <span className="text-xs text-[#50686d]">Saved locally · joins SM-2 scheduler immediately!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-bold text-[#16333a]">Deck</span>
              <select
                value={cDeck}
                onChange={(e) => setCDeck(e.target.value as FlashcardDeckId)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              >
                {FLASHCARD_DECKS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-bold text-[#16333a]">Card Type</span>
              <select
                value={cStyle}
                onChange={(e) => setCStyle(e.target.value as FlashcardStyle)}
                className="w-full h-9 px-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              >
                {(['Exam Trap', 'Exact Specific', 'Contrast', 'Process Order', 'Rapid Math', 'Scenario'] as const).map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-bold text-[#16333a]">Source / Past Paper Tag (Optional)</span>
              <input
                type="text"
                value={cTag}
                onChange={(e) => setCTag(e.target.value)}
                placeholder="e.g. Missed on 2025 Mock Q19"
                className="w-full h-9 px-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-bold text-[#16333a]">Front (1 Sharp Question) *</span>
              <textarea
                required
                rows={2}
                value={cFront}
                onChange={(e) => setCFront(e.target.value)}
                placeholder="Keep it atomic — one crisp fact or contrast!"
                className="w-full p-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-[#16333a]">Back (Direct Exam Answer) *</span>
              <textarea
                required
                rows={2}
                value={cAnswer}
                onChange={(e) => setCAnswer(e.target.value)}
                placeholder="Short, exact answer you want to recall cold."
                className="w-full p-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-[#b85828]">Memory Trick / Mnemonic (Optional)</span>
              <input
                type="text"
                value={cTrick}
                onChange={(e) => setCTrick(e.target.value)}
                placeholder="Your rhyme, acronym, or visual hook"
                className="w-full h-9 px-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-[#126d5f]">Plain-English Intuition (Optional)</span>
              <input
                type="text"
                value={cPlain}
                onChange={(e) => setCPlain(e.target.value)}
                placeholder="Explain WHY this works in 1 human sentence"
                className="w-full h-9 px-2.5 rounded-lg border border-[#dcd5c5] bg-white text-[#16333a]"
              />
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreator(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#dcd5c5] text-[#50686d] hover:bg-[#faf7f0] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#126d5f] hover:bg-[#0e574c] text-white cursor-pointer"
            >
              Save &amp; Study Card Now
            </button>
          </div>
        </form>
      ) : null}

      {/* MAIN STAGE: BROWSE MODE vs. ACTIVE FLASHCARD DECK */}
      {studyMode === 'browse' ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-4">
            <div className="flex items-center gap-2 flex-1 min-w-[220px] bg-[#faf7f0] border border-[#dcd5c5] rounded-xl px-3 h-10">
              <Search className="w-4 h-4 text-[#50686d] shrink-0" />
              <input
                type="text"
                value={browseQuery}
                onChange={(e) => setBrowseQuery(e.target.value)}
                placeholder="Search across all 85+ cards (e.g. PDH, Z-DNA, ELISA, Trehalose, pKa)..."
                className="w-full bg-transparent text-sm text-[#16333a] outline-none"
              />
            </div>
            <div className="flex items-center gap-3 text-xs text-[#50686d]">
              <span>Showing <strong className="text-[#16333a]">{browseCards.length}</strong> cards</span>
              {hydrated && Object.keys(reviews).length > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all flashcard SM-2 review schedules? (Your custom cards will stay.)')) {
                      resetAllReviews();
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#e4b6a7] text-[#9b3a24] hover:bg-[#fbe9e4] font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset SRS History
                </button>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {browseCards.map((c) => {
              const dk = DECK_MAP[c.deckId];
              const rev = reviews[c.id];
              return (
                <article key={c.id} className="rounded-2xl bg-[#fffefa] border border-[#dcd5c5] p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded-full border"
                          style={{ backgroundColor: dk.softBg, color: dk.accentHex, borderColor: dk.borderHex }}
                        >
                          {dk.shortTitle}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#faf7f0] border border-[#dcd5c5] text-[#50686d]">
                          {c.style}
                        </span>
                        {c.pastPaper ? <span className="font-code text-[#50686d]">{c.pastPaper}</span> : null}
                      </div>
                      {c.isCustom ? (
                        <button
                          type="button"
                          onClick={() => deleteCustomCard(c.id)}
                          title="Delete custom card"
                          className="text-[#9b3a24] hover:bg-[#fbe9e4] p-1 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      ) : rev ? (
                        <span className="font-code text-[#126d5f]">
                          {rev.intervalDays >= 1 ? `Next: ${Math.round(rev.intervalDays)}d` : 'Learning'}
                        </span>
                      ) : (
                        <span className="font-code text-[#2d5986]">New</span>
                      )}
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#16333a] leading-snug">{c.front}</h3>
                    <div className="rounded-xl bg-[#faf7f0] border border-[#efeadd] px-3.5 py-2.5 text-sm text-[#16333a] whitespace-pre-line font-medium">
                      {c.answer}
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs pt-1">
                    <div className="text-[#b85828]">
                      <strong>Trick:</strong> <RichGlossaryText text={c.memoryTrick} />
                    </div>
                    <div className="text-[#50686d]">
                      <strong className="text-[#126d5f]">Plain English:</strong> <RichGlossaryText text={c.plainEnglish} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : currentCard && currentDeckMeta ? (
        /* ACTIVE FLASHCARD FLIP STAGE */
        <section className="space-y-4">
          {/* Session Progress Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#50686d] px-1">
            <div className="flex items-center gap-2">
              <span className="font-code font-bold text-[#16333a]">
                {queueIds.length} left in queue
              </span>
              <span>·</span>
              <span>
                Session reviewed: <strong className="text-[#126d5f]">{sessionReviewed}</strong>
              </span>
              {sessionAgainCount > 0 ? (
                <>
                  <span>·</span>
                  <span className="text-[#b85828] font-semibold">
                    {sessionAgainCount} re-queued for instant reinforcement
                  </span>
                </>
              ) : null}
            </div>
            <div className="hidden sm:flex items-center gap-2 font-code text-[11px]">
              <span className="px-1.5 py-0.5 rounded bg-white border border-[#dcd5c5]">Space</span> Flip
              <span className="px-1.5 py-0.5 rounded bg-white border border-[#dcd5c5]">1–4</span> Rate
            </div>
          </div>

          {/* The Archival Flashcard */}
          <div className="bg-[#fffefa] border-2 border-[#dcd5c5] rounded-3xl shadow-sm overflow-hidden">
            {/* Card Meta Header */}
            <div className="px-6 py-4 bg-[#faf7f0] border-b border-[#efeadd] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-full font-bold border"
                  style={{
                    backgroundColor: currentDeckMeta.softBg,
                    color: currentDeckMeta.accentHex,
                    borderColor: currentDeckMeta.borderHex,
                  }}
                >
                  {currentDeckMeta.title}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#dcd5c5] font-bold text-[#16333a]">
                  {currentCard.style}
                </span>
                {currentCard.pastPaper ? (
                  <span className="font-code font-semibold text-[#50686d]">
                    {currentCard.pastPaper}
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                {currentReview ? (
                  <span className="font-code text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#dcd5c5] text-[#50686d]">
                    {currentReview.lastRating === 'again'
                      ? 'Re-testing Missed Card'
                      : `Interval: ${currentReview.intervalDays >= 1 ? `${Math.round(currentReview.intervalDays)}d` : '12h'}`}
                  </span>
                ) : (
                  <span className="font-code text-[11px] font-bold px-2 py-0.5 rounded bg-[#eaf0f7] text-[#2d5986]">
                    New Card
                  </span>
                )}
              </div>
            </div>

            {/* FRONT PROMPT */}
            <div className="p-6 sm:p-10 space-y-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#50686d]">
                Question · Pull the answer from memory before flipping
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a] leading-snug">
                {currentCard.front}
              </h2>

              {!flipped ? (
                <div className="pt-3 space-y-4">
                  {currentCard.hint ? (
                    showHint ? (
                      <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] px-4 py-2.5 text-sm text-[#16333a]">
                        <strong className="text-[#b85828]">Hint:</strong> {currentCard.hint}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowHint(true)}
                        className="text-xs font-bold text-[#b85828] hover:underline cursor-pointer"
                      >
                        Need a tiny nudge? Show Hint
                      </button>
                    )
                  ) : null}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setFlipped(true)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-bold transition-colors cursor-pointer shadow-xs"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Show Answer &amp; Memory Trick (Space)</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* BACK REVEALED */
                <div className="pt-4 border-t-2 border-dashed border-[#dcd5c5] space-y-4">
                  {/* Direct Answer */}
                  <div className="rounded-2xl bg-[#16333a] text-[#fffefa] p-5 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9dd8c8]">
                      Exact Exam Answer
                    </div>
                    <div className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line">
                      {currentCard.answer}
                    </div>
                  </div>

                  {/* Memory Trick + Plain English */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b85828]">
                        <Lightbulb className="w-4 h-4 shrink-0" />
                        <span>Memory Trick</span>
                      </div>
                      <div className="text-sm text-[#16333a] leading-relaxed">
                        <RichGlossaryText text={currentCard.memoryTrick} />
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#ecf4f0] border border-[#b8d8cc] p-4 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                        <MessageCircleHeart className="w-4 h-4 shrink-0" />
                        <span>Plain-English Meaning</span>
                      </div>
                      <div className="text-sm text-[#16333a] leading-relaxed">
                        <RichGlossaryText text={currentCard.plainEnglish} />
                      </div>
                    </div>
                  </div>

                  {currentCard.trapWarning ? (
                    <div className="rounded-xl bg-[#fbe9e4] border border-[#e4b6a7] px-4 py-3 flex items-start gap-2 text-sm text-[#16333a]">
                      <AlertTriangle className="w-4 h-4 text-[#9b3a24] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#9b3a24] mr-1">MCQ Distractor Warning:</strong>
                        <RichGlossaryText text={currentCard.trapWarning} />
                      </div>
                    </div>
                  ) : null}

                  {/* SM-2 Rating Row */}
                  <div className="pt-3 space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#50686d]">
                      <span className="font-bold text-[#16333a]">
                        How well did you recall it? (Schedules your next review!)
                      </span>
                      <Link
                        href={`/module/${currentCard.moduleSlug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#126d5f] hover:underline"
                      >
                        <span>Review full LO</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        {
                          rating: 'again' as const,
                          keyNum: '1',
                          label: 'Again',
                          sub: 'Missed · repeat now',
                          cls: 'bg-[#fbe9e4] hover:bg-[#9b3a24] text-[#9b3a24] hover:text-white border-[#e4b6a7]',
                        },
                        {
                          rating: 'hard' as const,
                          keyNum: '2',
                          label: 'Hard',
                          sub: 'Struggled a bit',
                          cls: 'bg-[#fbf0e1] hover:bg-[#b85828] text-[#b85828] hover:text-white border-[#e6c7a1]',
                        },
                        {
                          rating: 'good' as const,
                          keyNum: '3',
                          label: 'Good',
                          sub: 'Recalled cleanly',
                          cls: 'bg-[#ecf4f0] hover:bg-[#126d5f] text-[#126d5f] hover:text-white border-[#b8d8cc]',
                        },
                        {
                          rating: 'easy' as const,
                          keyNum: '4',
                          label: 'Easy',
                          sub: 'Instant reflex!',
                          cls: 'bg-[#eaf0f7] hover:bg-[#2d5986] text-[#2d5986] hover:text-white border-[#c7d8ea]',
                        },
                      ].map((btn) => (
                        <button
                          key={btn.rating}
                          type="button"
                          onClick={() => handleRate(btn.rating)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer group ${btn.cls}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm">
                              {btn.keyNum}. {btn.label}
                            </span>
                            <span className="font-code text-xs font-bold opacity-85">
                              {previewRatingLabel(currentReview, btn.rating)}
                            </span>
                          </div>
                          <div className="text-[11px] opacity-80 mt-0.5">{btn.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* QUEUE EMPTY / SESSION COMPLETE CELEBRATION */
        <section className="bg-[#fffefa] border border-[#b8d8cc] rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#ecf4f0] text-[#126d5f] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a]">
            {studyMode === 'weak'
              ? 'Zero Weak Cards Left in This Deck!'
              : 'All Due Cards Cleared for Now!'}
          </h2>
          <p className="text-sm text-[#50686d] max-w-xl mx-auto leading-relaxed">
            {studyMode === 'weak'
              ? 'You have no missed or lapsed cards here. Try the Interleaved Exam Mix to keep every topic razor-sharp!'
              : 'Your SM-2 schedule has tucked these cards away until right before you’d forget them. Come back tomorrow—or run an Interleaved Cram Round right now!'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={restartCramAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Practice Shuffled Cram Round</span>
            </button>
            <Link
              href="/exam"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#fbf0e1] hover:bg-[#f5e1c6] text-[#b85828] border border-[#e6c7a1] text-sm font-bold transition-colors"
            >
              <span>Test Yourself on 2025 Past Paper</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
