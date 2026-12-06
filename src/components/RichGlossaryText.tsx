'use client';

import { useState, useMemo, Fragment } from 'react';
import Link from 'next/link';
import { GLOSSARY_MATCHERS, type GlossaryEntry } from '@/data/glossary';

function escapeRegex(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Precompile one safe regex matching whole words/phrases (case-insensitive)
const COMBINED_PATTERN = new RegExp(
  `(${GLOSSARY_MATCHERS.map((m) => {
    const escaped = escapeRegex(m.phrase);
    const startsWord = /^[A-Za-z0-9]/.test(m.phrase);
    const endsWord = /[A-Za-z0-9]$/.test(m.phrase);
    return `${startsWord ? '\\b' : ''}${escaped}${endsWord ? '\\b' : ''}`;
  }).join('|')})`,
  'gi'
);

const PHRASE_TO_ENTRY = new Map<string, GlossaryEntry>();
for (const m of GLOSSARY_MATCHERS) {
  const key = m.phrase.toLowerCase();
  if (!PHRASE_TO_ENTRY.has(key)) {
    PHRASE_TO_ENTRY.set(key, m.entry);
  }
}

interface InlineSegment {
  type: 'text' | 'bold' | 'italic' | 'code';
  content: string;
}

function parseMarkdownInline(text: string): InlineSegment[] {
  const parts: InlineSegment[] = [];
  const tokenRegex = /(\*\*(?:(?!\*\*).)+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push({ type: 'bold', content: token.slice(2, -2) });
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push({ type: 'italic', content: token.slice(1, -1) });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push({ type: 'code', content: token.slice(1, -1) });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) });
  }
  return parts;
}

export function RichGlossaryText({
  text,
  className = '',
  enableGlossary = true,
}: {
  text: string;
  className?: string;
  enableGlossary?: boolean;
}) {
  const [activeEntry, setActiveEntry] = useState<GlossaryEntry | null>(null);

  const lines = useMemo(() => text.split('\n').filter((l) => l.trim().length > 0), [text]);

  // Track which glossary IDs have already been highlighted inside this block so it stays super clean & readable!
  const renderWithGlossary = (raw: string, seenIds: Set<string>) => {
    if (!enableGlossary) return raw;
    const pieces = raw.split(COMBINED_PATTERN);
    return pieces.map((piece, idx) => {
      if (!piece) return null;
      const entry = PHRASE_TO_ENTRY.get(piece.toLowerCase());
      if (entry && !seenIds.has(entry.id)) {
        seenIds.add(entry.id);
        const isSelected = activeEntry?.id === entry.id;
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveEntry(isSelected ? null : entry);
            }}
            title={`Click for plain-English definition of "${entry.term}"`}
            className={`inline text-left font-inherit underline decoration-dotted decoration-[#126d5f] underline-offset-4 transition-colors rounded-sm px-0.5 -mx-0.5 ${
              isSelected
                ? 'bg-[#ecf4f0] text-[#126d5f] font-semibold'
                : 'hover:bg-[#ecf4f0] hover:text-[#126d5f]'
            }`}
          >
            {piece}
          </button>
        );
      }
      return <Fragment key={idx}>{piece}</Fragment>;
    });
  };

  const renderLine = (line: string, seenIds: Set<string>) => {
    const segments = parseMarkdownInline(line);
    return segments.map((seg, idx) => {
      if (seg.type === 'code') {
        return (
          <code
            key={idx}
            className="font-code text-[0.88em] bg-[#f5f2ea] border border-[#e5dfd0] px-1.5 py-0.5 rounded text-[#16333a]"
          >
            {seg.content}
          </code>
        );
      }
      if (seg.type === 'bold') {
        const inner = seg.content.split(/(\*[^*\n]+\*)/g);
        return (
          <strong key={idx} className="font-semibold text-[#16333a]">
            {inner.map((part, pIdx) =>
              part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
                <em key={pIdx} className="italic">
                  {renderWithGlossary(part.slice(1, -1), seenIds)}
                </em>
              ) : (
                <Fragment key={pIdx}>{renderWithGlossary(part, seenIds)}</Fragment>
              )
            )}
          </strong>
        );
      }
      if (seg.type === 'italic') {
        return (
          <em key={idx} className="italic">
            {renderWithGlossary(seg.content, seenIds)}
          </em>
        );
      }
      return <Fragment key={idx}>{renderWithGlossary(seg.content, seenIds)}</Fragment>;
    });
  };

  const seenIds = new Set<string>();

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim();
        const isMainBullet = trimmed.startsWith('• ');
        const isSubBullet = trimmed.startsWith('– ') || trimmed.startsWith('- ');
        const isNumbered = /^\d+\.\s/.test(trimmed);

        if (isMainBullet) {
          return (
            <div key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#126d5f]" />
              <div>{renderLine(trimmed.slice(2), seenIds)}</div>
            </div>
          );
        }

        if (isSubBullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-5 text-[0.95em] leading-relaxed text-[#2c464c]">
              <span className="mt-2 h-1 w-2 shrink-0 rounded-full bg-[#b85828]" />
              <div>{renderLine(trimmed.slice(2), seenIds)}</div>
            </div>
          );
        }

        if (isNumbered) {
          return (
            <div key={idx} className="pl-3 leading-relaxed">
              {renderLine(trimmed, seenIds)}
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderLine(trimmed, seenIds)}
          </p>
        );
      })}

      {/* Instant Plain-English Definition Popover Card */}
      {activeEntry ? (
        <div
          role="note"
          className="mt-2 rounded-xl border border-[#126d5f]/40 bg-[#ecf4f0] p-3.5 text-xs text-[#16333a] shadow-sm animate-in fade-in"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#126d5f]">
                Plain-English Definition · {activeEntry.category}
              </span>
              <h5 className="font-editorial text-base font-semibold text-[#16333a] capitalize">
                {activeEntry.term}
              </h5>
            </div>
            <button
              type="button"
              onClick={() => setActiveEntry(null)}
              className="px-2 py-0.5 rounded bg-white/80 hover:bg-white text-[#50686d] font-bold text-xs border border-[#b8d8cc]"
            >
              Close
            </button>
          </div>
          <p className="mt-1.5 text-sm text-[#16333a] leading-relaxed">{activeEntry.plainEnglish}</p>
          {activeEntry.analogy ? (
            <p className="mt-1.5 text-xs text-[#2c464c] bg-white/70 rounded-lg px-2.5 py-1.5 border border-[#cce2d9]">
              <strong className="text-[#b85828]">Everyday Analogy:</strong> {activeEntry.analogy}
            </p>
          ) : null}
          <div className="mt-2 flex items-center justify-between text-[11px]">
            <Link
              href={`/module/${activeEntry.moduleSlug}`}
              className="font-semibold text-[#126d5f] hover:underline"
            >
              Read full lesson in {activeEntry.moduleLabel} →
            </Link>
            <Link href="/glossary" className="text-[#50686d] hover:text-[#16333a] hover:underline">
              Open full Glossary
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
