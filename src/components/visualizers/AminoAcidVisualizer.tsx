'use client';

import { useState } from 'react';

interface AATitration {
  id: 'gly' | 'glu' | 'his' | 'lys';
  name: string;
  type: 'Neutral' | 'Acidic' | 'Basic';
  pk1: number;
  pkr?: number;
  pk2: number;
  pI: number;
  pIFormula: string;
  forms: { charge: number; label: string }[];
}

const TITRATIONS: Record<AATitration['id'], AATitration> = {
  gly: {
    id: 'gly',
    name: 'Glycine (Gly, G)',
    type: 'Neutral',
    pk1: 2.34,
    pk2: 9.6,
    pI: 5.97,
    pIFormula: '(2.34 + 9.60) / 2 = 5.97',
    forms: [
      { charge: 1, label: '⁺H₃N–CH₂–COOH (+1)' },
      { charge: 0, label: '⁺H₃N–CH₂–COO⁻ (0, Zwitterion)' },
      { charge: -1, label: 'H₂N–CH₂–COO⁻ (−1)' },
    ],
  },
  glu: {
    id: 'glu',
    name: 'Glutamic Acid (Glu, E)',
    type: 'Acidic',
    pk1: 2.19,
    pkr: 4.25,
    pk2: 9.67,
    pI: 3.22,
    pIFormula: '(2.19 + 4.25) / 2 = 3.22 (2 lowest pKas!)',
    forms: [
      { charge: 1, label: '⁺H₃N–CH(CH₂CH₂COOH)–COOH (+1)' },
      { charge: 0, label: '⁺H₃N–CH(CH₂CH₂COOH)–COO⁻ (0, Zwitterion)' },
      { charge: -1, label: '⁺H₃N–CH(CH₂CH₂COO⁻)–COO⁻ (−1)' },
      { charge: -2, label: 'H₂N–CH(CH₂CH₂COO⁻)–COO⁻ (−2)' },
    ],
  },
  his: {
    id: 'his',
    name: 'Histidine (His, H)',
    type: 'Basic',
    pk1: 1.82,
    pkr: 6.0,
    pk2: 9.17,
    pI: 7.59,
    pIFormula: '(6.00 + 9.17) / 2 = 7.59 (2 highest pKas!)',
    forms: [
      { charge: 2, label: '⁺H₃N–CH(ImH⁺)–COOH (+2)' },
      { charge: 1, label: '⁺H₃N–CH(ImH⁺)–COO⁻ (+1)' },
      { charge: 0, label: '⁺H₃N–CH(Im)–COO⁻ (0, Zwitterion)' },
      { charge: -1, label: 'H₂N–CH(Im)–COO⁻ (−1)' },
    ],
  },
  lys: {
    id: 'lys',
    name: 'Lysine (Lys, K)',
    type: 'Basic',
    pk1: 2.18,
    pk2: 8.95,
    pkr: 10.53,
    pI: 9.74,
    pIFormula: '(8.95 + 10.53) / 2 = 9.74 (2 highest pKas!)',
    forms: [
      { charge: 2, label: '⁺H₃N–CH((CH₂)₄NH₃⁺)–COOH (+2)' },
      { charge: 1, label: '⁺H₃N–CH((CH₂)₄NH₃⁺)–COO⁻ (+1)' },
      { charge: 0, label: 'H₂N–CH((CH₂)₄NH₃⁺)–COO⁻ (0, Zwitterion)' },
      { charge: -1, label: 'H₂N–CH((CH₂)₄NH₂)–COO⁻ (−1)' },
    ],
  },
};

