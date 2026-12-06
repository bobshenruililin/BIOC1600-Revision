'use client';

import { useState } from 'react';

const KD_SCALE: Record<string, number> = {
  I: 4.5, V: 4.2, L: 3.8, F: 2.8, C: 2.5, M: 1.9, A: 1.8,
  G: -0.4, T: -0.7, S: -0.8, W: -0.9, Y: -1.3, P: -1.6,
  H: -3.2, Q: -3.5, N: -3.5, E: -3.5, D: -3.5, K: -3.9, R: -4.5,
};

interface RamaPreset {
  label: string;
  phi: number;
  psi: number;
  allowed: boolean;
  detail: string;
}

const RAMA_PRESETS: RamaPreset[] = [
  { label: 'Right α-Helix (−60°, −50°)', phi: -60, psi: -50, allowed: true, detail: 'ALLOWED (Lower-left quadrant): Right-handed α-helix. Consistent φ ≈ −60°, ψ ≈ −45° to −60° allows linear i→i+4 H-bonds with zero clashes (2025 Q19, 2023 Q8)!' },
  { label: 'Antiparallel β-Sheet (−135°, +135°)', phi: -135, psi: 135, allowed: true, detail: 'ALLOWED (Upper-left quadrant): Extended β-strand with straight, strong inter-strand H-bonds.' },
  { label: 'Parallel β-Sheet (−120°, +120°)', phi: -120, psi: 120, allowed: true, detail: 'ALLOWED (Upper-left quadrant): Parallel β-strands with slightly angled H-bonds.' },
  { label: 'Left α-Helix (+60°, +50°)', phi: 60, psi: 50, allowed: true, detail: 'ALLOWED (Tiny upper-right island): Sterically tight for most L-amino acids—chiefly populated by tiny achiral Glycine (2021 Q3)!' },
  { label: 'CLASH: (0°, 0°)', phi: 0, psi: 0, allowed: false, detail: 'FORBIDDEN (2025 Q19): Severe steric collision between carbonyl oxygen (C=O) and amide hydrogen (N–H)!' },
  { label: 'CLASH: (0°, 180°)', phi: 0, psi: 180, allowed: false, detail: 'FORBIDDEN (2025 Q19): Severe steric collision between two adjacent carbonyl oxygens (O···O)!' },
  { label: 'CLASH: (180°, 0°)', phi: 180, psi: 0, allowed: false, detail: 'FORBIDDEN (2025 Q19): Severe steric collision between two adjacent amide hydrogens (H···H)!' },
];

