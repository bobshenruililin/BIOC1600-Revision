'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Layers,
  Lightbulb,
  MessageCircleHeart,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  MEMORY_HOTSPOTS,
  MEMORY_CARDS,
  type MemoryHotspotId,
  type MemoryCard,
} from '@/data/memoryVault';
import { MemoryHotspotVisual } from '@/components/MemoryHotspotVisuals';
import { RichGlossaryText } from '@/components/RichGlossaryText';
import { useStudyProgress } from '@/hooks/useStudyProgress';

function MemoryVaultCard({
  card,
  accentHex,
  softBg,
  borderHex,
  quizMode,
  mastered,
  onToggleMastered,
}: {
  card: MemoryCard;
  accentHex: string;
  softBg: string;
  borderHex: string;
  quizMode: boolean;
  mastered: boolean;
  onToggleMastered: () => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const showContent = !quizMode || revealed;

  return (
    <article
      className={`rounded-2xl bg-[#fffefa] border transition-all overflow-hidden ${
        mastered ? 'border-[#126d5f]/60 shadow-xs' : 'border-[#dcd5c5]'
      }`}
    >
      {/* Top Card Header */}
      <div className="p-5 sm:p-6 border-b border-[#efeadd] flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
            <span
              className="px-2.5 py-0.5 rounded-full border"
              style={{ backgroundColor: softBg, color: accentHex, borderColor: borderHex }}
            >
              {card.loCode}
            </span>
            <span className="font-code text-[#50686d]">
              Past Papers: {card.pastPaperProof}
            </span>
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#16333a] leading-snug">
            {card.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMastered}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
              mastered
                ? 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
            }`}
          >
            {mastered ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5 text-[#50686d]" />}
            <span>{mastered ? 'Locked In ✓' : 'Mark Mastered'}</span>
          </button>
          <Link
            href={`/module/${card.moduleSlug}`}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#faf7f0] hover:bg-[#ecf4f0] text-[#16333a] border border-[#dcd5c5] transition-colors"
          >
            <span>Open Module</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Active-Recall Prompt Bar (Always visible in Quiz Mode!) */}
      {quizMode ? (
        <div className="px-5 sm:px-6 py-4 bg-[#faf7f0] border-b border-[#efeadd] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 flex-1 min-w-[220px]">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#b85828] flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              Test Yourself Before Peeking
            </div>
            <p className="text-sm font-semibold text-[#16333a]">{card.recallPrompt}</p>
          </div>
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#16333a] hover:bg-[#126d5f] text-white transition-colors cursor-pointer shrink-0"
          >
            {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{revealed ? 'Hide Answer' : 'Reveal Specifics & Memory Trick'}</span>
          </button>
        </div>
      ) : null}

      {/* Card Body: 4 Crystal-Clear Learning Layers */}
      {showContent ? (
        <div className="p-5 sm:p-6 space-y-4">
          {/* 1. Exact Specifics to Remember Cold */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#16333a]">
              1. Exact Exam Specifics to Know Cold
            </div>
            <ul className="space-y-2">
              {card.mustRemember.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#16333a] leading-relaxed bg-[#faf7f0] border border-[#efeadd] rounded-xl px-3.5 py-2.5"
                >
                  <span
                    className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: accentHex }}
                  />
                  <div className="flex-1">
                    <RichGlossaryText text={item} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Sticky Memory Trick / Mnemonic + 3. Plain-English Meaning side-by-side on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#b85828]">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>2. Memory Trick · {card.mnemonicTitle}</span>
              </div>
              <div className="text-sm text-[#16333a] leading-relaxed">
                <RichGlossaryText text={card.mnemonic} />
              </div>
            </div>

            <div className="rounded-xl bg-[#ecf4f0] border border-[#b8d8cc] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                <MessageCircleHeart className="w-4 h-4 shrink-0" />
                <span>3. What It Actually Means (Plain English)</span>
              </div>
              <div className="text-sm text-[#16333a] leading-relaxed">
                <RichGlossaryText text={card.plainEnglish} />
              </div>
            </div>
          </div>

          {/* 4. Classic HKU Past-Paper Trap */}
          <div className="rounded-xl bg-[#fbe9e4] border border-[#e4b6a7] px-4 py-3 flex items-start gap-2.5 text-sm text-[#16333a]">
            <AlertTriangle className="w-4 h-4 text-[#9b3a24] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#9b3a24] mr-1.5">HKU Exam Trap:</span>
              <RichGlossaryText text={card.examTrap} />
            </div>
          </div>
        </div>
      ) : (
        <div className="px-6 py-8 text-center text-sm text-[#50686d]">
          Say the answer out loud (or jot it on scratch paper), then click{' '}
          <strong className="text-[#16333a]">Reveal Specifics &amp; Memory Trick</strong> to check yourself!
        </div>
      )}
    </article>
  );
}

export default function MemoryVaultPage() {
  const { progress, hydrated, toggleMemoryCard } = useStudyProgress();
  const [selectedHotspot, setSelectedHotspot] = useState<MemoryHotspotId | 'all'>('all');
  const [quizMode, setQuizMode] = useState(false);
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);

  const totalCards = MEMORY_CARDS.length;
  const masteredCount = hydrated
    ? MEMORY_CARDS.filter((c) => progress.masteredMemoryCards[c.id]).length
    : 0;
  const masteryPct = Math.round((masteredCount / totalCards) * 100);

  const visibleHotspots =
    selectedHotspot === 'all'
      ? MEMORY_HOTSPOTS
      : MEMORY_HOTSPOTS.filter((h) => h.id === selectedHotspot);

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* HERO */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold uppercase tracking-wider">
              <Brain className="w-3.5 h-3.5" />
              Past-Paper Audited (2019–2025 · All 350 MCQs)
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#16333a] leading-[1.12]">
              The Memory Vault: Every Specific Detail You Need Cold — With Visuals, Tricks &amp; Plain English.
            </h1>
            <p className="text-sm sm:text-base text-[#50686d] leading-relaxed">
              Rough intuition gets you halfway, but <strong className="text-[#16333a]">~40 of 50 BIOC1600 MCQs</strong> test
              exact enzyme names, DNA conformations, amino acid codes, sugar linkages, fatty acid Δ-numbers, and lab reagents.
              Everything here pairs an <strong className="text-[#16333a]">interactive visual</strong>, a{' '}
              <strong className="text-[#16333a]">sticky mnemonic</strong>, and a{' '}
              <strong className="text-[#16333a]">zero-jargon plain-English explanation</strong> (click any dotted word for an instant definition!).
            </p>
          </div>

          {/* Mastery Progress Cockpit */}
          <div className="lg:col-span-4 atlas-grid-canvas rounded-2xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
              <span className="text-[#50686d]">Vault Mastery</span>
              <span className="font-code text-[#126d5f]">{masteryPct}% Locked In</span>
            </div>
            <div className="h-3 rounded-full bg-[#e5dfd0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#126d5f] transition-all duration-300"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="font-code text-2xl font-bold text-[#16333a]">
                {masteredCount}
                <span className="text-sm font-normal text-[#50686d]"> / {totalCards} packs mastered</span>
              </div>
            </div>
            <div className="text-xs text-[#50686d] leading-relaxed">
              Progress saves automatically in your browser so you can revisit and drill only your unmastered cards!
            </div>
          </div>
        </div>

        {/* Mode & Filter Bar */}
        <div className="pt-4 border-t border-[#efeadd] flex flex-wrap items-center justify-between gap-3">
          {/* Hotspot selector pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedHotspot('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                selectedHotspot === 'all'
                  ? 'bg-[#16333a] text-white border-[#16333a]'
                  : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
              }`}
            >
              All 6 Hotspots ({totalCards})
            </button>
            {MEMORY_HOTSPOTS.map((h) => {
              const hCards = MEMORY_CARDS.filter((c) => c.hotspotId === h.id);
              const hDone = hydrated
                ? hCards.filter((c) => progress.masteredMemoryCards[c.id]).length
                : 0;
              const active = selectedHotspot === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedHotspot(h.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    active ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#faf7f0]'
                  }`}
                  style={active ? { backgroundColor: h.accentHex, borderColor: h.accentHex } : undefined}
                >
                  {h.number}. {h.shortTitle}{' '}
                  <span className="opacity-80 font-code">({hDone}/{hCards.length})</span>
                </button>
              );
            })}
          </div>

          {/* Quiz Mode + Unmastered toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setQuizMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                quizMode
                  ? 'bg-[#b85828] text-white border-[#b85828]'
                  : 'bg-[#fbf0e1] text-[#b85828] border-[#e6c7a1] hover:bg-[#f6e1c6]'
              }`}
            >
              {quizMode ? <EyeOff className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{quizMode ? 'Active-Recall Quiz: ON' : 'Switch to Active-Recall Quiz'}</span>
            </button>

            <button
              type="button"
              onClick={() => setUnmasteredOnly((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                unmasteredOnly
                  ? 'bg-[#126d5f] text-white border-[#126d5f]'
                  : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
              }`}
            >
              {unmasteredOnly ? 'Showing Unmastered Only' : 'Filter: Unmastered Only'}
            </button>

            <Link
              href="/flashcards"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#16333a] hover:bg-[#126d5f] text-white transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Drill in Flashcards</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Low-Memorization Relief Banner */}
      <section className="rounded-2xl bg-[#eaf0f7] border border-[#c7d8ea] px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#16333a]">
        <div>
          <strong className="text-[#2d5986]">Good News — What You Do NOT Need to Cram:</strong>{' '}
          Modules 1–3 (~10 of 50 MCQs) are calculation/logic skills, and exact phosphate hydrolysis decimals (PEP −61.9, PCr −43.0) are{' '}
          <strong>never</strong> required from memory. Drill those formulas in{' '}
          <Link href="/drills" className="underline font-semibold text-[#2d5986]">
            Calc Drills
          </Link>
          —save your pure memorization bandwidth for these 6 hotspots below!
        </div>
      </section>

      {/* 6 HOTSPOT SECTIONS */}
      <div className="space-y-12">
        {visibleHotspots.map((hotspot) => {
          const hotspotCards = MEMORY_CARDS.filter((c) => {
            if (c.hotspotId !== hotspot.id) return false;
            if (unmasteredOnly && hydrated && progress.masteredMemoryCards[c.id]) return false;
            return true;
          });

          return (
            <section key={hotspot.id} id={hotspot.id} className="space-y-5">
              {/* Hotspot Header */}
              <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 pb-3" style={{ borderColor: hotspot.accentHex }}>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: hotspot.accentHex }}
                    >
                      Hotspot {hotspot.number} of 6
                    </span>
                    <span className="font-code text-[#16333a]">{hotspot.examWeight}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#16333a]">
                    {hotspot.title}
                  </h2>
                  <p className="text-sm text-[#50686d] max-w-3xl">{hotspot.whyMemorize}</p>
                </div>
              </div>

              {/* Interactive Visual Centerpiece */}
              <div className="atlas-grid-canvas rounded-2xl border border-[#dcd5c5] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: hotspot.accentHex }}
                    >
                      Interactive Visual Anchor · Hotspot {hotspot.number}
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#16333a]">
                      {hotspot.visualTitle}
                    </h3>
                  </div>
                  <p className="text-xs text-[#50686d]">{hotspot.visualSubtitle}</p>
                </div>
                <MemoryHotspotVisual hotspotId={hotspot.id} />
              </div>

              {/* Memory Vault Cards */}
              {hotspotCards.length > 0 ? (
                <div className="space-y-4">
                  {hotspotCards.map((card) => (
                    <MemoryVaultCard
                      key={card.id}
                      card={card}
                      accentHex={hotspot.accentHex}
                      softBg={hotspot.softBg}
                      borderHex={hotspot.borderHex}
                      quizMode={quizMode}
                      mastered={hydrated ? !!progress.masteredMemoryCards[card.id] : false}
                      onToggleMastered={() => toggleMemoryCard(card.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl bg-[#ecf4f0] border border-[#b8d8cc] p-6 text-center text-sm font-semibold text-[#126d5f]">
                  All cards in {hotspot.title} are marked Mastered ✓ — toggle off &ldquo;Unmastered Only&rdquo; to review them anytime!
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
