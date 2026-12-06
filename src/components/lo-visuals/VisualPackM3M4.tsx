'use client';

import { useState } from 'react';

// ===== MODULE 3 VISUALS =====
function M3LO1() {
  return (
    <svg viewBox="0 0 540 142" className="w-full h-auto" role="img" aria-label="Water 4-way tetrahedral hydrogen bonding network">
      <text x="12" y="18" fill="#126d5f" fontSize="11.5" fontWeight="700">EACH H₂O FORMS UP TO 4 HYDROGEN BONDS (2 H-DONORS + 2 LONE-PAIR ACCEPTORS)</text>
      {/* Central water */}
      <g transform="translate(150,78)">
        {/* H-bonds to 4 neighbors */}
        <line x1="-22" y1="-20" x2="-68" y2="-40" stroke="#126d5f" strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="22" y1="-20" x2="68" y2="-40" stroke="#126d5f" strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="-26" y1="22" x2="-68" y2="42" stroke="#2d5986" strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="26" y1="22" x2="68" y2="42" stroke="#2d5986" strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="0" y1="0" x2="-24" y2="20" stroke="#16333a" strokeWidth="3.5" />
        <line x1="0" y1="0" x2="24" y2="20" stroke="#16333a" strokeWidth="3.5" />
        <circle cx="0" cy="0" r="15" fill="#b85828" />
        <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">O δ−</text>
        <circle cx="-26" cy="22" r="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
        <circle cx="26" cy="22" r="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
        <text x="-26" y="25.5" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">H</text>
        <text x="26" y="25.5" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">H</text>
        <text x="-94" y="-36" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">Acceptor 1</text>
        <text x="94" y="-36" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">Acceptor 2</text>
        <text x="-94" y="46" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">Donor 1</text>
        <text x="94" y="46" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">Donor 2</text>
      </g>
      <line x1="296" y1="24" x2="296" y2="132" stroke="#dcd5c5" strokeDasharray="4 3" />
      <g transform="translate(310,32)" fontSize="10.5">
        <rect width="218" height="44" rx="8" fill="#eaf0f7" stroke="#c4d5e8" />
        <text x="10" y="18" fill="#2d5986" fontWeight="700">Ice (4.0 H-bonds/H₂O)</text>
        <text x="10" y="34" fill="#16333a">Open rigid lattice → LESS dense (floats!)</text>
        <rect y="54" width="218" height="44" rx="8" fill="#ecf4f0" stroke="#b8d8cc" />
        <text x="10" y="72" fill="#126d5f" fontWeight="700">Liquid Water (~3.4 flickering H-bonds)</text>
        <text x="10" y="88" fill="#16333a">High boiling point &amp; heat capacity</text>
      </g>
    </svg>
  );
}

function M3LO2() {
  const [ph, setPh] = useState(7);
  const label = ph <= 2 ? 'Stomach acid (10⁻² M H⁺)' : ph <= 5 ? 'Vinegar / Acetic buffer' : ph === 7 ? 'Pure neutral water (10⁻⁷ M)' : ph <= 8 ? 'Human blood (pH 7.4)' : 'Strong base / Household cleaner';
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <label className="flex items-center gap-2 font-semibold text-[#50686d]">
          Slide pH to feel the 10× logarithmic jump:
          <input type="range" min={1} max={13} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-40" />
        </label>
        <span className="font-code font-bold text-[#126d5f]">pH {ph} → [H⁺] = 10⁻{ph} M</span>
      </div>
      <div className="h-3.5 rounded-full bg-gradient-to-r from-[#b85828] via-[#126d5f] to-[#2d5986] relative">
        <div className="w-4 h-4 rounded-full bg-white border-2 border-[#16333a] absolute -top-0.5 transition-all" style={{ left: `calc(${((ph - 1) / 12) * 100}% - 8px)` }} />
      </div>
      <div className="flex justify-between text-[11px] text-[#50686d]">
        <span>pH 1 (Acidic · H⁺ donor wins)</span>
        <strong className="text-[#16333a]">{label}</strong>
        <span>pH 13 (Basic · OH⁻ wins)</span>
      </div>
    </div>
  );
}

