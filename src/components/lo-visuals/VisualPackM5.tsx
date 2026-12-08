'use client';

import { useState } from 'react';

// ============================================================================
// LO 5.1: Interactive 1° -> 2° -> 3° -> 4° Hierarchy + Live (n - 1) Peptide Bond Counter
// ============================================================================
function M5LO1() {
  const [lvl, setLvl] = useState<1 | 2 | 3 | 4>(1);
  const [n, setN] = useState(8);

  const INFO = {
    1: { title: '1° Primary Structure — Linear Sequence (N → C)', bonds: 'Covalent PEPTIDE bonds (n − 1)', ex: 'Anfinsen proved 1° sequence encodes the entire 3D fold!', col: '#126d5f' },
    2: { title: '2° Secondary Structure — Local Backbone Folds', bonds: 'BACKBONE H-bonds (C=O ··· H–N)', ex: 'α-helices, β-sheets & β-turns (side chains project outward!)', col: '#2d5986' },
    3: { title: '3° Tertiary Structure — Full 3D Fold of ONE Chain', bonds: 'Hydrophobic core + H-bonds + Salt bridges + S–S', ex: 'Myoglobin & GFP stop at 3° (single polypeptide chain!)', col: '#b85828' },
    4: { title: '4° Quaternary Structure — MULTIPLE Subunits (2021 Q27)', bonds: 'Non-covalent interfaces (+ optional inter-chain S–S)', ex: 'Hemoglobin (α₂β₂ = 4 chains), Antibodies, Collagen!', col: '#6b3fa0' },
  }[lvl];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {([1, 2, 3, 4] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setLvl(k)}
              className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
                lvl === k ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {k}° {k === 1 ? 'Primary' : k === 2 ? 'Secondary' : k === 3 ? 'Tertiary' : 'Quaternary'}
            </button>
          ))}
        </div>
        {lvl === 1 ? (
          <label className="flex items-center gap-2 font-code font-bold text-[#126d5f] bg-white px-2.5 py-1 rounded border border-[#dcd5c5]">
            <span>n = {n} AAs</span>
            <input type="range" min={3} max={12} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-20" />
            <span>→ {n - 1} bonds!</span>
          </label>
        ) : null}
      </div>

      <svg viewBox="0 0 600 120" className="w-full min-w-[460px] h-auto" role="img" aria-label={`Interactive diagram of ${INFO.title}`}>
        {lvl === 1 ? (
          <g>
            <text x="300" y="20" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">
              2022 Q5: {n} Amino Acids = {n - 1} Peptide Bonds (ALWAYS n − 1!)
            </text>
            {Array.from({ length: n }, (_, i) => {
              const spacing = Math.min(48, 490 / n);
              const startX = 300 - ((n - 1) * spacing) / 2;
              const cx = startX + i * spacing;
              return (
                <g key={i}>
                  {i < n - 1 ? (
                    <line x1={cx + 12} y1="64" x2={cx + spacing - 12} y2="64" stroke="#b85828" strokeWidth="3.5" />
                  ) : null}
                  <circle cx={cx} cy="64" r="14" fill="#126d5f" />
                  <text x={cx} y="68" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">R{i + 1}</text>
                </g>
              );
            })}
            <text x="300" y="106" textAnchor="middle" fill="#50686d" fontSize="11.5" fontWeight="600">
              N-terminus (⁺H₃N) ──────────────────────────────▶ C-terminus (COO⁻)
            </text>
          </g>
        ) : lvl === 2 ? (
          <g>
            <rect x="20" y="14" width="265" height="92" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
            <text x="152" y="34" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">α-Helix (Coiled Spring)</text>
            <path d="M 52,66 Q 76,38 100,66 Q 124,94 148,66 Q 172,38 196,66 Q 220,94 244,66" fill="none" stroke="#2d5986" strokeWidth="3.2" />
            <text x="152" y="96" textAnchor="middle" fill="#50686d" fontSize="10.5">Intra-chain backbone H-bonds (i → i+4)</text>

            <rect x="310" y="14" width="270" height="92" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
            <text x="445" y="34" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">β-Sheet (Pleated Strands)</text>
            <line x1="344" y1="54" x2="546" y2="54" stroke="#126d5f" strokeWidth="4" />
            <line x1="344" y1="78" x2="546" y2="78" stroke="#126d5f" strokeWidth="4" />
            {[375, 425, 475, 520].map((x) => (
              <line key={x} x1={x} y1="56" x2={x} y2="76" stroke="#b85828" strokeWidth="2" strokeDasharray="3 3" />
            ))}
            <text x="445" y="98" textAnchor="middle" fill="#50686d" fontSize="10.5">Inter-strand backbone H-bonds</text>
          </g>
        ) : lvl === 3 ? (
          <g>
            <circle cx="170" cy="60" r="46" fill="#fbf0e1" stroke="#b85828" strokeWidth="2.4" />
            <circle cx="170" cy="60" r="24" fill="#b85828" fillOpacity="0.22" stroke="#b85828" strokeDasharray="4 3" />
            <text x="170" y="64" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">Oily Core</text>
            <text x="392" y="42" textAnchor="middle" fill="#b85828" fontSize="13" fontWeight="700">ONE Folded Polypeptide Chain</text>
            <text x="392" y="66" textAnchor="middle" fill="#16333a" fontSize="11.5">Combines helices + sheets + loops into 3D active site</text>
            <text x="392" y="88" textAnchor="middle" fill="#50686d" fontSize="11">Example: Myoglobin, GFP (No 4° structure!)</text>
          </g>
        ) : (
          <g>
            {[
              { cx: 120, cy: 44, lbl: 'α₁', col: '#6b3fa0' },
              { cx: 168, cy: 44, lbl: 'β₁', col: '#126d5f' },
              { cx: 120, cy: 80, lbl: 'β₂', col: '#126d5f' },
              { cx: 168, cy: 80, lbl: 'α₂', col: '#6b3fa0' },
            ].map((s) => (
              <g key={s.lbl}>
                <circle cx={s.cx} cy={s.cy} r="22" fill={s.col} fillOpacity="0.18" stroke={s.col} strokeWidth="2.2" />
                <text x={s.cx} y={s.cy + 4} textAnchor="middle" fill={s.col} fontSize="12" fontWeight="800">{s.lbl}</text>
              </g>
            ))}
            <text x="396" y="42" textAnchor="middle" fill="#6b3fa0" fontSize="13" fontWeight="700">MULTIPLE Polypeptide Subunits (2021 Q27!)</text>
            <text x="396" y="66" textAnchor="middle" fill="#16333a" fontSize="11.5">Hemoglobin = 4 separate chains (α₂β₂) working together</text>
            <text x="396" y="88" textAnchor="middle" fill="#50686d" fontSize="11">Also: Antibodies (2H + 2L), Collagen (3 chains)</text>
          </g>
        )}
      </svg>

      <div className="rounded-lg bg-white border-l-4 px-3 py-2 text-xs text-[#16333a]" style={{ borderLeftColor: INFO.col }}>
        <strong style={{ color: INFO.col }}>{INFO.title}:</strong> Held by <strong>{INFO.bonds}</strong>. {INFO.ex}
      </div>
    </div>
  );
}

