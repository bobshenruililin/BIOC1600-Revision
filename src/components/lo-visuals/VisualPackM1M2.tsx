'use client';

import { useState } from 'react';

// ===== MODULE 1 VISUALS =====
function M1LO1() {
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 540 155" className="w-full h-auto" role="img" aria-label="CHNOPS bonding counts and bond length comparison">
        {/* Left: HONC 1-2-3-4 bonding cards */}
        <text x="12" y="18" fill="#126d5f" fontSize="11.5" fontWeight="700">1. THE HONC 1–2–3–4 BONDING RULE (99% OF LIFE)</text>
        {[
          { sym: 'H', bonds: '1 bond', mass: '1 Da', x: 14, col: '#50686d' },
          { sym: 'O', bonds: '2 bonds', mass: '16 Da', x: 76, col: '#b85828' },
          { sym: 'N', bonds: '3 bonds', mass: '14 Da', x: 138, col: '#2d5986' },
          { sym: 'C', bonds: '4 bonds', mass: '12 Da', x: 200, col: '#16333a' },
        ].map((el) => (
          <g key={el.sym} transform={`translate(${el.x},28)`}>
            <rect width="54" height="68" rx="8" fill="#fffefa" stroke={el.col} strokeWidth="1.8" />
            <circle cx="27" cy="24" r="14" fill={el.col} />
            <text x="27" y="29" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">{el.sym}</text>
            <text x="27" y="51" textAnchor="middle" fill={el.col} fontSize="10" fontWeight="700">{el.bonds}</text>
            <text x="27" y="63" textAnchor="middle" fill="#50686d" fontSize="9">{el.mass}</text>
          </g>
        ))}
        <text x="14" y="116" fill="#50686d" fontSize="10.5" fontWeight="600">+ P (5 bonds, 31 Da · ATP/DNA) &amp; S (2 bonds, 32 Da · Cys/Met)</text>
        <text x="14" y="136" fill="#b85828" fontSize="10.5" fontWeight="700">Ions: Mg²⁺ shields ATP charges · Trace: Fe (O₂), Zn (DNA fingers)</text>

        <line x1="278" y1="14" x2="278" y2="144" stroke="#dcd5c5" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Right: Bond length ruler (2020 Q6) */}
        <text x="294" y="18" fill="#b85828" fontSize="11.5" fontWeight="700">2. BOND LENGTH RULER (2020 Q6!)</text>
        {[
          { lbl: 'O — H', ang: '0.96 Å (Shortest!)', w: 88, y: 44, col: '#b85828' },
          { lbl: 'N — H', ang: '1.01 Å (Middle)', w: 112, y: 80, col: '#2d5986' },
          { lbl: 'C — H', ang: '1.09 Å (Longest)', w: 136, y: 116, col: '#16333a' },
        ].map((b) => (
          <g key={b.lbl}>
            <circle cx="308" cy={b.y} r="12" fill={b.col} />
            <text x="308" y={b.y + 4} textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{b.lbl[0]}</text>
            <line x1="320" y1={b.y} x2={320 + b.w - 22} y2={b.y} stroke={b.col} strokeWidth="3.5" />
            <circle cx={320 + b.w - 14} cy={b.y} r="9" fill="#ecf4f0" stroke={b.col} strokeWidth="1.8" />
            <text x={320 + b.w - 14} y={b.y + 3.5} textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">H</text>
            <text x={320 + b.w + 2} y={b.y + 4} fill={b.col} fontSize="10.5" fontWeight="700">{b.ang}</text>
          </g>
        ))}
        <text x="294" y="144" fill="#50686d" fontSize="10">More electronegative pull → shorter bond!</text>
      </svg>
    </div>
  );
}