function M3LO3() {
  return (
    <svg viewBox="0 0 540 122" className="w-full h-auto" role="img" aria-label="Blood bicarbonate buffer vs intracellular phosphate buffer">
      <rect x="8" y="10" width="256" height="102" rx="10" fill="#fbe9e4" fillOpacity="0.6" stroke="#e4b6a7" />
      <text x="136" y="30" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="700">BLOOD PLASMA: BICARBONATE (2022 Q35)</text>
      <text x="136" y="54" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">CO₂(gas) + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</text>
      <text x="136" y="76" textAnchor="middle" fill="#50686d" fontSize="10.5">pKa = 6.1, yet buffers pH 7.4 brilliantly because</text>
      <text x="136" y="92" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">LUNGS exhale CO₂ (open buffer system!)</text>

      <rect x="276" y="10" width="256" height="102" rx="10" fill="#ecf4f0" fillOpacity="0.7" stroke="#b8d8cc" />
      <text x="404" y="30" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">INSIDE CELLS &amp; LAB: PHOSPHATE (2025 Q10)</text>
      <text x="404" y="54" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻</text>
      <text x="404" y="76" textAnchor="middle" fill="#50686d" fontSize="10.5">pK₂ = 7.20 sits right next to pH 7.4!</text>
      <text x="404" y="92" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Peak buffering range: pH 6.2 – 8.2 (pKa ± 1)</text>
    </svg>
  );
}

