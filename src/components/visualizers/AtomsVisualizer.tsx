'use client';

import { useState } from 'react';

type HybridMode = 'sp3' | 'sp2' | 'sp' | 'water';
type DrugKey = 'tramadol' | 'xanomeline' | 'adderall' | 'aspirin';

const HYBRID_INFO: Record<
  HybridMode,
  {
    name: string;
    geometry: string;
    angle: string;
    bonds: string;
    rotatable: boolean;
    plainWhy: string;
    bioExamples: string;
  }
> = {
  sp3: {
    name: 'sp³ Carbon (e.g. CH₄, C–C single)',
    geometry: 'Tetrahedral (3D pyramid)',
    angle: '109.5°',
    bonds: '4 single (σ) bonds · 0 lone pairs',
    rotatable: true,
    plainWhy:
      'Carbon mixes 1 s + 3 p orbitals into 4 identical arms pointing as far apart in 3D space as possible (109.5°). Because a single bond only overlaps head-on along the axis (σ), it spins freely!',
    bioExamples: 'Methane (CH₄), saturated fatty acid tails, amino acid Cα center',
  },
  sp2: {
    name: 'sp² Carbon (e.g. C=C, C=O carbonyl)',
    geometry: 'Trigonal planar (flat triangle)',
    angle: '120°',
    bonds: '3 σ bonds + 1 side-by-side π bond',
    rotatable: false,
    plainWhy:
      'Carbon mixes 1 s + 2 p orbitals into a flat 120° triangle, leaving 1 leftover p-orbital sticking up and down to make the sideways π bond. Twisting snaps the π overlap—so double bonds stay LOCKED flat!',
    bioExamples: 'Cis/trans fatty acids, planar peptide bonds, aromatic rings, DNA bases',
  },
  sp: {
    name: 'sp Carbon (e.g. CO₂, C≡C triple)',
    geometry: 'Linear (straight rod)',
    angle: '180°',
    bonds: '2 σ bonds + 2 perpendicular π bonds',
    rotatable: false,
    plainWhy:
      'Carbon mixes 1 s + 1 p orbital into two opposite arms at 180°, with two perpendicular π clouds locking the bond straight and rigid.',
    bioExamples: 'Carbon dioxide (O=C=O), alkynes (C≡C), nitriles (C≡N)',
  },
  water: {
    name: 'sp³ Oxygen in Water (H₂O)',
    geometry: 'Bent (V-shaped)',
    angle: '104.5°',
    bonds: '2 O–H σ bonds + 2 fat lone pairs',
    rotatable: true,
    plainWhy:
      'Oxygen still has 4 sp³ electron domains, but two of them are unshared lone pairs. Lone pairs sit closer to oxygen and push MUCH harder than shared bonds, squeezing the H–O–H angle down from 109.5° to 104.5°!',
    bioExamples: 'Water (H₂O) — this bent angle creates water’s permanent polar dipole!',
  },
};

const DRUGS: Record<
  DrugKey,
  {
    name: string;
    examRef: string;
    formula: string;
    counts: { C: number; H: number; N: number; O: number; S: number };
    mass: number;
    breakdown: string[];
  }