function M1LO2() {
  const [h, setH] = useState<'sp3' | 'sp2' | 'sp'>('sp3');
  const map = {
    sp3: { mix: '1 s + 3 p → 4 sp³', groups: '4 attached groups', angle: '109.5° Tetrahedral (3D)', ex: 'CH₄, Cα of amino acids, saturated fat tails' },
    sp2: { mix: '1 s + 2 p → 3 sp² (+1 p left for π)', groups: '3 attached groups', angle: '120° Trigonal Planar (Flat)', ex: 'C=O carbonyls, C=C alkenes, planar peptide bond' },
    sp: { mix: '1 s + 1 p → 2 sp (+2 p left for 2π)', groups: '2 attached groups', angle: '180° Linear (Straight)', ex: 'CO₂, C≡C alkynes' },
  }[h];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#50686d]">Click a Carbon hybridization to see how s + p clouds blend:</span>
        <div className="flex gap-1.5">
          {(['sp3', 'sp2', 'sp'] as const).map((k) => (
            <button key={k} type="button" onClick={() => setH(k)} className={`px-2.5 py-1 rounded-md text-xs font-bold border cursor-pointer ${h === k ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
              {k === 'sp3' ? 'sp³ (4 groups)' : k === 'sp2' ? 'sp² (3 groups)' : 'sp (2 groups)'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <svg viewBox="0 0 280 130" className="sm:col-span-6 w-full h-auto" role="img" aria-label="Carbon orbital hybridization diagram">
          {h === 'sp3' ? (
            <g transform="translate(140,66)">
              <line x1="0" y1="0" x2="0" y2="-48" stroke="#16333a" strokeWidth="3.5" />
              <line x1="0" y1="0" x2="-46" y2="26" stroke="#16333a" strokeWidth="3.5" />
              <polygon points="0,0 44,28 34,37" fill="#126d5f" />
              <line x1="0" y1="0" x2="42" y2="-18" stroke="#50686d" strokeWidth="2.8" strokeDasharray="4 3" />
              <circle cx="0" cy="0" r="14" fill="#16333a" />
              <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">C</text>
              <text x="-52" y="-16" fill="#b85828" fontSize="12" fontWeight="700">109.5°</text>
              <text x="58" y="34" fill="#126d5f" fontSize="10.5" fontWeight="700">3D Pyramid</text>
            </g>
          ) : h === 'sp2' ? (
            <g transform="translate(140,66)">
              <ellipse cx="0" cy="-34" rx="12" ry="26" fill="#b85828" fillOpacity="0.22" stroke="#b85828" strokeDasharray="3 2" />
              <ellipse cx="0" cy="34" rx="12" ry="26" fill="#2d5986" fillOpacity="0.22" stroke="#2d5986" strokeDasharray="3 2" />
              <line x1="0" y1="-2.5" x2="58" y2="-2.5" stroke="#16333a" strokeWidth="3" />
              <line x1="0" y1="3" x2="58" y2="3" stroke="#b85828" strokeWidth="2.5" />
              <line x1="0" y1="0" x2="-46" y2="-32" stroke="#16333a" strokeWidth="3" />
              <line x1="0" y1="0" x2="-46" y2="32" stroke="#16333a" strokeWidth="3" />
              <circle cx="0" cy="0" r="14" fill="#16333a" />
              <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">C</text>
              <text x="64" y="4" fill="#b85828" fontSize="11" fontWeight="700">= O / C</text>
              <text x="-76" y="4" fill="#126d5f" fontSize="12" fontWeight="700">120°</text>
              <text x="16" y="-44" fill="#b85828" fontSize="10" fontWeight="700">leftover p (π)</text>
            </g>
          ) : (
            <g transform="translate(140,66)">
              <line x1="-70" y1="-4" x2="70" y2="-4" stroke="#b85828" strokeWidth="2.2" />
              <line x1="-70" y1="0" x2="70" y2="0" stroke="#16333a" strokeWidth="3.2" />
              <line x1="-70" y1="4" x2="70" y2="4" stroke="#2d5986" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="14" fill="#16333a" />
              <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">C</text>
              <text x="0" y="-26" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">180° Straight Line</text>
            </g>
          )}
        </svg>
        <div className="sm:col-span-6 space-y-1.5 text-xs bg-white rounded-lg border border-[#e5dfd0] p-3">
          <div className="font-code font-bold text-[#126d5f]">{map.mix}</div>
          <div><strong>Shortcut:</strong> {map.groups} → <strong className="text-[#b85828]">{map.angle}</strong></div>
          <div className="text-[#50686d]"><strong>Seen in:</strong> {map.ex}</div>
        </div>
      </div>
    </div>
  );
}

function M1LO3() {
  const [twisted, setTwisted] = useState(false);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d]">Compare single (σ) vs. double (σ + π) bond rotation:</span>
        <button type="button" onClick={() => setTwisted((v) => !v)} className="px-3 py-1 rounded-md bg-[#b85828] text-white font-bold cursor-pointer">
          {twisted ? 'Reset Bond Twist' : 'Try Twisting Both Bonds ↻'}
        </button>
      </div>
      <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="Sigma bond spins freely while pi bond locks rotation">
        {/* Left: Sigma */}
        <rect x="6" y="6" width="254" height="120" rx="10" fill="#ecf4f0" fillOpacity="0.6" stroke="#b8d8cc" />
        <text x="133" y="24" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">SINGLE BOND (1 σ) — SPINS FREELY ✓</text>
        <line x1="78" y1="68" x2="188" y2="68" stroke="#126d5f" strokeWidth="5" />
        <line x1="78" y1="68" x2="78" y2="38" stroke="#16333a" strokeWidth="3" />
        <line x1="188" y1="68" x2="188" y2={twisted ? 98 : 38} stroke="#b85828" strokeWidth="3" />
        <circle cx="78" cy="68" r="12" fill="#16333a" />
        <circle cx="188" cy="68" r="12" fill="#16333a" />
        <text x="78" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>
        <text x="188" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>
        <text x="133" y="114" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">
          {twisted ? 'Rotated 180° effortlessly — head-on σ stays intact!' : 'Head-on overlap along the axis allows full 360° spin'}
        </text>

        {/* Right: Double */}
        <rect x="280" y="6" width="254" height="120" rx="10" fill="#fbe9e4" fillOpacity="0.65" stroke="#e4b6a7" />
        <text x="407" y="24" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="700">DOUBLE BOND (1 σ + 1 π) — LOCKED FLAT ✗</text>
        <rect x="356" y="42" width="102" height="12" rx="6" fill="#b85828" fillOpacity={twisted ? 0.12 : 0.35} stroke="#b85828" strokeDasharray={twisted ? '4 3' : undefined} />
        <rect x="356" y="82" width="102" height="12" rx="6" fill="#2d5986" fillOpacity={twisted ? 0.12 : 0.35} stroke="#2d5986" strokeDasharray={twisted ? '4 3' : undefined} />
        <line x1="352" y1="68" x2="462" y2="68" stroke="#16333a" strokeWidth="4.5" />
        <circle cx="352" cy="68" r="12" fill="#16333a" />
        <circle cx="462" cy="68" r="12" fill="#16333a" />
        <text x="352" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>
        <text x="462" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>
        <text x="407" y="114" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">
          {twisted ? 'BLOCKED! Twisting breaks the sideways π overlap!' : 'Side-by-side π clouds above & below lock cis/trans flat'}
        </text>
      </svg>
    </div>
  );
}

function M1LO4() {
  return (
    <svg viewBox="0 0 540 135" className="w-full h-auto" role="img" aria-label="VSEPR lone pair squeeze from methane to ammonia to water">
      {[
        { title: 'CH₄ (0 lone pairs)', angle: '109.5°', shape: 'Tetrahedral', x: 14, lp: 0, col: '#126d5f', center: 'C' },
        { title: 'NH₃ (1 lone pair)', angle: '~107°', shape: 'Trigonal Pyramidal', x: 190, lp: 1, col: '#2d5986', center: 'N' },
        { title: 'H₂O (2 lone pairs)', angle: '104.5°', shape: 'Bent (Polar Dipole!)', x: 366, lp: 2, col: '#b85828', center: 'O' },
      ].map((m) => (
        <g key={m.title} transform={`translate(${m.x},8)`}>
          <rect width="160" height="118" rx="10" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
          <text x="80" y="20" textAnchor="middle" fill={m.col} fontSize="11" fontWeight="700">{m.title}</text>
          {m.lp >= 1 ? <ellipse cx={m.lp === 2 ? 64 : 80} cy="42" rx="12" ry="9" fill="#fbf0e1" stroke="#b85828" strokeDasharray="3 2" /> : null}
          {m.lp === 2 ? <ellipse cx="96" cy="42" rx="12" ry="9" fill="#fbf0e1" stroke="#b85828" strokeDasharray="3 2" /> : null}
          <line x1="80" y1="62" x2="50" y2="86" stroke="#16333a" strokeWidth="3" />
          <line x1="80" y1="62" x2="110" y2="86" stroke="#16333a" strokeWidth="3" />
          {m.lp === 0 ? <line x1="80" y1="62" x2="80" y2="34" stroke="#16333a" strokeWidth="3" /> : null}
          <circle cx="80" cy="62" r="12" fill={m.col} />
          <text x="80" y="66" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{m.center}</text>
          <text x="80" y="96" textAnchor="middle" fill={m.col} fontSize="12.5" fontWeight="700">{m.angle}</text>
          <text x="80" y="110" textAnchor="middle" fill="#50686d" fontSize="10">{m.shape}</text>
        </g>
      ))}
    </svg>
  );
}

// ===== MODULE 2 VISUALS =====
function M2LO1() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Cell volume to Avogadro molecule count visual pipeline">
      <rect x="8" y="16" width="146" height="86" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="81" y="38" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">1. Tiny Cell Volume</text>
      <circle cx="52" cy="66" r="16" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
      <text x="52" y="70" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">r = d/2</text>
      <text x="112" y="64" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">E. coli ≈ 1 fL</text>
      <text x="112" y="78" textAnchor="middle" fill="#50686d" fontSize="9.5">(10⁻¹⁵ L)</text>

      <line x1="158" y1="59" x2="188" y2="59" stroke="#16333a" strokeWidth="2.5" className="bioc-flow" />

      <rect x="192" y="16" width="152" height="86" rx="10" fill="#eaf0f7" stroke="#c4d5e8" />
      <text x="268" y="38" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2. Moles Inside Cell</text>
      <text x="268" y="62" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">n = M × V(L)</text>
      <text x="268" y="82" textAnchor="middle" fill="#50686d" fontSize="10">Watch: 1 m³ = 1,000 L!</text>

      <line x1="348" y1="59" x2="378" y2="59" stroke="#16333a" strokeWidth="2.5" className="bioc-flow" />

      <rect x="382" y="16" width="150" height="86" rx="10" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="457" y="38" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">3. Individual Molecules</text>
      <text x="457" y="62" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">N = n × 6.022×10²³</text>
      <text x="457" y="82" textAnchor="middle" fill="#50686d" fontSize="9.5">2025 Q4: 3000 in 1 fL = 5 µM!</text>
    </svg>
  );
}

function M2LO2() {
  return (
    <svg viewBox="0 0 540 116" className="w-full h-auto" role="img" aria-label="Metric prefix concentration ladder from M down to fM">
      <text x="12" y="18" fill="#126d5f" fontSize="11" fontWeight="700">EVERY STEP RIGHT = ÷ 1,000 (10⁻³ SMALLER) · GOLDEN RULE: (µg/mL) ÷ kDa = µM!</text>
      {[
        { u: '1 M', p: '10⁰', x: 10, bg: '#16333a', fg: 'white' },
        { u: 'mM', p: '10⁻³', x: 96, bg: '#2d5986', fg: 'white' },
        { u: 'µM', p: '10⁻⁶', x: 182, bg: '#126d5f', fg: 'white' },
        { u: 'nM', p: '10⁻⁹', x: 268, bg: '#4a6b39', fg: 'white' },
        { u: 'pM', p: '10⁻¹²', x: 354, bg: '#b85828', fg: 'white' },
        { u: 'fM', p: '10⁻¹⁵', x: 440, bg: '#7c4b3a', fg: 'white' },
      ].map((s, i) => (
        <g key={s.u}>
          <rect x={s.x} y="30" width="76" height="54" rx="8" fill={s.bg} />
          <text x={s.x + 38} y="53" textAnchor="middle" fill={s.fg} fontSize="13" fontWeight="700">{s.u}</text>
          <text x={s.x + 38} y="72" textAnchor="middle" fill="#ecf4f0" fontSize="11" fontWeight="600">{s.p} M</text>
          {i < 5 ? <text x={s.x + 86} y="61" textAnchor="middle" fill="#50686d" fontSize="13" fontWeight="700">→</text> : null}
        </g>
      ))}
      <text x="270" y="106" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">
        Example (2025 Q2): 200 µg/mL ÷ 16.32 kDa = 12.25 µM  |  (2022 Q40): 400 ng/mL ÷ 34.93 kDa = 11.46 nM
      </text>
    </svg>
  );
}

function M2LO3() {
  const [q, setQ] = useState<'always' | 'never' | 'highT' | 'lowT'>('highT');
  const info = {
    always: { title: '−ΔH (Exothermic) & +ΔS (More Disorder)', verdict: 'ALWAYS EXERGONIC (ΔG < 0 at EVERY temperature!)', color: '#126d5f' },
    never: { title: '+ΔH (Endothermic) & −ΔS (Less Disorder)', verdict: 'NEVER spontaneous alone (ΔG > 0 at EVERY T — must couple to ATP!)', color: '#9b3a24' },
    highT: { title: '+ΔH (Endothermic) & +ΔS (More Disorder) · 2025 Q8 & 2024 Q50!', verdict: 'Spontaneous at HIGH T! Higher T makes −TΔS bigger → ΔG becomes MORE negative!', color: '#b85828' },
    lowT: { title: '−ΔH (Exothermic) & −ΔS (Less Disorder) · 2025 Q3 Folding!', verdict: 'Spontaneous at LOW T (below T_eq = ΔH/ΔS); heating melts/unfolds it!', color: '#2d5986' },
  }[q];

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {[
          ['always', '−ΔH, +ΔS', 'Always ✓'],
          ['never', '+ΔH, −ΔS', 'Never ✗'],
          ['highT', '+ΔH, +ΔS', 'High T ↑'],
          ['lowT', '−ΔH, −ΔS', 'Low T ↓'],
        ].map(([id, sym, sub]) => (
          <button
            key={id}
            type="button"
            onClick={() => setQ(id as typeof q)}
            className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${q === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'}`}
          >
            <div className="font-code font-bold">{sym}</div>
            <div className={`text-[11px] ${q === id ? 'text-[#c9ede3]' : 'text-[#50686d]'}`}>{sub}</div>
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-white border-l-4 p-3 text-xs text-[#16333a]" style={{ borderLeftColor: info.color }}>
        <div className="font-bold" style={{ color: info.color }}>{info.title}</div>
        <div className="mt-1">{info.verdict}</div>
      </div>
    </div>
  );
}

function M2LO4() {
  const [coupled, setCoupled] = useState(true);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d]">See how ATP hydrolysis pulls an uphill biosynthesis reaction downhill (2023 Q24):</span>
        <button type="button" onClick={() => setCoupled((v) => !v)} className={`px-3 py-1 rounded-md font-bold cursor-pointer ${coupled ? 'bg-[#126d5f] text-white' : 'bg-[#b85828] text-white'}`}>
          {coupled ? 'ATP Coupled ON ✓ (Net −22.0 kJ)' : 'ATP Uncoupled ✗ (+10.3 kJ Stuck!)'}
        </button>
      </div>
      <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="ATP reaction coupling energy diagram">
        <line x1="20" y1="62" x2="520" y2="62" stroke="#dcd5c5" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="22" y="56" fill="#50686d" fontSize="10" fontWeight="700">ΔG = 0</text>
        {/* Uphill bar */}
        <rect x="70" y="22" width="110" height="40" rx="6" fill="#fbe9e4" stroke="#b85828" strokeWidth="2" />
        <text x="125" y="40" textAnchor="middle" fill="#9b3a24" fontSize="11" fontWeight="700">XOH + YH → XY</text>
        <text x="125" y="54" textAnchor="middle" fill="#9b3a24" fontSize="11" fontWeight="700">+10.25 kJ/mol</text>
        {coupled ? (
          <>
            <text x="202" y="66" textAnchor="middle" fill="#16333a" fontSize="16" fontWeight="700">+</text>
            <rect x="222" y="62" width="122" height="50" rx="6" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
            <text x="283" y="83" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">ATP → AMP + PPi</text>
            <text x="283" y="100" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">−32.2 kJ/mol</text>
            <text x="366" y="66" textAnchor="middle" fill="#16333a" fontSize="16" fontWeight="700">=</text>
            <rect x="386" y="62" width="132" height="44" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.4" />
            <text x="452" y="81" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">NET: −22.0 kJ/mol</text>
            <text x="452" y="96" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Runs Forward ✓</text>
          </>
        ) : (
          <text x="360" y="48" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">
            Uncoupled: +10.25 kJ/mol uphill — reaction CANNOT run forward!
          </text>
        )}
      </svg>
    </div>
  );
}

function M2LO5() {
  const [exp, setExp] = useState(1); // log10(K'eq) from -2 to +2
  const keq = Math.pow(10, exp);
  const dg = -5.7 * exp;
  const prodPct = Math.round((keq / (1 + keq)) * 100);
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <label className="flex items-center gap-2 text-[#50686d] font-semibold">
          Slide equilibrium ratio <strong className="text-[#16333a]">K′eq = [P]/[S]</strong>:
          <input type="range" min={-2} max={2} step={0.5} value={exp} onChange={(e) => setExp(Number(e.target.value))} className="w-36" />
        </label>
        <span className="font-code font-bold text-[#126d5f]">
          K′eq = {keq >= 1 ? keq.toFixed(1) : keq.toFixed(2)} → ΔG°′ = {dg > 0 ? `+${dg.toFixed(1)}` : dg.toFixed(1)} kJ/mol
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-[#b85828]">Reactant [S]: {100 - prodPct}%</span>
          <span className="text-[#126d5f]">Product [P]: {prodPct}%</span>
        </div>
        <div className="h-4 rounded-full overflow-hidden flex border border-[#dcd5c5]">
          <div className="bg-[#b85828] transition-all" style={{ width: `${100 - prodPct}%` }} />
          <div className="bg-[#126d5f] transition-all" style={{ width: `${prodPct}%` }} />
        </div>
        <div className="text-[11px] text-[#50686d]">
          2025 Q6 rule: Every <strong>−5.7 kJ/mol</strong> at 25°C boosts [P]/[S] by <strong>10×</strong>!
        </div>
      </div>
    </div>
  );
}

function M2LO6() {
  return (
    <svg viewBox="0 0 540 124" className="w-full h-auto" role="img" aria-label="Why ATP hydrolysis releases 30.5 kJ per mol">
      <text x="12" y="18" fill="#126d5f" fontSize="11" fontWeight="700">WHY ATP RELEASES −30.5 kJ/mol (IT IS NOT A “MAGIC BOND” — IT’S 4 STABILITY GAINS!)</text>
      {/* ATP molecule */}
      <rect x="14" y="34" width="66" height="44" rx="8" fill="#2d5986" />
      <text x="47" y="60" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Adenosine</text>
      {[96, 134, 172].map((cx, i) => (
        <g key={cx}>
          <line x1={cx - 16} y1="56" x2={cx - 12} y2="56" stroke="#16333a" strokeWidth="2.5" />
          <circle cx={cx} cy="56" r="14" fill={i === 2 ? '#b85828' : '#126d5f'} />
          <text x={cx} y="60" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">P⁻</text>
        </g>
      ))}
      <text x="134" y="94" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">4 crowded negative charges repel!</text>
      <text x="210" y="61" fill="#16333a" fontSize="16" fontWeight="700">→</text>
      {/* 4 drivers */}
      {[
        { t: '1. Charge Repulsion Relief', d: 'Separates crowded − charges', y: 32 },
        { t: '2. Resonance of Free Pi', d: 'Pi spreads electrons over 4 Os', y: 56 },
        { t: '3. Better Water Solvation', d: 'ADP + Pi hydrate more easily', y: 80 },
        { t: '4. Ionization of ADP + H⁺', d: 'Releases H⁺ at pH 7', y: 104 },
      ].map((r) => (
        <g key={r.t}>
          <rect x="234" y={r.y - 12} width="296" height="20" rx="5" fill="#ecf4f0" />
          <text x="242" y={r.y + 2} fill="#126d5f" fontSize="10.5" fontWeight="700">{r.t}:</text>
          <text x="392" y={r.y + 2} fill="#16333a" fontSize="10">{r.d}</text>
        </g>
      ))}
    </svg>
  );
}

function M2LO7() {
  const rows = [
    { name: 'PEP (Glycolysis Step 10)', val: -61.9, w: 96, col: '#b85828' },
    { name: '1,3-BPG (Glycolysis Step 7)', val: -49.3, w: 78, col: '#c46f2b' },
    { name: 'Phosphocreatine (Muscle)', val: -43.0, w: 68, col: '#2d5986' },
    { name: 'ATP → ADP + Pi (MIDDLEMAN!)', val: -30.5, w: 50, col: '#126d5f' },
    { name: 'Glucose 6-phosphate (Low)', val: -13.8, w: 24, col: '#7a8a8e' },
  ];
  return (
    <div className="space-y-1.5">
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">
        Phosphoryl Transfer Waterfall (Higher Donors Hand Phosphate Downhill to Make ATP!)
      </div>
      {rows.map((r) => (
        <div key={r.name} className="grid grid-cols-12 items-center gap-2 text-xs">
          <div className="col-span-5 font-semibold text-[#16333a] truncate">{r.name}</div>
          <div className="col-span-5 h-4 rounded-full bg-[#efeadd] overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${r.w}%`, backgroundColor: r.col }} />
          </div>
          <div className="col-span-2 text-right font-code font-bold" style={{ color: r.col }}>{r.val} kJ</div>
        </div>
      ))}
    </div>
  );
}

function M2LO8() {
  return (
    <svg viewBox="0 0 540 105" className="w-full h-auto" role="img" aria-label="ATP powers reactions via covalent phosphoryl group transfer">
      <rect x="10" y="20" width="146" height="62" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="83" y="44" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">1. Low-Energy Target</text>
      <text x="83" y="64" textAnchor="middle" fill="#16333a" fontSize="11">Glutamate + ATP</text>
      <line x1="160" y1="51" x2="192" y2="51" stroke="#16333a" strokeWidth="2.5" className="bioc-flow" />
      <rect x="196" y="20" width="152" height="62" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
      <text x="272" y="44" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2. Phosphorylated Intermediate</text>
      <text x="272" y="64" textAnchor="middle" fill="#16333a" fontSize="10.5">Glutamyl-P (Activated!) + ADP</text>
      <line x1="352" y1="51" x2="384" y2="51" stroke="#16333a" strokeWidth="2.5" className="bioc-flow" />
      <rect x="388" y="20" width="142" height="62" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
      <text x="459" y="44" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">3. NH₃ Attacks!</text>
      <text x="459" y="64" textAnchor="middle" fill="#16333a" fontSize="11">Glutamine + Pi ✓</text>
      <text x="270" y="98" textAnchor="middle" fill="#50686d" fontSize="10">ATP does NOT just release heat — it covalently transfers a phosphoryl group to create a high-energy intermediate!</text>
    </svg>
  );
}

function M2LO9() {
  const [atpOn, setAtpOn] = useState(true);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#50686d]">Luciferase Reporter Assay (Chemical Energy → Visible Light):</span>
        <button type="button" onClick={() => setAtpOn((v) => !v)} className={`px-3 py-1 rounded-md font-bold cursor-pointer ${atpOn ? 'bg-[#126d5f] text-white' : 'bg-[#50686d] text-white'}`}>
          {atpOn ? 'ATP Present → Glowing! ✦' : 'No ATP → Dark'}
        </button>
      </div>
      <svg viewBox="0 0 540 96" className="w-full h-auto" role="img" aria-label="Luciferase bioluminescence assay driven by ATP">
        <rect x="12" y="18" width="176" height="58" rx="10" fill="#faf7f0" stroke="#dcd5c5" />
        <text x="100" y="42" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">Luciferin + O₂ + {atpOn ? 'ATP ✓' : '0 ATP ✗'}</text>
        <text x="100" y="60" textAnchor="middle" fill="#50686d" fontSize="10">(Mg²⁺ cofactor required)</text>
        <line x1="192" y1="47" x2="236" y2="47" stroke="#16333a" strokeWidth="2.5" className={atpOn ? 'bioc-flow' : undefined} />
        <rect x="240" y="22" width="112" height="50" rx="24" fill="#126d5f" />
        <text x="296" y="51" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">Luciferase</text>
        <line x1="356" y1="47" x2="394" y2="47" stroke="#b85828" strokeWidth="2.5" className={atpOn ? 'bioc-flow' : undefined} />
        <circle cx="460" cy="47" r="32" fill={atpOn ? '#f6cf59' : '#e5dfd0'} fillOpacity={atpOn ? 0.55 : 0.7} className={atpOn ? 'bioc-pulse' : undefined} />
        <text x="460" y="45" textAnchor="middle" fill={atpOn ? '#8c5300' : '#50686d'} fontSize="12" fontWeight="700">{atpOn ? '✦ LIGHT ✦' : 'No Light'}</text>
        <text x="460" y="60" textAnchor="middle" fill="#50686d" fontSize="9.5">{atpOn ? 'AMP + PPi + CO₂' : 'Measures live ATP'}</text>
      </svg>
    </div>
  );
}

export function renderM1M2Visual(loId: string) {
  switch (loId) {
    case 'm1-lo1': return <M1LO1 />;
    case 'm1-lo2': return <M1LO2 />;
    case 'm1-lo3': return <M1LO3 />;
    case 'm1-lo4': return <M1LO4 />;
    case 'm2-lo1': return <M2LO1 />;
    case 'm2-lo2': return <M2LO2 />;
    case 'm2-lo3': return <M2LO3 />;
    case 'm2-lo4': return <M2LO4 />;
    case 'm2-lo5': return <M2LO5 />;
    case 'm2-lo6': return <M2LO6 />;
    case 'm2-lo7': return <M2LO7 />;
    case 'm2-lo8': return <M2LO8 />;
    case 'm2-lo9': return <M2LO9 />;
    default: return null;
  }
}
