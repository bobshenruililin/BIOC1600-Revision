'use client';

import { useState } from 'react';

function M5LO1() {
  return (
    <svg viewBox="0 0 540 112" className="w-full h-auto" role="img" aria-label="Four levels of protein structure from primary to quaternary">
      {[
        { lvl: '1° Primary', sub: 'AA Sequence (Peptide)', x: 8, col: '#126d5f', icon: '●—●—●—●' },
        { lvl: '2° Secondary', sub: 'α-Helix / β-Sheet (H-bond)', x: 142, col: '#2d5986', icon: '∿∿∿ / ⇄' },
        { lvl: '3° Tertiary', sub: 'Full 3D Fold (1 chain)', x: 276, col: '#b85828', icon: '◎ Globule' },
        { lvl: '4° Quaternary', sub: 'Multi-Subunit (2021 Q27)', x: 410, col: '#4a6b39', icon: '⬡⬡ (Hb α₂β₂)' },
      ].map((s, i) => (
        <g key={s.lvl} transform={`translate(${s.x},14)`}>
          <rect width="122" height="84" rx="10" fill="#fffefa" stroke={s.col} strokeWidth="2" />
          <text x="61" y="24" textAnchor="middle" fill={s.col} fontSize="11.5" fontWeight="700">{s.lvl}</text>
          <text x="61" y="52" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="700">{s.icon}</text>
          <text x="61" y="74" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="600">{s.sub}</text>
          {i < 3 ? <text x="128" y="48" fill="#50686d" fontSize="14" fontWeight="700">→</text> : null}
        </g>
      ))}
    </svg>
  );
}

function M5LO2() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Resonance-stabilized planar trans peptide bond">
      <text x="12" y="18" fill="#2d5986" fontSize="11.5" fontWeight="700">RESONANCE LOCKS 6 ATOMS INTO ONE FLAT TRANS PLANE (EXCEPT ~10% CIS PROLINE!)</text>
      <rect x="64" y="30" width="268" height="66" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" strokeDasharray="5 3" />
      <text x="86" y="68" fill="#16333a" fontSize="12" fontWeight="700">Cα₁</text>
      <line x1="110" y1="64" x2="146" y2="64" stroke="#16333a" strokeWidth="3" />
      <text x="152" y="68" fill="#16333a" fontSize="12" fontWeight="700">C′</text>
      <line x1="158" y1="53" x2="158" y2="38" stroke="#b85828" strokeWidth="2.5" />
      <text x="154" y="34" fill="#b85828" fontSize="11.5" fontWeight="700">O</text>
      <line x1="168" y1="62" x2="226" y2="62" stroke="#b85828" strokeWidth="3.5" />
      <line x1="168" y1="67" x2="226" y2="67" stroke="#b85828" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="197" y="54" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">40% π (ω=180°)</text>
      <text x="232" y="68" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
      <line x1="238" y1="72" x2="238" y2="86" stroke="#2d5986" strokeWidth="2.5" />
      <text x="234" y="94" fill="#2d5986" fontSize="11" fontWeight="700">H</text>
      <line x1="246" y1="64" x2="284" y2="64" stroke="#16333a" strokeWidth="3" />
      <text x="288" y="68" fill="#16333a" fontSize="12" fontWeight="700">Cα₂</text>
      <rect x="348" y="30" width="182" height="66" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="439" y="50" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Peptide Bond Count</text>
      <text x="439" y="68" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">n residues → n − 1 bonds</text>
      <text x="439" y="84" textAnchor="middle" fill="#50686d" fontSize="9.5">Cis exception: Proline (2023 Q2)</text>
    </svg>
  );
}

