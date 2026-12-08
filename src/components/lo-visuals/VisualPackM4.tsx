'use client';

import { useState } from 'react';

// ============================================================================
// LO 4.1: Interactive Alpha vs Beta/Gamma Amino Acid & Live Zwitterion pH Switch
// ============================================================================
function M4LO1() {
  const [tab, setTab] = useState<'zwit' | 'pos' | 'mod'>('zwit');
  const [phState, setPhState] = useState<'low' | 'mid' | 'high'>('mid');

  const zwitMeta = {
    low: { ph: 'pH 1 (Acidic)', nh: '⁺H₃N', coo: 'COOH', net: '+1 (Cation)', nhCol: '#2d5986', cooCol: '#50686d', note: 'Flooded with H⁺ → BOTH groups stay protonated! Net charge = +1.' },
    mid: { ph: 'pH 7 (Zwitterion!)', nh: '⁺H₃N', coo: 'COO⁻', net: '0 (Amphoteric!)', nhCol: '#2d5986', cooCol: '#b85828', note: '2024 Q5: Has BOTH –NH₃⁺ (proton donor) AND –COO⁻ (proton acceptor) → net charge = 0!' },
    high: { ph: 'pH 12 (Basic)', nh: 'H₂N', coo: 'COO⁻', net: '−1 (Anion)', nhCol: '#50686d', cooCol: '#b85828', note: 'OH⁻ strips H⁺ from BOTH groups → deprotonated –NH₂ and –COO⁻! Net charge = −1.' },
  }[phState];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['zwit', '1. Zwitterion pH Flip (2024 Q5)'],
            ['pos', '2. α vs. β vs. γ Position (2024 Q1)'],
            ['mod', '3. 4-Hyp Post-Translational (2025 Q32)'],
          ].map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id as typeof tab)}
              className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer ${
                tab === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {tab === 'zwit' ? (
          <div className="flex gap-1">
            {(['low', 'mid', 'high'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPhState(p)}
                className={`px-2 py-1 rounded font-code font-bold border cursor-pointer ${
                  phState === p ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                {p === 'low' ? 'pH 1' : p === 'mid' ? 'pH 7' : 'pH 12'}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {tab === 'zwit' ? (
        <div className="space-y-2">
          <svg viewBox="0 0 600 144" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive amino acid zwitterion across pH 1, 7, and 12">
            <g transform="translate(300,72)">
              <line x1="-102" y1="0" x2="102" y2="0" stroke="#16333a" strokeWidth="3.2" />
              <line x1="0" y1="-44" x2="0" y2="42" stroke="#16333a" strokeWidth="3.2" />

              {/* Left Amino Group */}
              <rect x="-228" y="-22" width="128" height="44" rx="10" fill={phState === 'high' ? '#faf7f0' : '#eaf0f7'} stroke={zwitMeta.nhCol} strokeWidth="2.2" />
              <text x="-164" y="4" textAnchor="middle" fill={zwitMeta.nhCol} fontSize="15" fontWeight="800">{zwitMeta.nh}</text>
              <text x="-164" y="18" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">
                {phState === 'high' ? '0 (Base)' : '+1 (Donor)'}
              </text>

              {/* Right Carboxyl Group */}
              <rect x="100" y="-22" width="134" height="44" rx="10" fill={phState === 'low' ? '#faf7f0' : '#fbe9e4'} stroke={zwitMeta.cooCol} strokeWidth="2.2" />
              <text x="167" y="4" textAnchor="middle" fill={zwitMeta.cooCol} fontSize="15" fontWeight="800">{zwitMeta.coo}</text>
              <text x="167" y="18" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">
                {phState === 'low' ? '0 (Protonated)' : '−1 (Acceptor)'}
              </text>

              {/* Central C-alpha */}
              <circle cx="0" cy="0" r="19" fill="#16333a" />
              <text x="0" y="5" textAnchor="middle" fill="white" fontSize="13" fontWeight="800">Cα</text>

              {/* Top H */}
              <circle cx="0" cy="-48" r="12" fill="#fffefa" stroke="#50686d" strokeWidth="1.8" />
              <text x="0" y="-44" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">H</text>

              {/* Bottom R */}
              <rect x="-78" y="34" width="156" height="28" rx="8" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
              <text x="0" y="52" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">R Side Chain (Unique)</text>
            </g>
            <rect x="12" y="8" width="160" height="24" rx="12" fill="#ecf4f0" stroke="#126d5f" />
            <text x="92" y="24" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">{zwitMeta.ph}</text>
            <rect x="444" y="8" width="144" height="24" rx="12" fill="#16333a" />
            <text x="516" y="24" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">Net: {zwitMeta.net}</text>
          </svg>
          <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-xs text-[#16333a]">
            {zwitMeta.note}
          </div>
        </div>
      ) : tab === 'pos' ? (
        <svg viewBox="0 0 600 138" className="w-full min-w-[460px] h-auto" role="img" aria-label="Comparing alpha, beta, and gamma amino acids">
          {[
            { title: 'α-Amino Acid (All Proteins!)', sub: '–NH₂ directly on Cα (carbon #1 from COOH)', pos: 0, col: '#126d5f', bg: '#ecf4f0', y: 12 },
            { title: 'β-Alanine (NOT α!)', sub: '–NH₂ sits 2 carbons away on Cβ', pos: 1, col: '#b85828', bg: '#fbf0e1', y: 54 },
            { title: 'GABA (γ-Amino Acid · Brain!)', sub: '–NH₂ sits 3 carbons away on Cγ', pos: 2, col: '#2d5986', bg: '#eaf0f7', y: 96 },
          ].map((row) => (
            <g key={row.title} transform={`translate(10,${row.y})`}>
              <rect width="580" height="34" rx="8" fill={row.bg} stroke={row.col} strokeWidth="1.4" />
              <text x="12" y="15" fill={row.col} fontSize="11.5" fontWeight="700">{row.title}</text>
              <text x="12" y="28" fill="#50686d" fontSize="10">{row.sub}</text>
              {/* Chain Cγ - Cβ - Cα - COOH */}
              <line x1="330" y1="17" x2="500" y2="17" stroke="#16333a" strokeWidth="2.4" />
              {[
                { lbl: 'Cγ', x: 342, idx: 2 },
                { lbl: 'Cβ', x: 402, idx: 1 },
                { lbl: 'Cα', x: 462, idx: 0 },
              ].map((c) => (
                <g key={c.lbl}>
                  <circle cx={c.x} cy="17" r="12" fill={row.pos === c.idx ? row.col : '#fffefa'} stroke={row.col} strokeWidth="1.8" />
                  <text x={c.x} y="21" textAnchor="middle" fill={row.pos === c.idx ? 'white' : '#16333a'} fontSize="10.5" fontWeight="700">
                    {row.pos === c.idx ? 'NH₂' : c.lbl}
                  </text>
                </g>
              ))}
              <rect x="506" y="5" width="62" height="24" rx="6" fill="#16333a" />
              <text x="537" y="21" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">COOH</text>
            </g>
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 600 118" className="w-full min-w-[460px] h-auto" role="img" aria-label="Post-translational hydroxylation of proline to 4-hydroxyproline">
          <rect x="12" y="16" width="166" height="84" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
          <text x="95" y="42" textAnchor="middle" fill="#2d5986" fontSize="12.5" fontWeight="700">1. Ribosome Builds</text>
          <text x="95" y="62" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="800">Proline (Pro)</text>
          <text x="95" y="82" textAnchor="middle" fill="#50686d" fontSize="10.5">Encoded by mRNA codon</text>

          <line x1="184" y1="58" x2="294" y2="58" stroke="#126d5f" strokeWidth="3" className="bioc-flow" />
          <rect x="192" y="26" width="96" height="24" rx="12" fill="#fbf0e1" stroke="#b85828" />
          <text x="240" y="42" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">+ Vitamin C!</text>
          <text x="240" y="76" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Post-Translational</text>

          <rect x="302" y="16" width="286" height="84" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="445" y="42" textAnchor="middle" fill="#126d5f" fontSize="12.5" fontWeight="700">2. Collagen 4-Hydroxyproline (4-Hyp)</text>
          <text x="445" y="64" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Added –OH locks triple-helix H-bonds!</text>
          <text x="445" y="84" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">No Vit C → weak collagen → Scurvy! (2025 Q32)</text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 4.2: Live pH Titration Net-Charge Simulator (Glu, His, Lys) + Weird 1-Letter Codes
// ============================================================================
function M4LO2() {
  const [aa, setAa] = useState<'glu' | 'his' | 'lys'>('glu');
  const [ph, setPh] = useState(3.2);

  const PROFILES = {
    glu: {
      name: 'Glutamate (E · Acidic)',
      pks: [2.19, 4.25, 9.67],
      pi: 3.22,
      piFormula: '(2.19 + 4.25) / 2 = 3.22',
      charges: (p: number) => {
        const c1 = -1 / (1 + Math.pow(10, 2.19 - p));
        const cR = -1 / (1 + Math.pow(10, 4.25 - p));
        const c2 = +1 / (1 + Math.pow(10, p - 9.67));
        return c1 + cR + c2;
      },
      exam: '2025 Q22 & 2024 Q11: Average the 2 LOWEST pKas! Drag pH to 4.25 → charge = −0.5 (2023 Q11)!',
    },
    his: {
      name: 'Histidine (H · Buffer)',
      pks: [1.82, 6.0, 9.17],
      pi: 7.59,
      piFormula: '(6.00 + 9.17) / 2 = 7.59',
      charges: (p: number) => {
        const c1 = -1 / (1 + Math.pow(10, 1.82 - p));
        const cR = +1 / (1 + Math.pow(10, p - 6.0));
        const c2 = +1 / (1 + Math.pow(10, p - 9.17));
        return c1 + cR + c2;
      },
      exam: '2019 Q39: Drag pH to 5.0 (< 6.0) → Histidine flips to +1! At pH 7.0 (> 6.0), it is ~0!',
    },
    lys: {
      name: 'Lysine (K · Basic)',
      pks: [2.18, 8.95, 10.53],
      pi: 9.74,
      piFormula: '(8.95 + 10.53) / 2 = 9.74',
      charges: (p: number) => {
        const c1 = -1 / (1 + Math.pow(10, 2.18 - p));
        const c2 = +1 / (1 + Math.pow(10, p - 8.95));
        const cR = +1 / (1 + Math.pow(10, p - 10.53));
        return c1 + c2 + cR;
      },
      exam: '2022 Q10: Average the 2 HIGHEST pKas! At pH 6–7, Lysine carries +1 (above pH 10.5 → neutral!).',
    },
  };

  const cur = PROFILES[aa];
  const net = cur.charges(ph);
  const netFmt = `${net > 0.04 ? '+' : ''}${net.toFixed(2)}`;

  // Generate SVG titration curve points (pH 0..14 → x 42..532, charge +2..-2 → y 22..126)
  const xForPh = (v: number) => 42 + (v / 14) * 490;
  const yForQ = (q: number) => 74 - q * 24;
  const curvePts = Array.from({ length: 71 }, (_, i) => {
    const p = i * 0.2;
    return `${xForPh(p).toFixed(1)},${yForQ(cur.charges(p)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(['glu', 'his', 'lys'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => { setAa(k); setPh(PROFILES[k].pi); }}
              className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
                aa === k ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {PROFILES[k].name}
            </button>
          ))}
        </div>
        <span className="font-code font-bold text-[#126d5f] bg-white px-2.5 py-1 rounded border border-[#dcd5c5]">
          pI = {cur.piFormula}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="flex items-center gap-2 font-semibold text-[#16333a] flex-1 min-w-[200px]">
          <span>Drag pH:</span>
          <input type="range" min={0.5} max={13.5} step={0.05} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="flex-1" />
        </label>
        <span className="font-code font-bold px-2.5 py-1 rounded bg-[#16333a] text-white">
          pH {ph.toFixed(2)} → Net Charge = {netFmt}
        </span>
      </div>

      <svg viewBox="0 0 560 150" className="w-full min-w-[440px] h-auto" role="img" aria-label={`Interactive net charge vs pH curve for ${cur.name}`}>
        {/* Zero charge dashed baseline */}
        <line x1="42" y1={yForQ(0)} x2="532" y2={yForQ(0)} stroke="#126d5f" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="10" y={yForQ(2) + 4} fill="#2d5986" fontSize="10.5" fontWeight="700">+2</text>
        <text x="10" y={yForQ(1) + 4} fill="#2d5986" fontSize="10.5" fontWeight="700">+1</text>
        <text x="16" y={yForQ(0) + 4} fill="#126d5f" fontSize="11" fontWeight="800">0</text>
        <text x="10" y={yForQ(-1) + 4} fill="#9b3a24" fontSize="10.5" fontWeight="700">−1</text>
        <text x="10" y={yForQ(-2) + 4} fill="#9b3a24" fontSize="10.5" fontWeight="700">−2</text>

        {/* pKa vertical guide ticks */}
        {cur.pks.map((pk, idx) => (
          <g key={pk}>
            <line x1={xForPh(pk)} y1="18" x2={xForPh(pk)} y2="128" stroke="#dcd5c5" strokeWidth="1.4" strokeDasharray="3 3" />
            <text x={xForPh(pk)} y="142" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">
              pK{idx === 0 ? '₁' : idx === 1 ? (aa === 'lys' ? '₂' : 'R') : (aa === 'lys' ? 'R' : '₂')}={pk}
            </text>
          </g>
        ))}

        {/* pI marker star */}
        <circle cx={xForPh(cur.pi)} cy={yForQ(0)} r="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.2" />
        <text x={xForPh(cur.pi)} y={yForQ(0) - 11} textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="800">
          pI {cur.pi}
        </text>

        {/* Smooth charge curve */}
        <polyline points={curvePts} fill="none" stroke="#16333a" strokeWidth="2.8" />

        {/* Live draggable dot */}
        <line x1={xForPh(ph)} y1="18" x2={xForPh(ph)} y2="128" stroke="#b85828" strokeWidth="1.5" />
        <circle cx={xForPh(ph)} cy={yForQ(net)} r="7.5" fill="#b85828" stroke="white" strokeWidth="2" />
      </svg>

      <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] px-3 py-2 text-xs text-[#16333a]">
        <strong className="text-[#b85828]">Past-Paper Link:</strong> {cur.exam}
      </div>
    </div>
  );
}

// ============================================================================
// LO 4.3: Interactive L vs D Mirror Flip (Fischer Cross + H-in-front CORN Clock)
// ============================================================================
function M4LO3() {
  const [iso, setIso] = useState<'L' | 'D' | 'Gly'>('L');

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setIso('L')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${iso === 'L' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            L-Amino Acid (All Proteins ✓)
          </button>
          <button type="button" onClick={() => setIso('D')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${iso === 'D' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            D-Serine (Brain Exception · 2024 Q2!)
          </button>
          <button type="button" onClick={() => setIso('Gly')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${iso === 'Gly' ? 'bg-[#6b3fa0] text-white border-[#6b3fa0]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Glycine (Achiral · 2024 Q7!)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 600 172" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive L vs D amino acid Fischer projection and CORN rule">
        {/* Left panel: Fischer Projection */}
        <rect x="8" y="8" width="280" height="156" rx="12" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
        <text x="148" y="26" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">
          1. FISCHER PROJECTION (L = LEFT!)
        </text>
        <g transform="translate(148,100)">
          <line x1="0" y1="-38" x2="0" y2="36" stroke="#16333a" strokeWidth="2.8" />
          <line x1="-56" y1="0" x2="56" y2="0" stroke="#16333a" strokeWidth="2.8" />
          <circle cx="0" cy="0" r="13" fill="#16333a" />
          <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Cα</text>
          <text x="0" y="-45" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">COOH</text>
          <text x="0" y="53" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">
            {iso === 'Gly' ? 'H (Same as right!)' : iso === 'D' ? 'CH₂OH (Ser)' : 'R (Side Chain)'}
          </text>
          {/* Left arm */}
          <rect x="-118" y="-14" width="60" height="28" rx="7" fill={iso === 'L' ? '#ecf4f0' : '#faf7f0'} stroke={iso === 'L' ? '#126d5f' : '#50686d'} strokeWidth="2" />
          <text x="-88" y="4" textAnchor="middle" fill={iso === 'L' ? '#126d5f' : '#16333a'} fontSize="12" fontWeight="800">
            {iso === 'D' ? 'H' : 'H₂N'}
          </text>
          {/* Right arm */}
          <rect x="58" y="-14" width="60" height="28" rx="7" fill={iso === 'D' ? '#fbf0e1' : '#faf7f0'} stroke={iso === 'D' ? '#b85828' : '#50686d'} strokeWidth="2" />
          <text x="88" y="4" textAnchor="middle" fill={iso === 'D' ? '#b85828' : '#16333a'} fontSize="12" fontWeight="800">
            {iso === 'D' ? 'NH₂' : 'H'}
          </text>
        </g>

        {/* Right panel: 3D CORN Rule (H pointing TOWARD YOU vs AWAY) */}
        <rect x="306" y="8" width="286" height="156" rx="12" fill={iso === 'L' ? '#ecf4f0' : iso === 'D' ? '#fbf0e1' : '#f3ecfa'} stroke={iso === 'L' ? '#126d5f' : iso === 'D' ? '#b85828' : '#6b3fa0'} strokeWidth="1.6" />
        <text x="449" y="26" textAnchor="middle" fill={iso === 'L' ? '#126d5f' : iso === 'D' ? '#b85828' : '#6b3fa0'} fontSize="11.5" fontWeight="700">
          2. 3D CORN CLOCK (H IN FRONT → EYE)
        </text>
        {iso === 'Gly' ? (
          <g>
            <text x="449" y="76" textAnchor="middle" fill="#6b3fa0" fontSize="14" fontWeight="800">NO L or D Isomer!</text>
            <text x="449" y="100" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="600">Two identical –H atoms attach to Cα</text>
            <text x="449" y="120" textAnchor="middle" fill="#50686d" fontSize="11">Mirror image superimposes identically (Achiral!)</text>
          </g>
        ) : (
          <g transform="translate(449,92)">
            <circle cx="0" cy="0" r="38" fill="#fffefa" stroke={iso === 'L' ? '#126d5f' : '#b85828'} strokeWidth="2.2" />
            <text x="0" y="-22" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">CO</text>
            <text x={iso === 'L' ? 27 : -27} y="16" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">R</text>
            <text x={iso === 'L' ? -27 : 27} y="16" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="800">N</text>
            <text x="0" y="7" textAnchor="middle" fill={iso === 'L' ? '#126d5f' : '#b85828'} fontSize="20" fontWeight="800">
              {iso === 'L' ? '↻' : '↺'}
            </text>
            <text x="0" y="58" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
              {iso === 'L' ? 'H front → CW = L (H back → CCW = L!)' : 'H front → CCW = D (H back → CW = D!)'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function renderM4Visual(loId: string) {
  switch (loId) {
    case 'm4-lo1': return <M4LO1 />;
    case 'm4-lo2': return <M4LO2 />;
    case 'm4-lo3': return <M4LO3 />;
    default: return null;
  }
}
