'use client';

import { Eye } from 'lucide-react';
import { renderM1M2Visual } from './VisualPackM1M2';
import { renderM3M4Visual } from './VisualPackM3M4';
import { renderM5Visual } from './VisualPackM5';
import { renderM6M7Visual } from './VisualPackM6M7';
import { renderM8M9M10Visual } from './VisualPackM8M9M10';

export function LOVisualBox({ loId, loCode }: { loId: string; loCode: string }) {
  const visual =
    renderM1M2Visual(loId) ??
    renderM3M4Visual(loId) ??
    renderM5Visual(loId) ??
    renderM6M7Visual(loId) ??
    renderM8M9M10Visual(loId);

  if (!visual) return null;

  return (
    <div className="atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#e5dfd0]">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">
          <Eye className="w-3.5 h-3.5" />
          <span>Visual Intuition · {loCode}</span>
        </div>
        <span className="text-[11px] text-[#50686d]">See it first — then read the details below</span>
      </div>
      <div className="overflow-x-auto">{visual}</div>
    </div>
  );
}