// OUR LOVED DEMO #2 — Interactive 360° Newman Projection φ / ψ Dial!
function M5LO3() {
  const [bond, setBond] = useState<'phi' | 'psi'>('phi');
  const [deg, setDeg] = useState(-130);
  const rad = (deg * Math.PI) / 180;
  const cx = 120, cy = 96, len = 58;
  const bx = cx + Math.sin(rad) * len;
  const by = cy - Math.cos(rad) * len;
  const rArc = 30;
  const ax = cx + Math.sin(rad) * rArc;
  const ay = cy - Math.cos(rad) * rArc;
  const arcPath =
    Math.abs(deg) < 2
      ? ''
      : `M ${cx},${cy - rArc} A ${rArc},${rArc} 0 ${Math.abs(deg) > 180 ? 1 : 0},${deg >= 0 ? 1 : 0} ${ax.toFixed(1)},${ay.toFixed(1)}`;
  const isClash = Math.abs(deg) <= 25;
  const sym = bond === 'phi' ? 'φ' : 'ψ';

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => { setBond('phi'); setDeg(-130); }} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${bond === 'phi' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Look down N → Cα (φ · 2025 Q21)
          </button>
          <button type="button" onClick={() => { setBond('psi'); setDeg(-130); }} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${bond === 'psi' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Look down Cα → C′ (ψ · 2024 Q4)
          </button>
        </div>
        <button type="button" onClick={() => setDeg(0)} className="px-2 py-1 rounded bg-[#fbe9e4] text-[#9b3a24] font-bold cursor-pointer">
          Test Clash (0°)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <svg viewBox="0 0 240 190" className="sm:col-span-5 w-full max-w-[230px] mx-auto h-auto" role="img" aria-label="Interactive Newman torsion angle protractor">
          <circle cx={cx} cy={cy} r="46" fill="#fffefa" stroke="#16333a" strokeWidth="2.2" />
          {arcPath ? <path d={arcPath} fill="none" stroke="#b85828" strokeWidth="2.8" strokeDasharray="4 3" /> : null}
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#b85828" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx={bx} cy={by} r="13" fill="#b85828" />
          <text x={bx} y={by + 4} textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{bond === 'phi' ? 'C′' : 'N'}</text>
          <line x1={cx} y1={cy} x2={cx} y2={cy - 64} stroke="#126d5f" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx={cx} cy={cy - 68} r="13" fill="#126d5f" />
          <text x={cx} y={cy - 64} textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{bond === 'phi' ? 'C′' : 'N'}</text>
          <circle cx={cx} cy={cy} r="11" fill="#16333a" />
          <text x={cx} y={cy + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="700">{bond === 'phi' ? 'N' : 'Cα'}</text>
          <text x="14" y="24" fill="#50686d" fontSize="10.5" fontWeight="700">← CCW (−)</text>
          <text x="226" y="24" textAnchor="end" fill="#50686d" fontSize="10.5" fontWeight="700">CW (+) →</text>
        </svg>

        <div className="sm:col-span-7 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#50686d]">Drag Back Group Angle:</span>
            <span className="font-code text-base font-bold text-[#126d5f]">{sym} = {deg > 0 ? `+${deg}` : deg}°</span>
          </div>
          <input type="range" min={-180} max={180} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="w-full" />
          <div className={`p-2.5 rounded-lg border ${isClash ? 'bg-[#fbe9e4] border-[#b85828] text-[#9b3a24] font-bold' : 'bg-white border-[#e5dfd0] text-[#16333a]'}`}>
            {isClash
              ? 'FORBIDDEN STERIC CLASH! Front & back backbone atoms smash directly into each other near 0°!'
              : `Front → Back sweeps ${Math.abs(deg)}° ${deg < 0 ? 'counterclockwise (−)' : 'clockwise (+)'}. Notice −130° matches ${bond === 'phi' ? '2025 Q21 (φ = −130°)' : '2024 Q4 (ψ = −130°)'}!`}
          </div>
        </div>
      </div>
    </div>
  );
}

function M5LO4() {
  return (
    <svg viewBox="0 0 540 160" className="w-full h-auto" role="img" aria-label="Ramachandran plot allowed islands vs forbidden clashes">
      {/* Mini 2D Ramachandran Quadrant Box */}
      <g transform="translate(22,12)">
        <rect width="160" height="130" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
        <line x1="80" y1="0" x2="80" y2="130" stroke="#b85828" strokeDasharray="3 3" />
        <line x1="0" y1="65" x2="160" y2="65" stroke="#b85828" strokeDasharray="3 3" />
        {/* Beta sheet island */}
        <ellipse cx="32" cy="24" rx="22" ry="15" fill="#2d5986" fillOpacity="0.28" stroke="#2d5986" strokeWidth="1.6" />
        <text x="32" y="27" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">β-Sheet</text>
        {/* Alpha helix island */}
        <ellipse cx="48" cy="92" rx="18" ry="12" fill="#126d5f" fillOpacity="0.32" stroke="#126d5f" strokeWidth="1.6" />
        <text x="48" y="95" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">α-Helix</text>
        {/* Left-handed Gly island */}
        <ellipse cx="110" cy="42" rx="14" ry="10" fill="#4a6b39" fillOpacity="0.3" stroke="#4a6b39" strokeWidth="1.4" />
        <text x="110" y="45" textAnchor="middle" fill="#4a6b39" fontSize="8.5" fontWeight="700">L-α (Gly)</text>
        {/* Forbidden center dot */}
        <circle cx="80" cy="65" r="5" fill="#b85828" />
        <text x="80" y="144" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">−180° ──── φ ──── +180°</text>
      </g>
      <g transform="translate(204,16)" fontSize="11">
        <text y="12" fill="#126d5f" fontWeight="700">• Right-handed α-Helix: (−60°, −50° to −60°) ✓ (2025 Q19)</text>
        <text y="38" fill="#2d5986" fontWeight="700">• β-Sheets: Top-left (−120°, +120°) ✓</text>
        <text y="64" fill="#9b3a24" fontWeight="700">• Forbidden (0°,0° / 0°,180° / 180°,0°): Severe clash ✗</text>
        <text y="90" fill="#4a6b39" fontWeight="700">• Glycine (R = H): MOST allowed space (fits left-handed!)</text>
        <text y="116" fill="#b85828" fontWeight="700">• Proline (cyclic ring): LEAST allowed space (φ locked!)</text>
      </g>
    </svg>
  );
}

function M5LO5() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Five stabilizing forces inside a globular protein">
      <circle cx="96" cy="60" r="46" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
      <circle cx="96" cy="60" r="26" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
      <text x="96" y="57" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Hydrophobic</text>
      <text x="96" y="69" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Core (I,L,V,F)</text>
      <text x="96" y="25" textAnchor="middle" fill="#2d5986" fontSize="9" fontWeight="700">Polar Shell</text>
      <g transform="translate(166,14)" fontSize="10.5">
        <text y="14" fill="#b85828" fontWeight="700">1. Hydrophobic Effect — #1 MAIN DRIVING FORCE of folding! (2020 Q39)</text>
        <text y="36" fill="#126d5f" fontWeight="700">2. Hydrogen Bonds — Stabilize α-helices &amp; β-sheets (2019 Q6)</text>
        <text y="58" fill="#2d5986" fontWeight="700">3. Electrostatic Salt Bridges — +Lys/Arg attracts −Asp/Glu</text>
        <text y="80" fill="#50686d" fontWeight="700">4. Van der Waals — Tight core packing of nonpolar side chains</text>
        <text y="102" fill="#4a6b39" fontWeight="700">5. Disulfide Bridges (Cys–S–S–Cys) — ONLY covalent tertiary cross-link!</text>
      </g>
    </svg>
  );
}