export function ProteinVisualizer() {
  const [tab, setTab] = useState<'rama' | 'helix'>('rama');
  const [phi, setPhi] = useState(-60);
  const [psi, setPsi] = useState(-50);
  const [showGlyOverlay, setShowGlyOverlay] = useState(false);

  const [seq, setSeq] = useState('ALAKEKLAQKEKLSC');
  const [helixType, setHelixType] = useState<'alpha' | '310'>('alpha');
  const [selectedIdx, setSelectedIdx] = useState(3); // 0-indexed -> 4th residue 'K' in 2024 Q3

  const cleanSeq = seq.toUpperCase().replace(/[^ACDEFGHIKLMNPQRSTVWY]/g, '').slice(0, 24) || 'ALAKEKLAQKEKLSC';
  const safeIdx = Math.min(selectedIdx, cleanSeq.length - 1);
  const stepOffset = helixType === 'alpha' ? 4 : 3;
  const partnerIdx = safeIdx + stepOffset < cleanSeq.length ? safeIdx + stepOffset : null;
  const totalHBonds = Math.max(0, cleanSeq.length - stepOffset);
  const turns = helixType === 'alpha' ? cleanSeq.length / 3.6 : cleanSeq.length / 3.0;

  // Determine Ramachandran zone status
  const isRightAlpha = phi >= -100 && phi <= -35 && psi >= -75 && psi <= -20;
  const isBeta = phi >= -165 && phi <= -70 && psi >= 85 && psi <= 175;
  const isLeftAlpha = phi >= 35 && phi <= 80 && psi >= 20 && psi <= 75;
  const isAllowed = isRightAlpha || isBeta || isLeftAlpha || (showGlyOverlay && !(Math.abs(phi) < 25 && Math.abs(psi) < 25));

  const zoneText = isRightAlpha
    ? 'Right-handed α-helix region (Allowed!)'
    : isBeta
    ? 'β-sheet / extended strand region (Allowed!)'
    : isLeftAlpha
    ? 'Left-handed α-helix island (Allowed, mostly Glycine!)'
    : showGlyOverlay && isAllowed
    ? 'Allowed ONLY for Glycine (no bulky side chain!)'
    : 'FORBIDDEN steric clash zone (white space)!';

  const toSvgX = (p: number) => 40 + ((p + 180) / 360) * 260;
  const toSvgY = (s: number) => 280 - ((s + 180) / 360) * 260;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('rama')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'rama'
              ? 'bg-[#2d5986] text-white border-[#2d5986]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
          }`}
        >
          1. Ramachandran Plot &amp; Backbone φ/ψ Explorer
        </button>
        <button
          type="button"
          onClick={() => setTab('helix')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'helix'
              ? 'bg-[#2d5986] text-white border-[#2d5986]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
          }`}
        >
          2. α-Helix / 3₁₀ H-Bond &amp; Transmembrane Hydropathy Builder
        </button>
      </div>

      {tab === 'rama' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 flex flex-col items-center">
            <svg viewBox="0 0 330 315" className="w-full max-w-[360px] h-auto" role="img" aria-label="Interactive Ramachandran plot">
              <rect x="40" y="20" width="260" height="260" fill="#fffefa" stroke="#16333a" strokeWidth="1.5" />
              {/* Center axes */}
              <line x1="170" y1="20" x2="170" y2="280" stroke="#c5bca7" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="40" y1="150" x2="300" y2="150" stroke="#c5bca7" strokeWidth="1.2" strokeDasharray="4 4" />

              {/* Glycine extra symmetry overlay */}
              {showGlyOverlay ? (
                <g opacity="0.22">
                  <rect x="65" y="40" width="90" height="80" rx="18" fill="#126d5f" />
                  <rect x="185" y="40" width="90" height="80" rx="18" fill="#126d5f" />
                  <rect x="65" y="180" width="90" height="80" rx="18" fill="#126d5f" />
                  <rect x="185" y="180" width="90" height="80" rx="18" fill="#126d5f" />
                </g>
              ) : null}

              {/* Allowed β-sheet region (upper-left) */}
              <ellipse cx={toSvgX(-125)} cy={toSvgY(135)} rx="38" ry="26" fill="#2d5986" fillOpacity="0.28" stroke="#2d5986" strokeWidth="1.5" />
              <text x={toSvgX(-125)} y={toSvgY(135) + 4} textAnchor="middle" fontSize="10" fill="#21466b" fontWeight="700">β-sheet</text>

              {/* Allowed Right α-helix (lower-left) */}
              <ellipse cx={toSvgX(-62)} cy={toSvgY(-48)} rx="24" ry="18" fill="#126d5f" fillOpacity="0.32" stroke="#126d5f" strokeWidth="1.5" />
              <text x={toSvgX(-62)} y={toSvgY(-48) + 4} textAnchor="middle" fontSize="10" fill="#0e574c" fontWeight="700">α-helix</text>

              {/* Allowed Left α-helix (upper-right) */}
              <ellipse cx={toSvgX(60)} cy={toSvgY(48)} rx="17" ry="15" fill="#4a6b39" fillOpacity="0.32" stroke="#4a6b39" strokeWidth="1.5" />
              <text x={toSvgX(60)} y={toSvgY(48) + 4} textAnchor="middle" fontSize="9" fill="#39552b" fontWeight="700">L-α</text>

              {/* Forbidden markers */}
              {[
                [0, 0],
                [0, 180],
                [180, 0],
              ].map(([fp, fs], idx) => (
                <text key={idx} x={toSvgX(fp)} y={toSvgY(fs) + 4} textAnchor="middle" fontSize="11" fill="#b53629" fontWeight="700">×</text>
              ))}

              {/* Labels */}
              <text x="40" y="296" textAnchor="middle" fontSize="10" fill="#50686d">−180°</text>
              <text x="170" y="296" textAnchor="middle" fontSize="10" fill="#50686d">0° (φ)</text>
              <text x="300" y="296" textAnchor="middle" fontSize="10" fill="#50686d">+180°</text>
              <text x="16" y="154" textAnchor="middle" fontSize="11" fill="#50686d" fontWeight="700">ψ</text>
              <text x="35" y="26" textAnchor="end" fontSize="9" fill="#50686d">+180</text>
              <text x="35" y="280" textAnchor="end" fontSize="9" fill="#50686d">−180</text>

              {/* Active user cursor */}
              <circle
                cx={toSvgX(phi)}
                cy={toSvgY(psi)}
                r="7.5"
                fill={isAllowed ? '#126d5f' : '#b53629'}
                stroke="white"
                strokeWidth="2"
              />
            </svg>

            <label className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#126d5f] cursor-pointer">
              <input
                type="checkbox"
                checked={showGlyOverlay}
                onChange={(e) => setShowGlyOverlay(e.target.checked)}
                className="accent-[#126d5f]"
              />
              Switch residue to Glycine (tiny –H unlocks all 4 quadrants!)
            </label>
          </div>

          <div className="lg:col-span-6 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Phi (φ) — Rotation around N–Cα</span>
                  <span className="font-code text-[#2d5986]">{phi > 0 ? `+${phi}°` : `${phi}°`}</span>
                </div>
                <input type="range" min={-180} max={180} step={5} value={phi} onChange={(e) => setPhi(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Psi (ψ) — Rotation around Cα–C</span>
                  <span className="font-code text-[#b85828]">{psi > 0 ? `+${psi}°` : `${psi}°`}</span>
                </div>
                <input type="range" min={-180} max={180} step={5} value={psi} onChange={(e) => setPsi(Number(e.target.value))} className="w-full" />
              </div>
            </div>

            <div className={`rounded-lg p-3.5 border text-sm ${isAllowed ? 'bg-[#ecf4f0] border-[#a7d4c6]' : 'bg-[#fdf1ee] border-[#e6b9b3]'}`}>
              <div className={`font-bold ${isAllowed ? 'text-[#126d5f]' : 'text-[#b53629]'}`}>
                ({phi}°, {psi}°) → {zoneText}
              </div>
              <p className="text-xs text-[#50686d] mt-1">
                {RAMA_PRESETS.find((p) => p.phi === phi && p.psi === psi)?.detail ??
                  'Remember: the C–N peptide bond (ω) is locked flat at 180° trans (except ~6–10% cis in Proline). Only φ (N–Cα) and ψ (Cα–C) can twist!'}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">Exam Presets (Click to Jump)</div>
              <div className="flex flex-wrap gap-1.5">
                {RAMA_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => { setPhi(p.phi); setPsi(p.psi); }}
                    className={`px-2.5 py-1 rounded text-xs font-medium border ${
                      p.allowed
                        ? 'bg-[#faf7f0] border-[#dcd5c5] text-[#16333a] hover:bg-[#ecf4f0]'
                        : 'bg-[#fdf1ee] border-[#e6b9b3] text-[#b53629] hover:bg-[#fae2dc]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-6">
              <label className="text-xs font-bold uppercase tracking-wider text-[#50686d] block mb-1">
                Peptide Sequence (1-Letter Codes, click any residue below!)
              </label>
              <input
                type="text"
                value={seq}
                onChange={(e) => setSeq(e.target.value)}
                className="w-full font-code tracking-widest uppercase rounded-lg border border-[#dcd5c5] bg-white px-3 py-2 text-sm text-[#16333a]"
                maxLength={24}
              />
            </div>
            <div className="md:col-span-6 flex flex-wrap gap-1.5">
              <button type="button" onClick={() => { setSeq('ALAKEKLAQKEKLSC'); setSelectedIdx(3); setHelixType('alpha'); }} className="px-2.5 py-1.5 rounded text-xs border border-[#dcd5c5] bg-[#faf7f0] hover:bg-[#edf2f8] font-medium">
                2024 Q3 (ALAKEKLAQKEKLSC)
              </button>
              <button type="button" onClick={() => { setSeq('LVLAIFLLALLIVLLWLL'); setSelectedIdx(0); setHelixType('alpha'); }} className="px-2.5 py-1.5 rounded text-xs border border-[#dcd5c5] bg-[#faf7f0] hover:bg-[#edf2f8] font-medium">
                2022 Q4 Transmembrane
              </button>
              <button type="button" onClick={() => { setSeq('MHQRLESTI'); setSelectedIdx(0); setHelixType('310'); }} className="px-2.5 py-1.5 rounded text-xs border border-[#dcd5c5] bg-[#faf7f0] hover:bg-[#edf2f8] font-medium">
                2025 Q29 (9-res 3₁₀-helix)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setHelixType('alpha')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  helixType === 'alpha' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white border-[#dcd5c5]'
                }`}
              >
                α-Helix (i → i+4 · 3.6 res/turn)
              </button>
              <button
                type="button"
                onClick={() => setHelixType('310')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  helixType === '310' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white border-[#dcd5c5]'
                }`}
              >
                3₁₀-Helix (i → i+3 · 3.0 res/turn)
              </button>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-code">
              <span className="px-2.5 py-1 rounded bg-[#ecf4f0] text-[#126d5f] font-bold">Length: {cleanSeq.length} aa</span>
              <span className="px-2.5 py-1 rounded bg-[#edf2f8] text-[#2d5986] font-bold">Turns: {turns.toFixed(2)}</span>
              <span className="px-2.5 py-1 rounded bg-[#fbf0e1] text-[#b85828] font-bold">Total H-bonds: {totalHBonds}</span>
            </div>
          </div>

          {/* Clickable residue strip */}
          <div className="flex flex-wrap gap-1.5">
            {cleanSeq.split('').map((ch, idx) => {
              const isSource = idx === safeIdx;
              const isTarget = idx === partnerIdx;
              const kd = KD_SCALE[ch] ?? 0;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex flex-col items-center px-2.5 py-2 rounded-lg border transition-all min-w-[44px] ${
                    isSource
                      ? 'bg-[#b85828] text-white border-[#b85828] scale-105'
                      : isTarget
                      ? 'bg-[#126d5f] text-white border-[#126d5f] scale-105'
                      : kd > 1.5
                      ? 'bg-[#fbf0e1] border-[#e6c7a1] text-[#16333a]'
                      : 'bg-[#faf7f0] border-[#dcd5c5] text-[#16333a]'
                  }`}
                >
                  <span className="text-[10px] opacity-75 font-code">{idx + 1}</span>
                  <span className="font-code font-bold text-base">{ch}</span>
                  <span className="text-[9px] font-code">{kd > 0 ? `+${kd}` : kd}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg bg-[#ecf4f0] border border-[#b9ddd2] p-3.5 text-sm text-[#16333a]">
            <strong>H-Bond Inspector:</strong> The carbonyl oxygen (<span className="font-code">C=O</span>) of residue{' '}
            <span className="font-code font-bold text-[#b85828]">#{safeIdx + 1} ({cleanSeq[safeIdx]})</span>{' '}
            {partnerIdx !== null ? (
              <>
                forms a backbone hydrogen bond with the amide hydrogen (<span className="font-code">N–H</span>) of residue{' '}
                <span className="font-code font-bold text-[#126d5f]">
                  #{partnerIdx + 1} ({cleanSeq[partnerIdx]})
                </span>{' '}
                (<span className="font-code">i → i+{stepOffset}</span>).
              </>
            ) : (
              'is too close to the C-terminus to form a downstream backbone H-bond inside this helix!'
            )}{' '}
            Average Kyte–Doolittle hydropathy:{' '}
            <span className="font-code font-bold">
              {(cleanSeq.split('').reduce((s, c) => s + (KD_SCALE[c] ?? 0), 0) / cleanSeq.length).toFixed(2)}
            </span>{' '}
            ({cleanSeq.split('').reduce((s, c) => s + (KD_SCALE[c] ?? 0), 0) / cleanSeq.length > 1.5
              ? 'Strongly Hydrophobic → Ideal Transmembrane Helix!'
              : 'Mixed / Water-Soluble'}).
          </div>
        </div>
      )}
    </div>
  );
}