// ============================================================================
// LO 5.2: Interactive Trans (180°) vs. Proline Cis (0°) Resonance Peptide Bond
// ============================================================================
function M5LO2() {
  const [conf, setConf] = useState<'trans' | 'cis'>('trans');
  const cis = conf === 'cis';

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setConf('trans')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${!cis ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Trans Peptide Bond (99.9% · ω = 180°)
          </button>
          <button type="button" onClick={() => setConf('cis')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${cis ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Cis X–Proline Exception (~10% · ω = 0° · 2023 Q2!)
          </button>
        </div>
        <span className="font-code font-bold text-[#2d5986]">~40% Double-Bond Resonance → Flat Plane!</span>
      </div>

      <svg viewBox="0 0 600 144" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive trans vs cis proline planar peptide bond">
        {/* Flat resonance plane rectangle */}
        <rect x="64" y="20" width="320" height="106" rx="14" fill="#eaf0f7" fillOpacity="0.65" stroke="#2d5986" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="224" y="138" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">
          All 6 atoms locked in ONE rigid plane (Peptidyl Transferase · 2024 Q14)
        </text>

        {/* Left C_alpha1 (always bottom-left) */}
        <line x1="118" y1="92" x2="174" y2="70" stroke="#16333a" strokeWidth="3" />
        <circle cx="110" cy="96" r="18" fill="#126d5f" />
        <text x="110" y="100" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">Cα₁</text>

        {/* Carbonyl C'=O */}
        <line x1="171" y1="54" x2="171" y2="34" stroke="#b85828" strokeWidth="2.4" />
        <line x1="177" y1="54" x2="177" y2="34" stroke="#b85828" strokeWidth="2.4" />
        <text x="174" y="29" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">O</text>
        <circle cx="174" cy="70" r="14" fill="#16333a" />
        <text x="174" y="74" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">C′</text>

        {/* Partial double C'-N peptide bond */}
        <line x1="188" y1="67" x2="262" y2="67" stroke="#b85828" strokeWidth="3.6" />
        <line x1="188" y1="73" x2="262" y2="73" stroke="#b85828" strokeWidth="2" strokeDasharray="5 3" className="bioc-flow" />
        <text x="225" y="57" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="800">40% π</text>

        {/* Amide N */}
        <circle cx="276" cy="70" r="14" fill="#2d5986" />
        <text x="276" y="74" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">N</text>

        {/* Right C_alpha2 swings between Top-Right (Trans) and Bottom-Right (Cis) */}
        {!cis ? (
          <g>
            <line x1="276" y1="84" x2="276" y2="106" stroke="#2d5986" strokeWidth="2.4" />
            <text x="276" y="118" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="800">H</text>
            <line x1="288" y1="64" x2="338" y2="42" stroke="#16333a" strokeWidth="3" />
            <circle cx="346" cy="39" r="18" fill="#126d5f" />
            <text x="346" y="43" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">Cα₂</text>
          </g>
        ) : (
          <g>
            <line x1="276" y1="56" x2="276" y2="34" stroke="#b85828" strokeWidth="2.4" />
            <text x="276" y="30" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">Cδ (Pro)</text>
            <line x1="288" y1="76" x2="338" y2="96" stroke="#16333a" strokeWidth="3" />
            <circle cx="346" cy="96" r="18" fill="#b85828" />
            <text x="346" y="100" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">Cα₂</text>
            {/* Same-side proximity indicator */}
            <path d="M 134,104 Q 228,122 322,104" fill="none" stroke="#9b3a24" strokeWidth="2" strokeDasharray="4 3" />
          </g>
        )}

        {/* Right explanation box */}
        <rect x="404" y="20" width="186" height="106" rx="10" fill={cis ? '#fbf0e1' : '#ecf4f0'} stroke={cis ? '#b85828' : '#126d5f'} strokeWidth="1.6" />
        <text x="497" y="42" textAnchor="middle" fill={cis ? '#b85828' : '#126d5f'} fontSize="12" fontWeight="800">
          {cis ? 'WHY ONLY PROLINE?' : 'WHY 99.9% TRANS?'}
        </text>
        <text x="497" y="64" textAnchor="middle" fill="#16333a" fontSize="11">
          {cis ? 'Proline’s ring already sticks' : 'Cα₁ & Cα₂ stay on OPPOSITE'}
        </text>
        <text x="497" y="80" textAnchor="middle" fill="#16333a" fontSize="11">
          {cis ? 'Cδ onto N → cis & trans clash' : 'sides → ZERO steric clash!'}
        </text>
        <text x="497" y="96" textAnchor="middle" fill={cis ? '#b85828' : '#126d5f'} fontSize="11" fontWeight="700">
          {cis ? 'almost equally (~10% cis)!' : 'Bulkier R groups stay far apart.'}
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// LO 5.3: Our Loved Interactive 360° Newman Projection φ / ψ Dial
// ============================================================================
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
          <button type="button" onClick={() => { setBond('phi'); setDeg(-130); }} className={`px-2.5 py-1.5 rounded font-bold border cursor-pointer ${bond === 'phi' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Look down N → Cα (φ · 2025 Q21)
          </button>
          <button type="button" onClick={() => { setBond('psi'); setDeg(-130); }} className={`px-2.5 py-1.5 rounded font-bold border cursor-pointer ${bond === 'psi' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Look down Cα → C′ (ψ · 2024 Q4)
          </button>
        </div>
        <button type="button" onClick={() => setDeg(0)} className="px-2.5 py-1 rounded bg-[#fbe9e4] text-[#9b3a24] font-bold cursor-pointer">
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

// ============================================================================
// LO 5.4: Interactive Clickable Ramachandran Plot Pin Inspector (2025 Q19!)
// ============================================================================
const RAMA_PINS = [
  { id: 'alpha', lbl: 'Right α (−60°, −55°)', phi: -60, psi: -55, ok: true, note: 'ALLOWED ✓ (2025 Q19, 2023 Q8): Classic right-handed α-helix in lower-left quadrant!' },
  { id: 'beta', lbl: 'β-Sheet (−135°, +135°)', phi: -135, psi: 135, ok: true, note: 'ALLOWED ✓: Antiparallel β-sheet sits cleanly in the upper-left quadrant!' },
  { id: 'lalpha', lbl: 'Left α (+60°, +50°)', phi: 60, psi: 50, ok: true, note: 'GLYCINE ISLAND ✓ (2021 Q3): Only tiny Glycine (R = H) comfortably sits in left-handed helices!' },
  { id: 'c00', lbl: 'Clash (0°, 0°)', phi: 0, psi: 0, ok: false, note: 'FORBIDDEN ✗ (2025 Q19): Severe backbone O···H atomic collision right at the origin!' },
  { id: 'c0180', lbl: 'Clash (0°, 180°)', phi: 0, psi: 175, ok: false, note: 'FORBIDDEN ✗ (2025 Q19): Adjacent carbonyl oxygens (O···O) slam together!' },
  { id: 'c1800', lbl: 'Clash (180°, 0°)', phi: -175, psi: 0, ok: false, note: 'FORBIDDEN ✗ (2025 Q19): Adjacent amide hydrogens (H···H) collide!' },
];

function M5LO4() {
  const [pinId, setPinId] = useState('alpha');
  const pin = RAMA_PINS.find((p) => p.id === pinId) ?? RAMA_PINS[0];
  const px = 22 + ((pin.phi + 180) / 360) * 168;
  const py = 12 + ((180 - pin.psi) / 360) * 140;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {RAMA_PINS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPinId(p.id)}
            className={`px-2 py-1 rounded-md font-bold border cursor-pointer ${
              pinId === p.id
                ? p.ok
                  ? 'bg-[#126d5f] text-white border-[#126d5f]'
                  : 'bg-[#9b3a24] text-white border-[#9b3a24]'
                : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {p.lbl}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 560 172" className="w-full min-w-[440px] h-auto" role="img" aria-label="Interactive Ramachandran plot pin inspector">
        <rect x="22" y="12" width="168" height="140" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
        <line x1="106" y1="12" x2="106" y2="152" stroke="#dcd5c5" strokeDasharray="3 3" />
        <line x1="22" y1="82" x2="190" y2="82" stroke="#dcd5c5" strokeDasharray="3 3" />
        {/* Allowed Islands (labels placed cleanly outside ovals so clickable pins never cover text!) */}
        <ellipse cx="52" cy="36" rx="26" ry="18" fill="#2d5986" fillOpacity="0.25" stroke="#2d5986" strokeWidth="1.5" />
        <text x="52" y="66" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">β-Sheet</text>
        <ellipse cx="76" cy="108" rx="20" ry="14" fill="#126d5f" fillOpacity="0.28" stroke="#126d5f" strokeWidth="1.5" />
        <text x="76" y="135" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">R-α</text>
        <ellipse cx="134" cy="60" rx="14" ry="11" fill="#4a6b39" fillOpacity="0.28" stroke="#4a6b39" strokeWidth="1.4" />
        <text x="134" y="43" textAnchor="middle" fill="#4a6b39" fontSize="9.5" fontWeight="700">L-α</text>

        {/* Crosshair + Pin */}
        <line x1={px} y1="12" x2={px} y2="152" stroke={pin.ok ? '#126d5f' : '#9b3a24'} strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="22" y1={py} x2="190" y2={py} stroke={pin.ok ? '#126d5f' : '#9b3a24'} strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx={px} cy={py} r="6.5" fill={pin.ok ? '#126d5f' : '#9b3a24'} stroke="white" strokeWidth="2" />
        <text x="106" y="166" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">−180° ──── φ (X) ──── +180°</text>

        {/* Right readout panel */}
        <rect x="214" y="12" width="336" height="140" rx="12" fill={pin.ok ? '#ecf4f0' : '#fbe9e4'} stroke={pin.ok ? '#126d5f' : '#9b3a24'} strokeWidth="1.6" />
        <text x="230" y="36" fill={pin.ok ? '#126d5f' : '#9b3a24'} fontSize="13" fontWeight="800">
          Selected: {pin.lbl}
        </text>
        <text x="230" y="60" fill="#16333a" fontSize="11.5" fontWeight="600">
          {pin.ok ? 'Safe backbone dihedral — zero atom collision!' : 'Steric collision — backbone atoms overlap!'}
        </text>
        <line x1="230" y1="74" x2="534" y2="74" stroke="#dcd5c5" />
        <text x="230" y="96" fill="#4a6b39" fontSize="11.5" fontWeight="700">• Glycine (R = H): WIDEST allowed area (2022 Q9)</text>
        <text x="230" y="118" fill="#b85828" fontSize="11.5" fontWeight="700">• Proline (ring): NARROWEST area (φ locked ~−60°)</text>
        <text x="230" y="140" fill="#2d5986" fontSize="11" fontWeight="600">• Remember axes: X = φ (N–Cα), Y = ψ (Cα–C′)</text>
      </svg>

      <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-xs text-[#16333a]">
        {pin.note}
      </div>
    </div>
  );
}

// ============================================================================
// LO 5.5: Interactive Globular Protein 5-Force Cross-Section Explorer
// ============================================================================
const FOLD_FORCES = [
  { id: 'hydro', lbl: '1. Hydrophobic Core (#1!)', col: '#b85828', desc: 'MAIN DRIVING FORCE (2020 Q39)! Nonpolar side chains (I, L, V, F, W) cluster inside so trapped water cages are freed → huge +ΔS!' },
  { id: 'hbond', lbl: '2. Hydrogen Bonds', col: '#126d5f', desc: 'Stabilize α-helices & β-sheets (backbone C=O···H–N, 2019 Q6) and polar surface interactions.' },
  { id: 'salt', lbl: '3. Salt Bridges (+/−)', col: '#2d5986', desc: 'Electrostatic attraction between +Lys/Arg and −Asp/Glu on the protein surface or active site.' },
  { id: 'ss', lbl: '4. Disulfide (Cys–S–S–Cys)', col: '#6b3fa0', desc: 'ONLY covalent tertiary cross-link! Staples extracellular/secreted proteins (insulin, antibodies) against unfolding.' },
  { id: 'vdw', lbl: '5. Van der Waals', col: '#50686d', desc: 'Thousands of snug short-range dispersion contacts pack the hydrophobic core solid with zero wasted space.' },
];

function M5LO5() {
  const [fId, setFId] = useState('hydro');
  const cur = FOLD_FORCES.find((f) => f.id === fId) ?? FOLD_FORCES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {FOLD_FORCES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFId(f.id)}
            className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${
              fId === f.id ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
            style={fId === f.id ? { backgroundColor: f.col, borderColor: f.col } : undefined}
          >
            {f.lbl}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 580 132" className="w-full min-w-[440px] h-auto" role="img" aria-label="Interactive globular protein cross section highlighting 5 stabilizing forces">
        {/* Aqueous shell */}
        <circle cx="118" cy="66" r="56" fill="#eaf0f7" stroke={fId === 'salt' || fId === 'hbond' ? '#2d5986' : '#c7d8ea'} strokeWidth={fId === 'salt' || fId === 'hbond' ? 3 : 1.6} />
        {/* Hydrophobic core */}
        <circle cx="118" cy="66" r="32" fill="#fbf0e1" stroke={fId === 'hydro' || fId === 'vdw' ? '#b85828' : '#e6c7a1'} strokeWidth={fId === 'hydro' || fId === 'vdw' ? 3.2 : 1.6} />
        <text x="118" y="62" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="800">Hydrophobic</text>
        <text x="118" y="75" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">I · L · V · F</text>
        {/* Disulfide bridge staple */}
        <line x1="88" y1="30" x2="148" y2="30" stroke="#6b3fa0" strokeWidth={fId === 'ss' ? 4 : 2} strokeDasharray={fId === 'ss' ? undefined : '3 2'} />
        <text x="118" y="25" textAnchor="middle" fill="#6b3fa0" fontSize="10" fontWeight="800">S—S</text>
        {/* Salt bridge +/- */}
        <circle cx="72" cy="86" r="9" fill="#2d5986" opacity={fId === 'salt' ? 1 : 0.4} />
        <text x="72" y="90" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">+</text>
        <circle cx="90" cy="102" r="9" fill="#9b3a24" opacity={fId === 'salt' ? 1 : 0.4} />
        <text x="90" y="106" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">−</text>
        {/* Water dipoles outside */}
        <text x="26" y="42" fill="#2d5986" fontSize="10.5" fontWeight="700" className="bioc-bob">H₂O</text>
        <text x="184" y="108" fill="#2d5986" fontSize="10.5" fontWeight="700" className="bioc-bob">H₂O (+ΔS!)</text>

        {/* Right callout card */}
        <rect x="218" y="14" width="352" height="104" rx="12" fill="#fffefa" stroke={cur.col} strokeWidth="2" />
        <text x="234" y="38" fill={cur.col} fontSize="13" fontWeight="800">{cur.lbl}</text>
        <foreignObject x="234" y="46" width="322" height="66">
          <div className="text-xs text-[#16333a] leading-relaxed">{cur.desc}</div>
        </foreignObject>
      </svg>
    </div>
  );
}

// ============================================================================
// LO 5.6: Interactive α-Helix (n-4) vs 3_10-Helix (n-3) vs β-Sheet vs β-Turn Lab
// ============================================================================
function M5LO6() {
  const [view, setView] = useState<'helix' | 'sheet' | 'turn'>('helix');
  const [helixType, setHelixType] = useState<'alpha' | '310'>('alpha');
  const [len, setLen] = useState(9);

  const hbonds = helixType === 'alpha' ? Math.max(0, len - 4) : Math.max(0, len - 3);
  const turns = (len / (helixType === 'alpha' ? 3.6 : 3.0)).toFixed(1);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['helix', '1. α-Helix vs 3₁₀-Helix (2025 Q29)'],
            ['sheet', '2. Antiparallel vs Parallel β-Sheet'],
            ['turn', '3. Type I / II β-Turn (2025 Q30)'],
          ].map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id as typeof view)}
              className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
                view === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {view === 'helix' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setHelixType('alpha')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${helixType === 'alpha' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                α-Helix (i → i+4 · n − 4)
              </button>
              <button type="button" onClick={() => setHelixType('310')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${helixType === '310' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                3₁₀-Helix (i → i+3 · n − 3!)
              </button>
            </div>
            <label className="flex items-center gap-2 font-code font-bold text-[#16333a]">
              <span>n = {len} residues</span>
              <input type="range" min={6} max={16} value={len} onChange={(e) => setLen(Number(e.target.value))} className="w-24" />
            </label>
          </div>

          <svg viewBox="0 0 600 116" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive helix hydrogen bond counter">
            {Array.from({ length: Math.min(len, 10) }, (_, i) => {
              const cx = 42 + i * 56;
              const jump = helixType === 'alpha' ? 4 : 3;
              const hasBond = i + jump < Math.min(len, 10);
              return (
                <g key={i}>
                  {hasBond ? (
                    <path
                      d={`M ${cx},58 Q ${cx + jump * 28},16 ${cx + jump * 56},58`}
                      fill="none"
                      stroke={helixType === 'alpha' ? '#126d5f' : '#b85828'}
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  ) : null}
                  {i < Math.min(len, 10) - 1 ? <line x1={cx + 12} y1="70" x2={cx + 44} y2="70" stroke="#16333a" strokeWidth="2.4" /> : null}
                  <circle cx={cx} cy="70" r="13" fill="#fffefa" stroke={helixType === 'alpha' ? '#126d5f' : '#b85828'} strokeWidth="2" />
                  <text x={cx} y="74" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">{i + 1}</text>
                </g>
              );
            })}
            <text x="300" y="106" textAnchor="middle" fill={helixType === 'alpha' ? '#126d5f' : '#b85828'} fontSize="12" fontWeight="800">
              {helixType === 'alpha'
                ? `α-Helix (${len} res): ${hbonds} H-bonds (n − 4) · ${turns} turns · Length = ${(len * 1.5).toFixed(1)} Å`
                : `3₁₀-Helix (${len} res · 2025 Q29!): ${hbonds} H-bonds (n − 3!) · ${turns} turns`}
            </text>
          </svg>
        </div>
      ) : view === 'sheet' ? (
        <svg viewBox="0 0 600 124" className="w-full min-w-[460px] h-auto" role="img" aria-label="Antiparallel vs parallel beta sheets">
          <rect x="10" y="10" width="280" height="104" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
          <text x="150" y="28" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">ANTIPARALLEL (Stronger!)</text>
          <text x="34" y="54" fill="#16333a" fontSize="11" fontWeight="700">N ━━━━━━━━━━━━━━▶ C</text>
          <text x="34" y="84" fill="#16333a" fontSize="11" fontWeight="700">C ◀━━━━━━━━━━━━━━ N</text>
          {[74, 124, 174, 224].map((x) => (
            <line key={x} x1={x} y1="58" x2={x} y2="75" stroke="#126d5f" strokeWidth="2.4" strokeDasharray="3 2" />
          ))}
          <text x="150" y="104" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">180° Straight Linear H-Bonds!</text>

          <rect x="310" y="10" width="280" height="104" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
          <text x="450" y="28" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">PARALLEL (Slightly Weaker)</text>
          <text x="334" y="54" fill="#16333a" fontSize="11" fontWeight="700">N ━━━━━━━━━━━━━━▶ C</text>
          <text x="334" y="84" fill="#16333a" fontSize="11" fontWeight="700">N ━━━━━━━━━━━━━━▶ C</text>
          {[374, 424, 474, 524].map((x) => (
            <line key={x} x1={x} y1="58" x2={x + 14} y2="75" stroke="#b85828" strokeWidth="2.4" strokeDasharray="3 2" />
          ))}
          <text x="450" y="104" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">Angled H-Bonds · Side chains alternate UP/DOWN</text>
        </svg>
      ) : (
        <svg viewBox="0 0 600 120" className="w-full min-w-[460px] h-auto" role="img" aria-label="Type I and Type II beta turns">
          <rect x="10" y="10" width="280" height="100" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
          <text x="150" y="28" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">Type I β-Turn (2025 Q30!)</text>
          <path d="M 76,84 L 76,56 Q 150,30 224,56 L 224,84" fill="none" stroke="#b85828" strokeWidth="3" />
          <circle cx="116" cy="46" r="14" fill="#b85828" />
          <text x="116" y="50" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">Pro2</text>
          <line x1="80" y1="78" x2="220" y2="78" stroke="#126d5f" strokeWidth="2" strokeDasharray="4 3" />
          <text x="150" y="99" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">Proline at Position 2 · i → i+3 H-bond</text>

          <rect x="310" y="10" width="280" height="100" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
          <text x="450" y="28" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">Type II β-Turn</text>
          <path d="M 376,84 L 376,56 Q 450,30 524,56 L 524,84" fill="none" stroke="#126d5f" strokeWidth="3" />
          <circle cx="484" cy="46" r="14" fill="#126d5f" />
          <text x="484" y="50" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">Gly3</text>
          <line x1="380" y1="78" x2="520" y2="78" stroke="#b85828" strokeWidth="2" strokeDasharray="4 3" />
          <text x="450" y="99" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">Glycine at Position 3 (avoids steric clash!)</text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 5.7: Interactive Collagen Triple Helix vs. Transmembrane Kyte–Doolittle Peak
// ============================================================================
function M5LO7() {
  const [tab, setTab] = useState<'collagen' | 'tm'>('collagen');

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => setTab('collagen')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${tab === 'collagen' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          Collagen Triple Helix (2024 Q16 · 2025 Q32)
        </button>
        <button type="button" onClick={() => setTab('tm')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${tab === 'tm' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          Transmembrane Helix &amp; K&amp;D Plot (2024 Q6)
        </button>
      </div>

      {tab === 'collagen' ? (
        <svg viewBox="0 0 600 120" className="w-full min-w-[460px] h-auto" role="img" aria-label="Collagen Gly-Pro-4-Hyp triple helix rope">
          {/* 3 braided collagen strands */}
          <path d="M 24,52 Q 80,18 136,52 Q 192,86 248,52 Q 304,18 360,52" fill="none" stroke="#126d5f" strokeWidth="4" />
          <path d="M 24,64 Q 80,98 136,64 Q 192,30 248,64 Q 304,98 360,64" fill="none" stroke="#2d5986" strokeWidth="4" />
          <path d="M 24,58 Q 80,58 136,58 Q 192,58 248,58 Q 304,58 360,58" fill="none" stroke="#b85828" strokeWidth="3.2" strokeDasharray="6 4" />
          {[80, 192, 304].map((x) => (
            <g key={x}>
              <circle cx={x} cy="58" r="11" fill="#fffefa" stroke="#126d5f" strokeWidth="2" />
              <text x={x} y="62" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="800">Gly</text>
            </g>
          ))}
          <rect x="382" y="14" width="206" height="92" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
          <text x="485" y="36" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">—Gly—Pro—4-Hyp—</text>
          <text x="485" y="56" textAnchor="middle" fill="#16333a" fontSize="11">Only tiny Gly fits the center!</text>
          <text x="485" y="74" textAnchor="middle" fill="#16333a" fontSize="11">3 left chains → right rope</text>
          <text x="485" y="94" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">4-Hyp needs Vitamin C!</text>
        </svg>
      ) : (
        <svg viewBox="0 0 600 124" className="w-full min-w-[460px] h-auto" role="img" aria-label="Kyte-Doolittle hydropathy plot showing a transmembrane helix peak">
          <line x1="36" y1="68" x2="360" y2="68" stroke="#50686d" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="16" y="72" fill="#50686d" fontSize="10" fontWeight="700">0</text>
          <text x="10" y="28" fill="#b85828" fontSize="10" fontWeight="700">+3</text>
          <text x="10" y="110" fill="#2d5986" fontSize="10" fontWeight="700">−3</text>
          {/* Shaded transmembrane peak */}
          <path d="M 38,88 L 96,94 L 138,72 L 166,24 L 238,22 L 266,72 L 310,98 L 356,84" fill="none" stroke="#b85828" strokeWidth="3" />
          <rect x="158" y="16" width="88" height="52" rx="6" fill="#b85828" fillOpacity="0.16" stroke="#b85828" strokeDasharray="3 3" />
          <text x="202" y="46" textAnchor="middle" fill="#9b3a24" fontSize="11" fontWeight="800">~20 AAs &gt; +1.6</text>

          <rect x="378" y="14" width="212" height="96" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.6" />
          <text x="484" y="36" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">Transmembrane α-Helix!</text>
          <text x="484" y="56" textAnchor="middle" fill="#16333a" fontSize="11">20 hydrophobic AAs (I, V, L, F, M)</text>
          <text x="484" y="74" textAnchor="middle" fill="#16333a" fontSize="11">20 × 1.5 Å = 30 Å bilayer width!</text>
          <text x="484" y="94" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">Negative zones = polar loops in water</text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 5.8: Interactive Clinical Misfolding Case Switcher (4 Prof. Ling Cases!)
// ============================================================================
const CLINICAL_CASES = [
  { id: 'sickle', name: 'Sickle Cell (Glu6Val)', swap: '−Polar Glu → Oily Val', impact: 'Creates a sticky hydrophobic Velcro patch on Hemoglobin’s surface → Hb molecules polymerize into rigid rods → sickle RBCs!', col: '#9b3a24' },
  { id: 'oi', name: 'Brittle Bone (OI)', swap: 'Tiny Gly → Bulky Cys', impact: 'Replacing Gly in collagen’s Gly–X–Y repeat jams the tight triple-helix center → triple helix can’t close → fragile bones!', col: '#b85828' },
  { id: 'hurler', name: 'Hurler (Lys469Pro)', swap: 'Lys → Helix-Breaker Pro', impact: 'Dropping rigid Proline into an α-helix snaps the lysosomal enzyme IDUA → toxic GAGs accumulate!', col: '#2d5986' },
  { id: 'amyloid', name: 'Alzheimer’s / Prion', swap: 'Native Fold → Cross-β Fibril', impact: 'Exposed hydrophobic cores stack into insoluble β-sheet amyloid plaques that kill neurons!', col: '#6b3fa0' },
];

function M5LO8() {
  const [cid, setCid] = useState('sickle');
  const c = CLINICAL_CASES.find((x) => x.id === cid) ?? CLINICAL_CASES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {CLINICAL_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCid(item.id)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              cid === item.id ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
            style={cid === item.id ? { backgroundColor: item.col, borderColor: item.col } : undefined}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white border-l-4 p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs" style={{ borderLeftColor: c.col }}>
        <div className="sm:col-span-4 rounded-lg px-3 py-2 text-center font-code font-bold text-white" style={{ backgroundColor: c.col }}>
          {c.swap}
        </div>
        <div className="sm:col-span-8 text-[#16333a] leading-relaxed">
          <strong style={{ color: c.col }}>{c.name}:</strong> {c.impact}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// LO 5.9: Interactive Structural Biology Method Chooser
// ============================================================================
const METHODS = [
  { id: 'xray', name: 'X-Ray Crystallography', badge: 'Atomic 3D', pro: 'Highest atomic resolution', con: 'Bottleneck: MUST grow ordered protein crystals (hard for membrane/flexible proteins!)', col: '#126d5f' },
  { id: 'cryo', name: 'Cryo-EM (2017 Nobel)', badge: 'NO Crystals!', pro: 'Flash-freezes native complexes in vitreous ice (2–4 Å); ideal for giant & membrane complexes!', con: 'Harder for very tiny proteins', col: '#b85828' },
  { id: 'nmr', name: 'NMR Spectroscopy', badge: 'In Solution', pro: 'Captures 3D shape + real-time motion in liquid water!', con: 'Limited to smaller proteins (< ~40 kDa)', col: '#2d5986' },
  { id: 'cd', name: 'Circular Dichroism (CD)', badge: '2° Check', pro: 'Fast optical test measuring % α-helix vs. β-sheet & unfolding', con: 'No atomic 3D coordinates', col: '#50686d' },
  { id: 'ai', name: 'AlphaFold / Rosetta (2024 Nobel)', badge: 'AI Prediction', pro: 'Predicts 3D fold from 1° sequence in minutes (AlphaFold) or designs brand-new proteins (Rosetta)!', con: 'Needs experimental verification', col: '#6b3fa0' },
];

function M5LO9() {
  const [mid, setMid] = useState('cryo');
  const cur = METHODS.find((m) => m.id === mid) ?? METHODS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMid(m.id)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              mid === m.id ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
            style={mid === m.id ? { backgroundColor: m.col, borderColor: m.col } : undefined}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white border-l-4 p-3 text-xs space-y-1.5" style={{ borderLeftColor: cur.col }}>
        <div className="flex items-center justify-between gap-2">
          <strong className="text-sm" style={{ color: cur.col }}>{cur.name}</strong>
          <span className="font-code font-bold px-2 py-0.5 rounded bg-[#faf7f0] border border-[#dcd5c5] text-[#16333a]">{cur.badge}</span>
        </div>
        <div className="text-[#16333a]"><strong>Superpower:</strong> {cur.pro}</div>
        <div className="text-[#50686d]"><strong>Limitation:</strong> {cur.con}</div>
      </div>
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
