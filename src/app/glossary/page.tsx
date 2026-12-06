'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, BookMarked, ArrowRight, Sparkles } from 'lucide-react';
import { GLOSSARY_ENTRIES, type GlossaryEntry } from '@/data/glossary';
import { MODULES } from '@/data/modules';

const CATEGORIES: ('All' | GlossaryEntry['category'])[] = [
  'All',
  'Foundations & Bonding',
  'Thermodynamics & Water',
  'Amino Acids & Proteins',
  'Nucleic Acids',
  'Carbohydrates & Lipids',
  'Metabolism & Vitamins',
  'Lab Techniques',
];

export default function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GlossaryEntry['category']>('All');

  // Combine core glossary + every module's prerequisiteReset terms so NOTHING is ever missing!
  const allTerms = useMemo(() => {
    const map = new Map<string, GlossaryEntry>();
    for (const g of GLOSSARY_ENTRIES) {
      map.set(g.term.toLowerCase(), g);
    }
    for (const mod of MODULES) {
      for (const pre of mod.prerequisiteReset) {
        const key = pre.term.toLowerCase();
        if (!map.has(key)) {
          const cat: GlossaryEntry['category'] =
            mod.number === 1
              ? 'Foundations & Bonding'
              : mod.number <= 3
              ? 'Thermodynamics & Water'
              : mod.number <= 5
              ? 'Amino Acids & Proteins'
              : mod.number === 6
              ? 'Nucleic Acids'
              : mod.number <= 8
              ? 'Carbohydrates & Lipids'
              : mod.number === 9
              ? 'Metabolism & Vitamins'
              : 'Lab Techniques';
          map.set(key, {
            id: `mod-${mod.number}-${key.replace(/[^a-z0-9]+/g, '-')}`,
            term: pre.term,
            category: cat,
            plainEnglish: pre.plainMeaning,
            moduleSlug: mod.slug,
            moduleLabel: `M${mod.number} · ${mod.shortTitle}`,
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => a.term.localeCompare(b.term));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allTerms.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        (item.aliases ?? []).some((a) => a.toLowerCase().includes(q)) ||
        item.plainEnglish.toLowerCase().includes(q) ||
        (item.analogy ?? '').toLowerCase().includes(q)
      );
    });
  }, [allTerms, query, category]);

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold uppercase tracking-wider">
          <BookMarked className="w-3.5 h-3.5" />
          Single-Source-of-Truth Plain-English Dictionary
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
          BIOC1600 Zero-Jargon Glossary
        </h1>
        <p className="text-[#50686d] max-w-3xl text-base leading-relaxed">
          Every biochemical word, symbol, and acronym used across all 10 modules — translated into plain human English with everyday analogies. Tip: while reading any lesson, you can also{' '}
          <strong className="text-[#16333a]">click any dotted-underlined word</strong> to inspect its definition right on the spot!
        </p>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#50686d] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any word, symbol, or acronym (e.g. zwitterion, pKa, chemiosmosis, STR, C2'-endo)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] text-sm text-[#16333a] focus:outline-none focus:ring-2 focus:ring-[#126d5f]"
            />
          </div>
          <div className="text-xs font-semibold text-[#50686d] flex items-center px-2">
            Showing {filtered.length} of {allTerms.length} concepts
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                category === cat
                  ? 'bg-[#16333a] text-white border-[#16333a]'
                  : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-[#fffefa] border border-[#dcd5c5] rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-[#126d5f]/60 transition-colors"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#16333a] capitalize">
                  {item.term}
                </h2>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#f5f2ea] text-[#50686d]">
                  {item.category}
                </span>
              </div>
              {item.aliases && item.aliases.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {item.aliases.map((a) => (
                    <span
                      key={a}
                      className="font-code text-[11px] px-1.5 py-0.5 rounded bg-[#faf7f0] border border-[#e5dfd0] text-[#50686d]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              ) : null}
              <p className="text-sm text-[#16333a] leading-relaxed">{item.plainEnglish}</p>
              {item.analogy ? (
                <div className="rounded-lg bg-[#ecf4f0]/75 border border-[#cce2d9] px-3 py-2 text-xs text-[#16333a] flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#126d5f] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#126d5f]">Everyday Analogy:</strong> {item.analogy}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="pt-2 border-t border-[#efeadd] flex justify-end">
              <Link
                href={`/module/${item.moduleSlug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#126d5f] hover:underline"
              >
                <span>Master this in {item.moduleLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