function M3LO4() {
  const [shift, setShift] = useState(0); // -0.02 to +0.02
  const ha = 0.1 - shift;
  const a = 0.1 + shift;
  const ph = 4.76 + Math.log10(a / ha);
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d]">Perturb an Acetate buffer (0.10 M HA / 0.10 M A⁻, pKa 4.76):</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setShift(-0.02)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${shift < 0 ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>+20 mM HCl (2024 Q46)</button>
          <button type="button" onClick={() => setShift(0)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${shift === 0 ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>50/50 Start</button>
          <button type="button" onClick={() => setShift(0.02)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${shift > 0 ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>+20 mM NaOH</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-[#fbe9e4] p-2">
          <div className="font-bold text-[#9b3a24]">Weak Acid [HA]</div>
          <div className="font-code text-base font-bold text-[#16333a]">{ha.toFixed(2)} M</div>
        </div>
        <div className="rounded-lg bg-[#eaf0f7] p-2">
          <div className="font-bold text-[#2d5986]">Resultant pH</div>
          <div className="font-code text-base font-bold text-[#16333a]">{ph.toFixed(2)}</div>
        </div>
        <div className="rounded-lg bg-[#ecf4f0] p-2">
          <div className="font-bold text-[#126d5f]">Base [A⁻]</div>
          <div className="font-code text-base font-bold text-[#16333a]">{a.toFixed(2)} M</div>
        </div>
      </div>
    </div>
  );
}

function M3LO5() {
  return (
    <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="U-tube osmosis 0.1 M sucrose vs 0.1 M NaCl">
      <text x="12" y="18" fill="#126d5f" fontSize="11.5" fontWeight="700">OSMOSIS FOLLOWS TOTAL PARTICLES (OSMOLARITY = i × M) — 2025 Q7!</text>
      {/* Left beaker */}
      <rect x="20" y="34" width="165" height="86" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
      <text x="102" y="54" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">LEFT: 0.10 M Sucrose</text>
      <text x="102" y="72" textAnchor="middle" fill="#16333a" fontSize="10.5">i = 1 → 0.10 Osm</text>
      <text x="102" y="90" textAnchor="middle" fill="#50686d" fontSize="10">Water level FALLS ↓</text>

      {/* Semipermeable membrane + animated water arrow */}
      <line x1="258" y1="30" x2="258" y2="124" stroke="#b85828" strokeWidth="3" strokeDasharray="5 4" />
      <line x1="192" y1="76" x2="322" y2="76" stroke="#126d5f" strokeWidth="3.5" className="bioc-flow" />
      <polygon points="322,70 334,76 322,82" fill="#126d5f" />
      <text x="258" y="64" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">H₂O flows L → R</text>
      <text x="258" y="102" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Only water crosses!</text>

      {/* Right beaker */}
      <rect x="342" y="24" width="182" height="96" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.2" />
      <text x="433" y="46" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">RIGHT: 0.10 M NaCl</text>
      <text x="433" y="65" textAnchor="middle" fill="#16333a" fontSize="10.5">Splits into Na⁺ + Cl⁻ (i = 2)</text>
      <text x="433" y="83" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">0.20 Osm (2× Particles!)</text>
      <text x="433" y="102" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Right column RISES ↑</text>
    </svg>
  );
}

function M3LO6() {
  const [ph, setPh] = useState(5.0);
  const cooh = ph > 1.8 ? -1 : 0;
  const imid = ph < 6.0 ? 1 : 0;
  const nh3 = ph < 9.2 ? 1 : 0;
  const net = cooh + imid + nh3;
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <label className="flex items-center gap-2 font-semibold text-[#50686d]">
          Slide pH across Histidine (pK₁=1.8, pK_R=6.0, pK₂=9.2):
          <input type="range" min={1} max={11} step={0.5} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-36" />
        </label>
        <span className="font-code font-bold text-[#b85828]">pH {ph.toFixed(1)} → Net Charge = {net > 0 ? `+${net}` : net}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className={`p-2 rounded-lg border ${cooh < 0 ? 'bg-[#fbe9e4] border-[#e4b6a7]' : 'bg-white border-[#dcd5c5]'}`}>
          <div className="text-[10px] text-[#50686d]">α-Carboxyl (1.8)</div>
          <div className="font-code font-bold text-[#16333a]">{cooh < 0 ? '–COO⁻ (−1)' : '–COOH (0)'}</div>
        </div>
        <div className={`p-2 rounded-lg border ${imid > 0 ? 'bg-[#ecf4f0] border-[#b8d8cc]' : 'bg-white border-[#dcd5c5]'}`}>
          <div className="text-[10px] text-[#50686d]">Imidazole R (6.0)</div>
          <div className="font-code font-bold text-[#16333a]">{imid > 0 ? 'Imid-H⁺ (+1)' : 'Imid (0)'}</div>
        </div>
        <div className={`p-2 rounded-lg border ${nh3 > 0 ? 'bg-[#eaf0f7] border-[#c4d5e8]' : 'bg-white border-[#dcd5c5]'}`}>
          <div className="text-[10px] text-[#50686d]">α-Amino (9.2)</div>
          <div className="font-code font-bold text-[#16333a]">{nh3 > 0 ? '–NH₃⁺ (+1)' : '–NH₂ (0)'}</div>
        </div>
      </div>
    </div>
  );
}

function M3LO7() {
  return (
    <svg viewBox="0 0 540 118" className="w-full h-auto" role="img" aria-label="Hydrophobic effect entropy release and condensation vs hydrolysis">
      <rect x="8" y="10" width="256" height="98" rx="10" fill="#eaf0f7" fillOpacity="0.65" stroke="#c4d5e8" />
      <text x="136" y="28" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">1. HYDROPHOBIC EFFECT (+ΔS WATER!)</text>
      <circle cx="66" cy="64" r="14" fill="#b85828" fillOpacity="0.8" />
      <circle cx="102" cy="64" r="14" fill="#b85828" fillOpacity="0.8" />
      <text x="134" y="68" fill="#16333a" fontSize="14" fontWeight="700">→</text>
      <ellipse cx="192" cy="64" rx="28" ry="18" fill="#b85828" />
      <text x="192" y="68" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">Clustered</text>
      <text x="136" y="98" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="600">Frees trapped water cages → Huge +ΔS!</text>

      <rect x="276" y="10" width="256" height="98" rx="10" fill="#ecf4f0" fillOpacity="0.65" stroke="#b8d8cc" />
      <text x="404" y="28" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">2. WATER AS REACTANT (BUILD vs BREAK)</text>
      <text x="404" y="54" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">Monomers ──(−H₂O Condensation)──▶ Polymer</text>
      <text x="404" y="78" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Polymer ──(+H₂O Hydrolysis)──▶ Monomers</text>
      <text x="404" y="98" textAnchor="middle" fill="#50686d" fontSize="10">Peptide, glycosidic &amp; ester bonds all follow this!</text>
    </svg>
  );
}

// ===== MODULE 4 VISUALS =====
function M4LO1() {
  return (
    <svg viewBox="0 0 540 130" className="w-full h-auto" role="img" aria-label="Alpha amino acid zwitterion anatomy">
      <text x="12" y="18" fill="#2d5986" fontSize="11.5" fontWeight="700">ZWITTERION AT pH 7: BOTH PROTON DONOR (–NH₃⁺) &amp; ACCEPTOR (–COO⁻) — 2024 Q1 &amp; Q5!</text>
      <g transform="translate(270,74)">
        <line x1="-88" y1="0" x2="88" y2="0" stroke="#16333a" strokeWidth="3.5" />
        <line x1="0" y1="-42" x2="0" y2="38" stroke="#16333a" strokeWidth="3.5" />
        {/* C-alpha */}
        <circle cx="0" cy="0" r="16" fill="#16333a" />
        <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Cα</text>
        {/* Left NH3+ */}
        <rect x="-195" y="-18" width="110" height="36" rx="8" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
        <text x="-140" y="5" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">⁺H₃N (Donor)</text>
        {/* Right COO- */}
        <rect x="85" y="-18" width="118" height="36" rx="8" fill="#fbe9e4" stroke="#b85828" strokeWidth="2" />
        <text x="144" y="5" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">COO⁻ (Acceptor)</text>
        {/* Top H */}
        <circle cx="0" cy="-42" r="11" fill="#faf7f0" stroke="#50686d" strokeWidth="1.5" />
        <text x="0" y="-38" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">H</text>
        {/* Bottom R */}
        <rect x="-64" y="28" width="128" height="24" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
        <text x="0" y="44" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">R Side Chain (Unique!)</text>
      </g>
    </svg>
  );
}

function M4LO2() {
  const [fam, setFam] = useState<'np' | 'arom' | 'pol' | 'acid' | 'base'>('acid');
  const groups = {
    np: { lbl: 'Nonpolar Hydrophobic', list: 'G, A, V, L, I, M, P', tip: 'Bury inside globular cores & transmembrane helices! Gly = achiral; Pro = rigid ring kink; Ile & Thr = 2 chiral centers!', col: '#b85828' },
    arom: { lbl: 'Aromatic Rings', list: 'F (Phe), Y (Tyr), W (Trp)', tip: 'Absorb UV at 280 nm! PKU (2025 Q31): unable to convert Phe → Tyr!', col: '#7c4b3a' },
    pol: { lbl: 'Polar Uncharged', list: 'S, T, C, N, Q', tip: 'Form H-bonds on protein surfaces. Ser/Thr = O-linked sugars; Asn = N-linked sugars; Cys = covalent S–S disulfide bridges!', col: '#126d5f' },
    acid: { lbl: 'Acidic (−1 at pH 7)', list: 'D (Asp), E (Glu)', tip: 'Negatively charged! D416G mutation (2020 Q1) → reduced negative charge. Glu pI = 3.22!', col: '#9b3a24' },
    base: { lbl: 'Basic (+1 at pH 7)', list: 'K (Lys), R (Arg), H (His)', tip: 'Positively charged (His pK_R=6.0 buffers physiological pH!). R190S mutation (2021 Q16) → reduced positive charge!', col: '#2d5986' },
  }[fam];
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {(['np', 'arom', 'pol', 'acid', 'base'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setFam(k)} className={`px-2.5 py-1 rounded-md text-xs font-bold border cursor-pointer ${fam === k ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            {k === 'np' ? 'Nonpolar' : k === 'arom' ? 'Aromatic' : k === 'pol' ? 'Polar (0)' : k === 'acid' ? 'Acidic (−)' : 'Basic (+)'}
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-white border-l-4 p-3 text-xs space-y-1" style={{ borderLeftColor: groups.col }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong style={{ color: groups.col }}>{groups.lbl}</strong>
          <span className="font-code font-bold text-[#16333a]">{groups.list}</span>
        </div>
        <div className="text-[#2c464c] leading-relaxed">{groups.tip}</div>
      </div>
    </div>
  );
}

function M4LO3() {
  return (
    <svg viewBox="0 0 540 124" className="w-full h-auto" role="img" aria-label="CORN rule for L vs D amino acids">
      <text x="12" y="18" fill="#2d5986" fontSize="11.5" fontWeight="700">THE CORN RULE (LOOK DOWN Cα → H): CLOCKWISE = L-ISOMER (ALL PROTEINS!)</text>
      {/* Left: L-isomer */}
      <g transform="translate(135,76)">
        <circle cx="0" cy="0" r="34" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
        <text x="0" y="-20" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">CO</text>
        <text x="24" y="14" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">R</text>
        <text x="-24" y="14" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">N</text>
        <text x="0" y="5" textAnchor="middle" fill="#126d5f" fontSize="16" fontWeight="700">↻</text>
        <text x="0" y="46" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">L-Amino Acid (Clockwise CORN)</text>
      </g>
      <line x1="270" y1="26" x2="270" y2="118" stroke="#b85828" strokeWidth="2" strokeDasharray="5 4" />
      <text x="270" y="74" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">MIRROR</text>
      {/* Right: D-isomer */}
      <g transform="translate(405,76)">
        <circle cx="0" cy="0" r="34" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
        <text x="0" y="-20" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">CO</text>
        <text x="-24" y="14" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">R</text>
        <text x="24" y="14" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">N</text>
        <text x="0" y="5" textAnchor="middle" fill="#b85828" fontSize="16" fontWeight="700">↺</text>
        <text x="0" y="46" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">D-Isomer (2024 Q2: D-Serine in brain!)</text>
      </g>
    </svg>
  );
}

export function renderM3M4Visual(loId: string) {
  switch (loId) {
    case 'm3-lo1': return <M3LO1 />;
    case 'm3-lo2': return <M3LO2 />;
    case 'm3-lo3': return <M3LO3 />;
    case 'm3-lo4': return <M3LO4 />;
    case 'm3-lo5': return <M3LO5 />;
    case 'm3-lo6': return <M3LO6 />;
    case 'm3-lo7': return <M3LO7 />;
    case 'm4-lo1': return <M4LO1 />;
    case 'm4-lo2': return <M4LO2 />;
    case 'm4-lo3': return <M4LO3 />;
    default: return null;
  }
}