const ALL_20_AAS = [
  { code: 'I', three: 'Ile', name: 'Isoleucine', cls: 'Nonpolar', kd: 4.5, note: '2 chiral centers; β-branched; transmembrane' },
  { code: 'V', three: 'Val', name: 'Valine', cls: 'Nonpolar', kd: 4.2, note: 'β-branched; favors β-sheets; Sickle Glu6Val!' },
  { code: 'L', three: 'Leu', name: 'Leucine', cls: 'Nonpolar', kd: 3.8, note: 'Hydrophobic core & transmembrane helices' },
  { code: 'F', three: 'Phe', name: 'Phenylalanine', cls: 'Nonpolar', kd: 2.8, note: 'Aromatic; accumulates in PKU (PAH defect)' },
  { code: 'C', three: 'Cys', name: 'Cysteine', cls: 'Polar', kd: 2.5, note: 'Thiol –SH forms covalent disulfide (S–S) bonds' },
  { code: 'M', three: 'Met', name: 'Methionine', cls: 'Nonpolar', kd: 1.9, note: 'Start codon AUG; sulfur thioether (NO S–S)' },
  { code: 'A', three: 'Ala', name: 'Alanine', cls: 'Nonpolar', kd: 1.8, note: 'Compact –CH₃; loves α-helices' },
  { code: 'G', three: 'Gly', name: 'Glycine', cls: 'Nonpolar', kd: -0.4, note: 'ACHIRAL (R = –H); widest Ramachandran; collagen core' },
  { code: 'T', three: 'Thr', name: 'Threonine', cls: 'Polar', kd: -0.7, note: '2 chiral centers; –OH for O-linked glycosylation' },
  { code: 'S', three: 'Ser', name: 'Serine', cls: 'Polar', kd: -0.8, note: '–OH for O-linked glycosylation; D-Serine brain NT!' },
  { code: 'W', three: 'Trp', name: 'Tryptophan', cls: 'Nonpolar', kd: -0.9, note: 'Bulky indole ring; strongest UV 280 nm absorbance' },
  { code: 'Y', three: 'Tyr', name: 'Tyrosine', cls: 'Polar', kd: -1.3, note: 'Conditional essential (from Phe); aromatic –OH' },
  { code: 'P', three: 'Pro', name: 'Proline', cls: 'Nonpolar', kd: -1.6, note: 'Rigid cyclic ring; α-helix breaker; cis peptide bond!' },
  { code: 'H', three: 'His', name: 'Histidine', cls: 'Basic (+)', kd: -3.2, note: 'Imidazole pKR ≈ 6.0 → physiological protein buffer!' },
  { code: 'Q', three: 'Gln', name: 'Glutamine', cls: 'Polar', kd: -3.5, note: 'Amide side chain; H-bond donor & acceptor' },
  { code: 'N', three: 'Asn', name: 'Asparagine', cls: 'Polar', kd: -3.5, note: 'Amide N = site for N-linked glycosylation!' },
  { code: 'E', three: 'Glu', name: 'Glutamate', cls: 'Acidic (−)', kd: -3.5, note: '−1 at pH 7; pI = 3.22; precursor of GABA' },
  { code: 'D', three: 'Asp', name: 'Aspartate', cls: 'Acidic (−)', kd: -3.5, note: '−1 at pH 7; pKR ≈ 3.9; D416G reduces − charge' },
  { code: 'K', three: 'Lys', name: 'Lysine', cls: 'Basic (+)', kd: -3.9, note: '+1 at pH 7; pKR ≈ 10.5; poly-K helix stable at pH 11' },
  { code: 'R', three: 'Arg', name: 'Arginine', cls: 'Basic (+)', kd: -4.5, note: '+1 at pH 7; guanidinium pKR ≈ 12.5; R190S lowers +' },
];

function computeSpeciesFractions(aa: AATitration, ph: number): number[] {
  const h = 10 ** -ph;
  const pkas = aa.pkr !== undefined ? [aa.pk1, aa.pkr, aa.pk2].sort((a, b) => a - b) : [aa.pk1, aa.pk2];
  const ks = pkas.map((p) => 10 ** -p);
  if (ks.length === 2) {
    const [k1, k2] = ks;
    const d = h * h + k1 * h + k1 * k2;
    return [(h * h) / d, (k1 * h) / d, (k1 * k2) / d];
  }
  const [k1, k2, k3] = ks;
  const d = h ** 3 + k1 * h * h + k1 * k2 * h + k1 * k2 * k3;
  return [h ** 3 / d, (k1 * h * h) / d, (k1 * k2 * h) / d, (k1 * k2 * k3) / d];
}

