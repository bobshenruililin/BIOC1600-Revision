'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookMarked,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  Layers,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useStudyProgress } from '@/hooks/useStudyProgress';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Compass },
  { href: '/module/atoms-bonds', label: 'Modules', icon: BookOpen, matchPrefix: '/module' },
  { href: '/memory', label: 'Memory Vault', icon: Brain },
  { href: '/flashcards', label: 'Flashcards', icon: Layers },
  { href: '/drills', label: 'Drills', icon: Calculator },
  { href: '/exam', label: 'Past Papers', icon: ClipboardCheck },
  { href: '/glossary', label: 'Glossary', icon: BookMarked },
  { href: '/reference', label: 'Formulas', icon: FileSpreadsheet },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { reviewQueueIds, hydrated } = useStudyProgress();

  const isActive = (href: string, matchPrefix?: string) => {
    if (matchPrefix) return pathname.startsWith(matchPrefix);
    return pathname === href;
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#dcd5c5] bg-[#fffefa]/95 backdrop-blur-sm">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#16333a] text-[#fffefa] flex items-center justify-center font-editorial font-semibold text-sm tracking-tight shadow-xs group-hover:bg-[#126d5f] transition-colors">
            B16
          </div>
          <div className="leading-tight">
            <div className="font-editorial font-semibold text-[#16333a] text-base tracking-tight">
              BIOC1600 Atlas
            </div>
            <div className="text-[11px] uppercase tracking-[0.12em] text-[#50686d] font-medium">
              HKU Visual Revision Studio
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon, matchPrefix }) => {
            const active = isActive(href, matchPrefix);
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#16333a] text-[#fffefa]'
                    : 'text-[#16333a] hover:bg-[#ecf4f0]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
          {hydrated && reviewQueueIds.length > 0 ? (
            <Link
              href="/exam?filter=review"
              className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-[#fbf0e1] text-[#b85828] border border-[#e6c7a1] hover:bg-[#f6e1c6] transition-colors"
            >
              <span>Review Queue</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#b85828] text-white text-[11px] leading-none">
                {reviewQueueIds.length}
              </span>
            </Link>
          ) : null}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-[#dcd5c5] text-[#16333a] hover:bg-[#ecf4f0]"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-[#dcd5c5] bg-[#fffefa] px-4 py-3 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon, matchPrefix }) => {
            const active = isActive(href, matchPrefix);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-[#16333a] text-[#fffefa]'
                    : 'text-[#16333a] hover:bg-[#ecf4f0]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            );
          })}
          {hydrated && reviewQueueIds.length > 0 ? (
            <Link
              href="/exam?filter=review"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#fbf0e1] text-[#b85828]"
            >
              <span>Weak Spots &amp; Bookmarks</span>
              <span className="px-2 py-0.5 rounded-full bg-[#b85828] text-white text-xs">
                {reviewQueueIds.length}
              </span>
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