function M5LO6() {
  return (
    <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="Alpha helix vs 3-10 helix vs beta sheet vs beta turn">
      <rect x="6" y="8" width="172" height="116" rx="10" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="92" y="26" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">α-Helix (3.6 aa/turn)</text>
      <text x="92" y="46" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">C=O(i) ··· H–N(i + 4)</text>
      <text x="92" y="66" textAnchor="middle" fill="#126d5f" fontSize="10.5">Pitch = 5.4 Å · n − 4 H-bonds</text>
      <text x="92" y="86" textAnchor="middle" fill="#50686d" fontSize="9.5">Best: Ala · Breaker: Pro!</text>
      <text x="92" y="104" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">3₁₀-helix: i→i+3 (n − 3 · 2025 Q29)</text>

      <rect x="186" y="8" width="168" height="116" rx="10" fill="#eaf0f7" stroke="#c4d5e8" />
      <text x="270" y="26" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">β-Sheets (Pleated)</text>
      <text x="270" y="48" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">━━▶ (Antiparallel = Straighter)</text>
      <text x="270" y="66" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">◀━━ (Stronger H-bonds!)</text>
      <text x="270" y="88" textAnchor="middle" fill="#50686d" fontSize="9.5">Side chains alternate UP/DOWN</text>
      <text x="270" y="104" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">Amphipathic: Polar–NP–Polar–NP!</text>

      <rect x="362" y="8" width="172" height="116" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="448" y="26" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Type I β-Turn (180° Hairpin)</text>
      <path d="M 402,82 L 402,52 Q 448,32 494,52 L 494,82" fill="none" stroke="#b85828" strokeWidth="3" />
      <circle cx="424" cy="44" r="9" fill="#b85828" />
      <text x="424" y="48" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">P2</text>
      <text x="448" y="96" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">Pos 2 = Proline! (2025 Q30)</text>
      <text x="448" y="112" textAnchor="middle" fill="#50686d" fontSize="9.5">4 residues · i→i+3 H-bond</text>
    </svg>
  );
}