> = {
  tramadol: {
    name: 'Tramadol (Opioid analgesic)',
    examRef: '2025 Q1',
    formula: 'C₁₆H₂₅NO₂',
    counts: { C: 16, H: 25, N: 1, O: 2, S: 0 },
    mass: 263,
    breakdown: [
      'Benzene ring (6 C, 4 hidden H) + –OCH₃ (1 C, 3 H, 1 O)',
      'Cyclohexane ring (6 C: 4×CH₂ = 8 H, 1 explicit H at junction, 0 H at –OH junction + 1 H on –OH, 1 O)',
      'Side arm –CH₂–N(CH₃)₂ (3 C, 8 H, 1 N)',
      'Total: 16(12) + 25(1) + 14 + 2(16) = 192 + 25 + 14 + 32 = 263 g/mol',
    ],
  },
  xanomeline: {
    name: 'Xanomeline / KarXT (2024 drug)',
    examRef: '2024 Q44',
    formula: 'C₁₄H₂₃N₃OS',
    counts: { C: 14, H: 23, N: 3, O: 1, S: 1 },
    mass: 281,
    breakdown: [
      'Hexyloxy chain –O–(CH₂)₅CH₃: 6 C, 13 H, 1 O',
      'Thiadiazole 5-ring (C₂N₂S): 2 C (0 H!), 2 N, 1 S',
      'N-methyl-tetrahydropyridine ring: 6 C (3×CH₂ + 1×CH + 1×NCH₃ = 10 H), 1 N',
      'Total: 14(12) + 23(1) + 3(14) + 16 + 32 = 168 + 23 + 42 + 16 + 32 = 281 g/mol',
    ],
  },
  adderall: {
    name: 'Amphetamine / Adderall',
    examRef: '2023 Q19',
    formula: 'C₉H₁₃N',
    counts: { C: 9, H: 13, N: 1, O: 0, S: 0 },
    mass: 135,
    breakdown: [
      'Monosubstituted benzene ring: 6 C, 5 hidden H (remember: each unsubstituted benzene corner has ONLY 1 H!)',
      'Propylamine chain –CH₂–CH(NH₂)–CH₃: 3 C, 8 H (2 + 1 + 2 + 3), 1 N',
      'Total: 9(12) + 13(1) + 14 = 108 + 13 + 14 = 135 g/mol',
    ],
  },
  aspirin: {
    name: 'Aspirin (Acetylsalicylic acid)',
    examRef: '2021 Q17',
    formula: 'C₉H₈O₄',
    counts: { C: 9, H: 8, N: 0, O: 4, S: 0 },
    mass: 180,
    breakdown: [
      'Disubstituted benzene ring: 6 C, 4 hidden H',
      'Carboxyl –COOH: 1 C, 1 H, 2 O',
      'Ester –O–CO–CH₃: 2 C, 3 H, 2 O',
      'Total: 9(12) + 8(1) + 4(16) = 108 + 8 + 64 = 180 g/mol',
    ],
  },
};