export function AminoAcidVisualizer() {
  const [tab, setTab] = useState<'titration' | 'atlas'>('titration');
  const [aaId, setAaId] = useState<AATitration['id']>('glu');
  const [ph, setPh] = useState(7.0);
  const [clsFilter, setClsFilter] = useState<string>('All');

  const aa = TITRATIONS[aaId];
  const fracs = computeSpeciesFractions(aa, ph);
  const avgCharge = fracs.reduce((acc, f, idx) => acc + f * aa.forms[idx].charge, 0);
  const domIdx = fracs.indexOf(Math.max(...fracs));
  const colors = ['#b85828', '#126d5f', '#2d5986', '#7a4b8c'];

  const filteredAAs = clsFilter === 'All' ? ALL_20_AAS : ALL_20_AAS.filter((a) => a.cls === clsFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('titration')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'titration'
              ? 'bg-[#2d5986] text-white border-[#2d5986]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
          }`}
        >
          1. Live pH Titration, Net Charge &amp; pI Lab
        </button>
        <button
          type="button"
          onClick={() => setTab('atlas')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'atlas'
              ? 'bg-[#2d5986] text-white border-[#2d5986]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
          }`}
        >
          2. 20 Amino Acids Hydropathy &amp; Exam Signatures
        </button>
      </div>

      {tab === 'titration' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(TITRATIONS) as AATitration['id'][]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setAaId(k)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    aaId === k
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
                  }`}
                >
                  {TITRATIONS[k].name}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 430 230" className="w-full h-auto" role="img" aria-label="Amino acid species distribution vs pH">
              {/* Grid */}
              {[0, 0.5, 1].map((v) => {
                const y = 195 - v * 165;
                return (
                  <g key={v}>
                    <line x1="42" y1={y} x2="412" y2={y} stroke="#dcd5c5" strokeWidth="1" />
                    <text x="36" y={y + 4} textAnchor="end" fontSize="10" fill="#50686d">{Math.round(v * 100)}%</text>
                  </g>
                );
              })}
              {[0, 2, 4, 6, 7, 8, 10, 12, 14].map((x) => {
                const cx = 42 + (x / 14) * 370;
                return (
                  <text key={x} x={cx} y="212" textAnchor="middle" fontSize="10" fill="#50686d">{x}</text>
                );
              })}
              <text x="227" y="226" textAnchor="middle" fontSize="11" fill="#50686d" fontWeight="600">Solution pH</text>

              {/* Species curves */}
              {aa.forms.map((form, k) => {
                const pts: string[] = [];
                for (let step = 0; step <= 140; step += 2) {
                  const p = step / 10;
                  const f = computeSpeciesFractions(aa, p)[k];
                  pts.push(`${(42 + (p / 14) * 370).toFixed(1)},${(195 - f * 165).toFixed(1)}`);
                }
                return (
                  <polyline
                    key={form.label}
                    points={pts.join(' ')}
                    fill="none"
                    stroke={colors[k % colors.length]}
                    strokeWidth="2.5"
                  />
                );
              })}

              {/* pI vertical marker */}
              <line
                x1={42 + (aa.pI / 14) * 370}
                y1="26"
                x2={42 + (aa.pI / 14) * 370}
                y2="195"
                stroke="#126d5f"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text x={42 + (aa.pI / 14) * 370} y="20" textAnchor="middle" fontSize="10" fill="#126d5f" fontWeight="700">
                pI {aa.pI}
              </text>

              {/* Current pH cursor */}
              <line
                x1={42 + (ph / 14) * 370}
                y1="28"
                x2={42 + (ph / 14) * 370}
                y2="195"
                stroke="#16333a"
                strokeWidth="2"
              />
              {fracs.map((f, idx) => (
                <circle
                  key={idx}
                  cx={42 + (ph / 14) * 370}
                  cy={195 - f * 165}
                  r="4.5"
                  fill={colors[idx % colors.length]}
                  stroke="white"
                  strokeWidth="1.5"
                />
              ))}
            </svg>

            <div className="space-y-2 pt-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Drag pH across every pKa</span>
                <span className="font-code text-[#2d5986] text-sm">pH = {ph.toFixed(2)}</span>
              </div>
              <input type="range" min={0} max={14} step={0.05} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-full" />
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={() => setPh(aa.pk1)} className="px-2 py-1 text-[11px] rounded border border-[#dcd5c5] bg-white hover:bg-[#edf2f8] font-code">
                  pK₁ ({aa.pk1})
                </button>
                {aa.pkr !== undefined ? (
                  <button type="button" onClick={() => setPh(aa.pkr!)} className="px-2 py-1 text-[11px] rounded border border-[#dcd5c5] bg-white hover:bg-[#edf2f8] font-code">
                    pKR ({aa.pkr})
                  </button>
                ) : null}
                <button type="button" onClick={() => setPh(aa.pI)} className="px-2 py-1 text-[11px] rounded border border-[#126d5f] bg-[#ecf4f0] text-[#126d5f] font-semibold font-code">
                  pI ({aa.pI})
                </button>
                <button type="button" onClick={() => setPh(7.0)} className="px-2 py-1 text-[11px] rounded border border-[#dcd5c5] bg-white hover:bg-[#edf2f8] font-code">
                  Physiological (7.0)
                </button>
                <button type="button" onClick={() => setPh(aa.pk2)} className="px-2 py-1 text-[11px] rounded border border-[#dcd5c5] bg-white hover:bg-[#edf2f8] font-code">
                  pK₂ ({aa.pk2})
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#2d5986]">{aa.type} Side Chain</div>
                <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{aa.name}</h4>
              </div>
              <div className="text-right">
                <div className="text-[11px] uppercase text-[#50686d] font-bold">Avg Net Charge</div>
                <div className="font-code text-2xl font-bold text-[#126d5f]">
                  {avgCharge >= 0 ? '+' : ''}{avgCharge.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#edf2f8] border border-[#bfd2e6] p-3 text-xs space-y-1">
              <div className="font-bold text-[#16333a]">Isoelectric Point Formula:</div>
              <div className="font-code text-[#2d5986] font-semibold">pI = {aa.pIFormula}</div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#50686d]">Population Breakdown at pH {ph.toFixed(2)}</div>
              {aa.forms.map((form, idx) => (
                <div
                  key={form.label}
                  className={`rounded-lg p-2.5 border text-xs flex items-center justify-between gap-2 ${
                    idx === domIdx ? 'bg-[#ecf4f0] border-[#126d5f] font-semibold' : 'bg-[#faf7f0] border-[#e5dfd0]'
                  }`}
                >
                  <span className="font-code text-[11px] text-[#16333a]">{form.label}</span>
                  <span className="font-code font-bold shrink-0" style={{ color: colors[idx % colors.length] }}>
                    {(fracs[idx] * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Nonpolar', 'Polar', 'Acidic (−)', 'Basic (+)'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClsFilter(c)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                    clsFilter === c
                      ? 'bg-[#2d5986] text-white border-[#2d5986]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#edf2f8]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#50686d]">Sorted by Kyte–Doolittle hydropathy (+ = membrane/core, − = water-loving)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredAAs.map((a) => (
              <div key={a.code} className="rounded-lg border border-[#e2dccb] bg-[#faf7f0] p-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-md bg-[#16333a] text-white font-code font-bold text-sm flex items-center justify-center">
                      {a.code}
                    </span>
                    <div>
                      <div className="font-semibold text-sm text-[#16333a] leading-none">{a.name}</div>
                      <div className="text-[11px] text-[#50686d] font-code">{a.three} · {a.cls}</div>
                    </div>
                  </div>
                  <span
                    className={`font-code text-xs font-bold px-1.5 py-0.5 rounded ${
                      a.kd > 0 ? 'bg-[#fbf0e1] text-[#b85828]' : 'bg-[#edf2f8] text-[#2d5986]'
                    }`}
                  >
                    {a.kd > 0 ? `+${a.kd}` : a.kd}
                  </span>
                </div>
                <p className="text-[11px] text-[#50686d] leading-snug">{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