function M5LO7() {
  return (
    <svg viewBox="0 0 540 116" className="w-full h-auto" role="img" aria-label="Fibrous collagen triple helix vs transmembrane helix">
      <rect x="8" y="10" width="256" height="96" rx="10" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="136" y="30" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">COLLAGEN TRIPLE HELIX (2024 Q16, 2025 Q32)</text>
      <text x="136" y="52" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">— Gly — Pro — 4-Hyp —</text>
      <text x="136" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Tiny Gly fits inside tight triple-helix core;</text>
      <text x="136" y="88" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Hyp modified AFTER translation (needs Vit C!)</text>

      <rect x="276" y="10" width="256" height="96" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="404" y="30" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">TRANSMEMBRANE α-HELIX (2024 Q6)</text>
      <rect x="338" y="42" width="132" height="24" rx="6" fill="#b85828" />
      <text x="404" y="58" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">~20 Hydrophobic (I,V,L,F,M)</text>
      <text x="308" y="58" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">Polar</text>
      <text x="500" y="58" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">Polar</text>
      <text x="404" y="88" textAnchor="middle" fill="#50686d" fontSize="10">Kyte–Doolittle peak &gt; +1.6 spans lipid bilayer!</text>
    </svg>
  );
}

function M5LO8() {
  return (
    <svg viewBox="0 0 540 104" className="w-full h-auto" role="img" aria-label="Normal protein folding vs amyloid misfolding disease">
      <rect x="10" y="18" width="144" height="66" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
      <text x="82" y="44" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">Native Folded Protein</text>
      <text x="82" y="64" textAnchor="middle" fill="#50686d" fontSize="10">Assisted by Chaperones</text>
      <text x="176" y="55" textAnchor="middle" fill="#b85828" fontSize="14" fontWeight="700">⚡→</text>
      <rect x="200" y="18" width="150" height="66" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
      <text x="275" y="44" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">Misfolded β-Rich State</text>
      <text x="275" y="64" textAnchor="middle" fill="#50686d" fontSize="10">Exposed sticky core</text>
      <line x1="354" y1="51" x2="384" y2="51" stroke="#9b3a24" strokeWidth="2.5" className="bioc-flow" />
      <rect x="388" y="18" width="142" height="66" rx="10" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="2" />
      <text x="459" y="42" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="700">Amyloid Fibril Plaques</text>
      <text x="459" y="62" textAnchor="middle" fill="#16333a" fontSize="10">Alzheimer’s · Prion (CJD)</text>
    </svg>
  );
}

function M5LO9() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
      {[
        { name: 'X-Ray Crystallography', best: 'Atomic detail — needs crystals!', col: '#126d5f' },
        { name: 'NMR Spectroscopy', best: 'Small proteins moving in solution!', col: '#2d5986' },
        { name: 'Cryo-EM', best: 'Giant complexes frozen in ice (no crystals!)', col: '#b85828' },
        { name: 'AlphaFold AI', best: 'Predicts 3D fold from 1° sequence!', col: '#4a6b39' },
      ].map((m) => (
        <div key={m.name} className="rounded-lg bg-white border border-[#dcd5c5] p-2.5 space-y-1">
          <div className="h-1 w-8 rounded-full" style={{ backgroundColor: m.col }} />
          <div className="font-bold text-[#16333a]">{m.name}</div>
          <div className="text-[11px] text-[#50686d] leading-snug">{m.best}</div>
        </div>
      ))}
    </div>
  );
}

export function renderM5Visual(loId: string) {
  switch (loId) {
    case 'm5-lo1': return <M5LO1 />;
    case 'm5-lo2': return <M5LO2 />;
    case 'm5-lo3': return <M5LO3 />;
    case 'm5-lo4': return <M5LO4 />;
    case 'm5-lo5': return <M5LO5 />;
    case 'm5-lo6': return <M5LO6 />;
    case 'm5-lo7': return <M5LO7 />;
    case 'm5-lo8': return <M5LO8 />;
    case 'm5-lo9': return <M5LO9 />;
    default: return null;
  }
}