export function AtomsVisualizer() {
  const [tab, setTab] = useState<'orbitals' | 'skeletal'>('orbitals');
  const [hybrid, setHybrid] = useState<HybridMode>('sp3');
  const [bondAngleDeg, setBondAngleDeg] = useState(0);
  const [drug, setDrug] = useState<DrugKey>('tramadol');
  const [showHidden, setShowHidden] = useState(true);

  const hInfo = HYBRID_INFO[hybrid];
  const dInfo = DRUGS[drug];

  const effectiveAngle = hInfo.rotatable ? bondAngleDeg : Math.min(12, Math.max(-12, (bondAngleDeg - 180) * 0.04));

  return (
    <div className="space-y-5">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('orbitals')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'orbitals'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          1. Hybrid Orbitals &amp; Bond Rotation Lock
        </button>
        <button
          type="button"
          onClick={() => setTab('skeletal')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'skeletal'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          2. Past-Paper Skeletal Molar Mass Decoder
        </button>
      </div>

      {tab === 'orbitals' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 flex flex-col justify-between">
            <div className="flex flex-wrap gap-2 mb-4">
              {(['sp3', 'sp2', 'sp', 'water'] as HybridMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setHybrid(m);
                    setBondAngleDeg(0);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    hybrid === m
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                  }`}
                >
                  {m === 'sp3' ? 'sp³ (109.5°)' : m === 'sp2' ? 'sp² (120°, π bond)' : m === 'sp' ? 'sp (180°)' : 'H₂O (104.5°)'}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 460 250" className="w-full h-auto" role="img" aria-label="Molecular geometry and bond rotation schematic">
              {/* Geometry visual left */}
              {hybrid === 'sp3' ? (
                <g transform="translate(115,125)">
                  <line x1="0" y1="0" x2="0" y2="-75" stroke="#16333a" strokeWidth="4" />
                  <line x1="0" y1="0" x2="-68" y2="38" stroke="#16333a" strokeWidth="4" />
                  <polygon points="0,0 58,42 46,52" fill="#126d5f" />
                  <line x1="0" y1="0" x2="55" y2="-28" stroke="#50686d" strokeWidth="3" strokeDasharray="5 4" />
                  <circle cx="0" cy="0" r="18" fill="#16333a" />
                  <text x="0" y="5" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">C</text>
                  {[
                    [0, -78],
                    [-72, 42],
                    [56, 50],
                    [60, -30],
                  ].map(([hx, hy], idx) => (
                    <g key={idx}>
                      <circle cx={hx} cy={hy} r="12" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
                      <text x={hx} y={hy + 4} textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">H</text>
                    </g>
                  ))}
                  <path d="M 0,-36 A 36,36 0 0,0 -31,18" fill="none" stroke="#b85828" strokeWidth="2" />
                  <text x="-48" y="-26" fill="#b85828" fontSize="12" fontWeight="700">109.5°</text>
                </g>
              ) : null}

              {hybrid === 'sp2' ? (
                <g transform="translate(115,125)">
                  {/* Unhybridized p-orbital */}
                  <ellipse cx="0" cy="-48" rx="16" ry="38" fill="#b85828" fillOpacity="0.22" stroke="#b85828" strokeWidth="1.5" strokeDasharray="4 3" />
                  <ellipse cx="0" cy="48" rx="16" ry="38" fill="#2d5986" fillOpacity="0.22" stroke="#2d5986" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="26" y="-56" fill="#b85828" fontSize="11" fontWeight="600">p orbital (π)</text>
                  <line x1="0" y1="-3" x2="72" y2="-3" stroke="#16333a" strokeWidth="3.5" />
                  <line x1="0" y1="4" x2="72" y2="4" stroke="#b85828" strokeWidth="3" />
                  <line x1="0" y1="0" x2="-58" y2="-42" stroke="#16333a" strokeWidth="3.5" />
                  <line x1="0" y1="0" x2="-58" y2="42" stroke="#16333a" strokeWidth="3.5" />
                  <circle cx="0" cy="0" r="17" fill="#16333a" />
                  <text x="0" y="5" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">C</text>
                  <circle cx="76" cy="0" r="15" fill="#b85828" />
                  <text x="76" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">O</text>
                  <text x="-76" y="-44" fill="#16333a" fontSize="12" fontWeight="700">R₁</text>
                  <text x="-76" y="50" fill="#16333a" fontSize="12" fontWeight="700">R₂</text>
                  <text x="-55" y="4" fill="#126d5f" fontSize="12" fontWeight="700">120°</text>
                </g>
              ) : null}

              {hybrid === 'sp' ? (
                <g transform="translate(115,125)">
                  <line x1="-82" y1="-5" x2="82" y2="-5" stroke="#b85828" strokeWidth="2.5" />
                  <line x1="-82" y1="0" x2="82" y2="0" stroke="#16333a" strokeWidth="3.5" />
                  <line x1="-82" y1="5" x2="82" y2="5" stroke="#2d5986" strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="17" fill="#16333a" />
                  <text x="0" y="5" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">C</text>
                  <circle cx="-82" cy="0" r="15" fill="#b85828" />
                  <text x="-82" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">O</text>
                  <circle cx="82" cy="0" r="15" fill="#b85828" />
                  <text x="82" y="5" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">O</text>
                  <path d="M -38,-22 Q 0,-42 38,-22" fill="none" stroke="#126d5f" strokeWidth="2" />
                  <text x="0" y="-40" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">180° Linear</text>
                </g>
              ) : null}

              {hybrid === 'water' ? (
                <g transform="translate(115,125)">
                  {/* Lone pairs */}
                  <ellipse cx="-26" cy="-42" rx="18" ry="28" transform="rotate(-25 -26 -42)" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" strokeDasharray="4 3" />
                  <ellipse cx="26" cy="-42" rx="18" ry="28" transform="rotate(25 26 -42)" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" strokeDasharray="4 3" />
                  <circle cx="-30" cy="-48" r="3" fill="#b85828" />
                  <circle cx="-20" cy="-53" r="3" fill="#b85828" />
                  <circle cx="30" cy="-48" r="3" fill="#b85828" />
                  <circle cx="20" cy="-53" r="3" fill="#b85828" />
                  <text x="0" y="-82" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">2 Lone Pairs Push Hard!</text>
                  <line x1="0" y1="0" x2="-55" y2="52" stroke="#16333a" strokeWidth="4" />
                  <line x1="0" y1="0" x2="55" y2="52" stroke="#16333a" strokeWidth="4" />
                  <circle cx="0" cy="0" r="19" fill="#b85828" />
                  <text x="0" y="5" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">O (δ−)</text>
                  <circle cx="-58" cy="56" r="13" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
                  <text x="-58" y="60" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">H</text>
                  <circle cx="58" cy="56" r="13" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
                  <text x="58" y="60" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">H</text>
                  <text x="0" y="64" textAnchor="middle" fill="#126d5f" fontSize="13" fontWeight="700">104.5°</text>
                </g>
              ) : null}

              {/* Divider */}
              <line x1="235" y1="20" x2="235" y2="230" stroke="#dcd5c5" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Rotation simulator right */}
              <g transform="translate(348,125)">
                <text x="0" y="-98" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
                  {hInfo.rotatable ? 'BOND ROTATION: FREE (σ ONLY)' : 'BOND ROTATION: LOCKED (π OVERLAP)'}
                </text>
                {/* Left atom fixed */}
                <line x1="-58" y1="0" x2="58" y2="0" stroke="#126d5f" strokeWidth="5" />
                {!hInfo.rotatable ? (
                  <>
                    <rect x="-52" y="-34" width="104" height="16" rx="8" fill="#b85828" fillOpacity="0.3" stroke="#b85828" strokeWidth="1.5" />
                    <rect x="-52" y="18" width="104" height="16" rx="8" fill="#2d5986" fillOpacity="0.3" stroke="#2d5986" strokeWidth="1.5" />
                    <text x="0" y="-22" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">π cloud locks atoms</text>
                  </>
                ) : null}
                <line x1="-58" y1="0" x2="-58" y2="-52" stroke="#16333a" strokeWidth="3.5" />
                <circle cx="-58" cy="-56" r="10" fill="#126d5f" />
                <circle cx="-58" cy="0" r="14" fill="#16333a" />
                <text x="-58" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>

                {/* Right rotating substituent */}
                <g transform={`translate(58,0)`}>
                  <line
                    x1="0"
                    y1="0"
                    x2={Math.sin((effectiveAngle * Math.PI) / 180) * 18}
                    y2={-Math.cos((effectiveAngle * Math.PI) / 180) * 54}
                    stroke="#b85828"
                    strokeWidth="3.5"
                  />
                  <circle
                    cx={Math.sin((effectiveAngle * Math.PI) / 180) * 18}
                    cy={-Math.cos((effectiveAngle * Math.PI) / 180) * 58}
                    r="10"
                    fill="#b85828"
                  />
                  <circle cx="0" cy="0" r="14" fill="#16333a" />
                  <text x="0" y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C</text>
                </g>

                <text x="0" y="92" textAnchor="middle" fill={hInfo.rotatable ? '#126d5f' : '#b85828'} fontSize="12" fontWeight="700">
                  {hInfo.rotatable
                    ? `Rotated ${bondAngleDeg}° freely!`
                    : 'Blocked! Twisting snaps the π bond!'}
                </text>
              </g>
            </svg>

            <div className="mt-4 pt-4 border-t border-[#dcd5c5]">
              <div className="flex justify-between text-xs font-semibold text-[#16333a] mb-1">
                <span>Try twisting the bond axis</span>
                <span className="font-code text-[#126d5f]">{hInfo.rotatable ? `${bondAngleDeg}°` : 'Locked at 0° / 180°'}</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={bondAngleDeg}
                onChange={(e) => setBondAngleDeg(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Selected Geometry</div>
              <h4 className="font-editorial text-xl font-semibold text-[#16333a] mt-1">{hInfo.name}</h4>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#ecf4f0] p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#50686d] font-semibold">Shape</div>
                <div className="font-semibold text-[#16333a] text-sm mt-0.5">{hInfo.geometry}</div>
              </div>
              <div className="rounded-lg bg-[#fbf0e1] p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#50686d] font-semibold">Bond Angle</div>
                <div className="font-code font-bold text-[#b85828] text-lg">{hInfo.angle}</div>
              </div>
            </div>
            <div className="text-sm text-[#16333a] bg-[#faf7f0] border border-[#e5dfd0] rounded-lg p-3.5">
              <div className="font-semibold text-xs uppercase tracking-wider text-[#50686d] mb-1">
                Zero-Background Explanation
              </div>
              {hInfo.plainWhy}
            </div>
            <div className="text-xs text-[#50686d]">
              <strong className="text-[#16333a]">Bond makeup:</strong> {hInfo.bonds}
              <br />
              <strong className="text-[#16333a]">Where in BIOC1600:</strong> {hInfo.bioExamples}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(DRUGS) as DrugKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setDrug(k)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                      drug === k
                        ? 'bg-[#16333a] text-white border-[#16333a]'
                        : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                    }`}
                  >
                    {DRUGS[k].name.split(' ')[0]} ({DRUGS[k].examRef})
                  </button>
                ))}
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#126d5f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={showHidden}
                  onChange={(e) => setShowHidden(e.target.checked)}
                  className="accent-[#126d5f]"
                />
                Show Hidden C &amp; H Count
              </label>
            </div>

            {/* Clean interactive skeletal SVG per exam drug */}
            <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label={`Skeletal formula of ${dInfo.name}`}>
              {drug === 'tramadol' ? (
                <g transform="translate(80,22)">
                  {/* Benzene ring */}
                  <polygon points="80,18 112,36 112,72 80,90 48,72 48,36" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="80" y1="25" x2="105" y2="39" stroke="#16333a" strokeWidth="2" />
                  <line x1="105" y1="69" x2="80" y2="83" stroke="#16333a" strokeWidth="2" />
                  <line x1="55" y1="69" x2="55" y2="39" stroke="#16333a" strokeWidth="2" />
                  {/* Methoxy */}
                  <line x1="112" y1="36" x2="140" y2="20" stroke="#16333a" strokeWidth="2.5" />
                  <text x="148" y="25" fill="#b85828" fontSize="14" fontWeight="700">O</text>
                  <line x1="162" y1="22" x2="188" y2="34" stroke="#16333a" strokeWidth="2.5" />
                  <text x="192" y="40" fill="#16333a" fontSize="13" fontWeight="700">CH₃</text>
                  {/* Bond to cyclohexane */}
                  <line x1="80" y1="90" x2="80" y2="120" stroke="#16333a" strokeWidth="2.5" />
                  {/* Cyclohexane */}
                  <polygon points="80,120 112,138 112,174 80,192 48,174 48,138" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  {/* OH */}
                  <line x1="80" y1="120" x2="52" y2="102" stroke="#16333a" strokeWidth="3.5" />
                  <text x="24" y="106" fill="#b85828" fontSize="13" fontWeight="700">HO</text>
                  {/* Explicit H & side arm */}
                  <line x1="112" y1="138" x2="112" y2="114" stroke="#16333a" strokeWidth="2" strokeDasharray="3 2" />
                  <text x="108" y="110" fill="#126d5f" fontSize="12" fontWeight="700">H</text>
                  <line x1="112" y1="138" x2="145" y2="122" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="145" y1="122" x2="176" y2="140" stroke="#16333a" strokeWidth="2.5" />
                  <text x="179" y="146" fill="#2d5986" fontSize="14" fontWeight="700">N</text>
                  <line x1="192" y1="136" x2="215" y2="122" stroke="#16333a" strokeWidth="2.5" />
                  <text x="218" y="125" fill="#16333a" fontSize="13" fontWeight="700">CH₃</text>
                  <line x1="184" y1="150" x2="184" y2="174" stroke="#16333a" strokeWidth="2.5" />
                  <text x="176" y="188" fill="#16333a" fontSize="13" fontWeight="700">CH₃</text>
                  {showHidden ? (
                    <g fontSize="10" fontWeight="700" fill="#126d5f">
                      <text x="72" y="12">CH</text>
                      <text x="28" y="38">CH</text>
                      <text x="28" y="76">CH</text>
                      <text x="116" y="76">CH</text>
                      <text x="22" y="142">CH₂</text>
                      <text x="22" y="180">CH₂</text>
                      <text x="72" y="205">CH₂</text>
                      <text x="118" y="180">CH₂</text>
                      <text x="138" y="116">CH₂</text>
                    </g>
                  ) : null}
                </g>
              ) : null}

              {drug === 'xanomeline' ? (
                <g transform="translate(28,32)">
                  {/* Hexyloxy zigzag */}
                  <polyline points="20,130 48,114 76,130 104,114 132,130 160,114 184,128" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <text x="188" y="135" fill="#b85828" fontSize="14" fontWeight="700">O</text>
                  <line x1="202" y1="126" x2="225" y2="114" stroke="#16333a" strokeWidth="2.5" />
                  {/* Thiadiazole 5-ring */}
                  <polygon points="225,114 236,82 270,82 280,114 252,134" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <text x="272" y="86" fill="#2d5986" fontSize="13" fontWeight="700">N</text>
                  <text x="282" y="118" fill="#b85828" fontSize="13" fontWeight="700">S</text>
                  <text x="248" y="146" fill="#2d5986" fontSize="13" fontWeight="700">N</text>
                  {/* Tetrahydropyridine ring */}
                  <line x1="236" y1="82" x2="216" y2="56" stroke="#16333a" strokeWidth="2.5" />
                  <polygon points="216,56 232,26 214,-2 180,-2 164,26 182,56" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="211" y1="50" x2="224" y2="27" stroke="#16333a" strokeWidth="2" />
                  <text x="158" y="31" fill="#2d5986" fontSize="14" fontWeight="700">N</text>
                  <line x1="154" y1="26" x2="128" y2="26" stroke="#16333a" strokeWidth="2.5" />
                  <text x="102" y="31" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
                  {showHidden ? (
                    <g fontSize="10" fontWeight="700" fill="#126d5f">
                      <text x="6" y="146">CH₃</text>
                      <text x="40" y="108">CH₂</text>
                      <text x="68" y="146">CH₂</text>
                      <text x="96" y="108">CH₂</text>
                      <text x="124" y="146">CH₂</text>
                      <text x="152" y="108">CH₂</text>
                      <text x="236" y="28">CH</text>
                      <text x="216" y="-6">CH₂</text>
                      <text x="166" y="-6">CH₂</text>
                      <text x="174" y="72">CH₂</text>
                    </g>
                  ) : null}
                </g>
              ) : null}

              {drug === 'adderall' ? (
                <g transform="translate(80,45)">
                  <polygon points="50,20 88,42 88,86 50,108 12,86 12,42" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="50" y1="28" x2="80" y2="46" stroke="#16333a" strokeWidth="2" />
                  <line x1="80" y1="82" x2="50" y2="99" stroke="#16333a" strokeWidth="2" />
                  <line x1="20" y1="82" x2="20" y2="46" stroke="#16333a" strokeWidth="2" />
                  <polyline points="88,42 132,20 176,44 218,22" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="176" y1="44" x2="176" y2="84" stroke="#16333a" strokeWidth="2.5" />
                  <text x="166" y="100" fill="#2d5986" fontSize="14" fontWeight="700">NH₂</text>
                  {showHidden ? (
                    <g fontSize="10" fontWeight="700" fill="#126d5f">
                      <text x="42" y="13">CH</text>
                      <text x="-8" y="45">CH</text>
                      <text x="-8" y="90">CH</text>
                      <text x="42" y="122">CH</text>
                      <text x="94" y="90">CH</text>
                      <text x="122" y="13">CH₂</text>
                      <text x="168" y="34">CH</text>
                      <text x="220" y="25">CH₃</text>
                    </g>
                  ) : null}
                </g>
              ) : null}

              {drug === 'aspirin' ? (
                <g transform="translate(75,38)">
                  <polygon points="60,24 98,46 98,90 60,112 22,90 22,46" fill="none" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="60" y1="32" x2="90" y2="50" stroke="#16333a" strokeWidth="2" />
                  <line x1="90" y1="86" x2="60" y2="103" stroke="#16333a" strokeWidth="2" />
                  <line x1="30" y1="86" x2="30" y2="50" stroke="#16333a" strokeWidth="2" />
                  {/* COOH */}
                  <line x1="98" y1="46" x2="136" y2="24" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="133" y1="24" x2="133" y2="-4" stroke="#16333a" strokeWidth="2" />
                  <line x1="139" y1="24" x2="139" y2="-4" stroke="#16333a" strokeWidth="2" />
                  <text x="130" y="-8" fill="#b85828" fontSize="13" fontWeight="700">O</text>
                  <line x1="136" y1="24" x2="168" y2="42" stroke="#16333a" strokeWidth="2.5" />
                  <text x="172" y="48" fill="#b85828" fontSize="13" fontWeight="700">OH</text>
                  {/* Ester */}
                  <line x1="98" y1="90" x2="134" y2="112" stroke="#16333a" strokeWidth="2.5" />
                  <text x="137" y="118" fill="#b85828" fontSize="13" fontWeight="700">O</text>
                  <line x1="152" y1="110" x2="180" y2="94" stroke="#16333a" strokeWidth="2.5" />
                  <line x1="177" y1="94" x2="177" y2="68" stroke="#16333a" strokeWidth="2" />
                  <line x1="183" y1="94" x2="183" y2="68" stroke="#16333a" strokeWidth="2" />
                  <text x="174" y="64" fill="#b85828" fontSize="13" fontWeight="700">O</text>
                  <line x1="180" y1="94" x2="212" y2="112" stroke="#16333a" strokeWidth="2.5" />
                  <text x="214" y="118" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
                  {showHidden ? (
                    <g fontSize="10" fontWeight="700" fill="#126d5f">
                      <text x="52" y="17">CH</text>
                      <text x="2" y="49">CH</text>
                      <text x="2" y="94">CH</text>
                      <text x="52" y="126">CH</text>
                    </g>
                  ) : null}
                </g>
              ) : null}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">Past Paper {dInfo.examRef}</div>
                <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{dInfo.name}</h4>
              </div>
              <div className="text-right">
                <div className="font-code text-2xl font-bold text-[#126d5f]">{dInfo.mass} g/mol</div>
                <div className="font-code text-xs text-[#50686d]">{dInfo.formula}</div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center">
              {(
                [
                  ['C (12)', dInfo.counts.C],
                  ['H (1)', dInfo.counts.H],
                  ['N (14)', dInfo.counts.N],
                  ['O (16)', dInfo.counts.O],
                  ['S (32)', dInfo.counts.S],
                ] as const
              ).map(([lbl, cnt]) => (
                <div key={lbl} className="rounded-lg bg-[#ecf4f0] py-2 px-1">
                  <div className="text-[10px] font-bold text-[#50686d]">{lbl}</div>
                  <div className="font-code font-bold text-base text-[#16333a]">{cnt}</div>
                </div>
              ))}
            </div>

            <ol className="space-y-2 text-sm text-[#16333a] list-decimal list-inside">
              {dInfo.breakdown.map((step, i) => (
                <li key={i} className="leading-snug">{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
