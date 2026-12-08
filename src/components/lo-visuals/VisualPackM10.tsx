'use client';

import { useState } from 'react';

// ============================================================================
// LO 10.1: Interactive 4-Step Cheek DNA Extraction Tube Simulator
// ============================================================================
const EXT_STEPS = [
  {
    n: 1,
    lbl: '1. 1% SDS (Soap)',
    what: 'Dissolves oily phospholipid cell & nuclear membranes (lysis) + denatures proteins (2025 Q11).',
    tubeTop: 'Lysed Cell Soup',
    tubeBot: 'Membranes Burst ✓',
    col: '#b85828',
  },
  {
    n: 2,
    lbl: '2. Protease (55°C)',
    what: 'Chews up histone & cellular proteins wrapped around DNA so clean naked DNA floats free (2024 Q37).',
    tubeTop: 'Protein Fragments',
    tubeBot: 'Naked DNA Free ✓',
    col: '#6b3fa0',
  },
  {
    n: 3,
    lbl: '3. Na⁺ Salt (NaCl)',
    what: 'Positive Na⁺ ions coat & neutralize the negative PO₄⁻ DNA backbone so strands stop repelling each other (2022 Q44).',
    tubeTop: 'Na⁺ Coats PO₄⁻',
    tubeBot: 'Repulsion Shielded ✓',
    col: '#2d5986',
  },
  {
    n: 4,
    lbl: '4. Ice-Cold Ethanol',
    what: 'Nonpolar ethanol lowers DNA solubility in water → white DNA strands precipitate at the interface while carbs/proteins stay in aqueous layer (2025 Q12, 2024 Q36)!',
    tubeTop: 'Cold Ethanol (DNA Spools!)',
    tubeBot: 'Aqueous (Carbs & Proteins)',
    col: '#126d5f',
  },
];

function M10LO1() {
  const [stepIdx, setStepIdx] = useState(3);
  const st = EXT_STEPS[stepIdx];

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {EXT_STEPS.map((s, i) => (
          <button
            key={s.n}
            type="button"
            onClick={() => setStepIdx(i)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              stepIdx === i ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
            style={stepIdx === i ? { backgroundColor: s.col, borderColor: s.col } : undefined}
          >
            {s.lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <svg viewBox="0 0 260 144" className="sm:col-span-5 w-full h-auto" role="img" aria-label={`DNA extraction tube at ${st.lbl}`}>
          {/* Test tube */}
          <path d="M 76,12 L 76,104 Q 76,132 130,132 Q 184,132 184,104 L 184,12" fill="#fffefa" stroke="#16333a" strokeWidth="2.8" />
          {/* Lower aqueous liquid */}
          <path d="M 78,68 L 78,104 Q 78,129 130,129 Q 182,129 182,104 L 182,68 Z" fill={stepIdx === 0 ? '#fbf0e1' : '#eaf0f7'} />
          {/* Top Ethanol phase on step 4 */}
          {stepIdx === 3 ? (
            <>
              <rect x="78" y="28" width="104" height="40" fill="#ecf4f0" />
              <path d="M 94,66 Q 112,52 130,64 Q 148,74 166,58" fill="none" stroke="#126d5f" strokeWidth="3.6" className="bioc-pulse" />
              <text x="130" y="48" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="800">Cold EtOH</text>
              <text x="130" y="62" textAnchor="middle" fill="#16333a" fontSize="9" fontWeight="800">White DNA!</text>
            </>
          ) : (
            <>
              <text x="130" y="52" textAnchor="middle" fill={st.col} fontSize="10" fontWeight="800">
                + {st.lbl.slice(3)}
              </text>
              <line x1="130" y1="58" x2="130" y2="82" stroke={st.col} strokeWidth="2.5" className="bioc-flow" />
            </>
          )}
          <text x="130" y="102" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">{st.tubeBot}</text>
          <text x="206" y="54" fill={st.col} fontSize="10" fontWeight="800">Step {st.n}/4</text>
        </svg>

        <div className="sm:col-span-7 space-y-2 bg-white rounded-lg border border-[#e5dfd0] p-3">
          <div className="font-bold text-sm" style={{ color: st.col }}>{st.lbl}</div>
          <div className="text-[#16333a] leading-relaxed">{st.what}</div>
          <div className="text-[11px] font-semibold text-[#50686d]">
            Memory chain: <strong>SDS bursts wall → Protease strips histones → Na⁺ neutralizes PO₄⁻ → Cold EtOH precipitates DNA!</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// LO 10.2: PCR Thermal Cycler + Live Cycle Counter (2ⁿ vs 2ⁿ⁺¹) + RT-PCR
// ============================================================================
function M10LO2() {
  const [tab, setTab] = useState<'cycler' | 'rt'>('cycler');
  const [cycles, setCycles] = useState(3);
  const duplexes = Math.pow(2, cycles);
  const totalStrands = duplexes * 2;
  const newStrands = totalStrands - 2;

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTab('cycler')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'cycler' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Thermal Cycler &amp; 2ⁿ Strand Counter (2025 Q13, 2020 Q30)
        </button>
        <button
          type="button"
          onClick={() => setTab('rt')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'rt' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. Standard PCR vs. RT-PCR (mRNA → cDNA · 2024 Q38)
        </button>
      </div>

      {tab === 'cycler' ? (
        <div className="space-y-2.5">
          <svg viewBox="0 0 560 118" className="w-full min-w-[440px] h-auto" role="img" aria-label="PCR 3 temperature steps: 95C Denature, 55C Anneal, 72C Extend">
            <polyline points="24,26 158,26 202,88 338,88 378,56 534,56" fill="none" stroke="#16333a" strokeWidth="3.5" />
            <rect x="28" y="14" width="128" height="24" rx="6" fill="#b85828" />
            <text x="92" y="30" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">1. Denature 95°C</text>
            <text x="92" y="54" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Breaks H-bonds (2024 Q39)</text>

            <rect x="206" y="74" width="130" height="24" rx="6" fill="#2d5986" />
            <text x="271" y="90" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">2. Anneal 50–65°C</text>
            <text x="271" y="112" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">ssDNA primers bind (2024 Q15)</text>

            <rect x="384" y="42" width="144" height="24" rx="6" fill="#126d5f" />
            <text x="456" y="58" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">3. Extend 72°C (Taq!)</text>
            <text x="456" y="82" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">Taq copies 5′→3′ (2025 Q13)</text>
          </svg>

          <div className="rounded-lg bg-white border border-[#e5dfd0] p-3 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 font-bold text-[#16333a] flex-1 min-w-[200px]">
                <span>PCR Cycles (n = {cycles}):</span>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={1}
                  value={cycles}
                  onChange={(e) => setCycles(Number(e.target.value))}
                  className="flex-1"
                />
              </label>
              <span className="text-[11px] font-semibold text-[#50686d]">Starting from 1 dsDNA duplex (2 original strands)</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2">
                <div className="font-code text-base font-extrabold text-[#126d5f]">{duplexes}</div>
                <div className="text-[10.5px] font-bold text-[#16333a]">dsDNA Duplexes (2ⁿ)</div>
              </div>
              <div className="rounded-lg bg-[#eaf0f7] border border-[#c4d5e8] p-2">
                <div className="font-code text-base font-extrabold text-[#2d5986]">{totalStrands}</div>
                <div className="text-[10.5px] font-bold text-[#16333a]">Total Single Strands (2ⁿ⁺¹)</div>
              </div>
              <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] p-2">
                <div className="font-code text-base font-extrabold text-[#b85828]">{newStrands}</div>
                <div className="text-[10.5px] font-bold text-[#16333a]">NEW Strands (2ⁿ⁺¹ − 2 · 2020 Q30!)</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <svg viewBox="0 0 560 110" className="w-full min-w-[440px] h-auto" role="img" aria-label="Standard PCR vs Reverse Transcription PCR">
          <rect x="8" y="10" width="264" height="90" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
          <text x="140" y="30" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">Standard Genomic PCR</text>
          <text x="140" y="52" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Template: dsDNA · Enzyme: Taq Pol</text>
          <text x="140" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Primers: ssDNA oligos (NOT RNA!)</text>
          <text x="140" y="89" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Why Taq? Thermostable at 95°C!</text>

          <rect x="288" y="10" width="264" height="90" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
          <text x="420" y="30" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="800">RT-PCR (Gene Expression / RNA Virus)</text>
          <text x="420" y="52" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">mRNA ──(Reverse Transcr.)──▶ cDNA</text>
          <text x="420" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Then amplify cDNA by normal PCR!</text>
          <text x="420" y="89" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">2024 Q38: RT makes cDNA from RNA!</text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 10.3: Interactive Agarose Gel Electrophoresis & STR Paternity Solver
// ============================================================================
function M10LO3() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-[#50686d]">Solve a Real STR Paternity Gel (2020 Q28 · Click Steps 1 → 2):</span>
        <div className="flex flex-wrap gap-1.5">
          {[
            [0, 'Raw Gel'],
            [1, 'Step 1: Cross off Mom’s Band'],
            [2, 'Step 2: Match Obligate Dad!'],
          ].map(([s, lbl]) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s as 0 | 1 | 2)}
              className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${
                step === s ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <svg viewBox="0 0 360 164" className="sm:col-span-7 w-full h-auto" role="img" aria-label="Interactive agarose gel electrophoresis STR paternity test">
          <rect x="8" y="8" width="344" height="148" rx="10" fill="#18272d" />
          <text x="18" y="25" fill="#e4b6a7" fontSize="10" fontWeight="800">− Cathode (Wells)</text>
          <text x="342" y="148" textAnchor="end" fill="#7be3cf" fontSize="10" fontWeight="800">+ Red Anode (Shorter = Faster ↓)</text>

          {/* Lane headers */}
          {[
            { x: 56, l: 'Mom' },
            { x: 118, l: 'Child' },
            { x: 184, l: 'Man 1' },
            { x: 248, l: 'Man 2' },
            { x: 310, l: 'Man 3' },
          ].map((ln) => (
            <g key={ln.l}>
              <rect x={ln.x - 16} y="32" width="32" height="7" rx="2" fill="#324b54" />
              <text x={ln.x} y="48" textAnchor="middle" fill="#d2e2e8" fontSize="9.5" fontWeight="700">{ln.l}</text>
            </g>
          ))}

          {/* Mom bands: 66 (shared with child), 96 */}
          <rect x="40" y="66" width="32" height="6" rx="2" fill={step >= 1 ? '#648fa0' : '#d2e2e8'} />
          <rect x="40" y="96" width="32" height="6" rx="2" fill="#d2e2e8" />

          {/* Child bands: 66 (from Mom), 106 (from Dad!) */}
          <rect x="102" y="66" width="32" height="6" rx="2" fill={step >= 1 ? '#648fa0' : '#f5b878'} />
          {step >= 1 ? <line x1="98" y1="64" x2="138" y2="74" stroke="#e4b6a7" strokeWidth="2.2" /> : null}
          <rect x="102" y="106" width="32" height="6" rx="2" fill={step === 2 ? '#7be3cf' : '#f5b878'} className={step >= 1 ? 'bioc-pulse' : ''} />

          {/* Man 1: 58, 84 (NO 106) */}
          <rect x="168" y="58" width="32" height="6" rx="2" fill="#d2e2e8" opacity={step === 2 ? 0.35 : 1} />
          <rect x="168" y="84" width="32" height="6" rx="2" fill="#d2e2e8" opacity={step === 2 ? 0.35 : 1} />

          {/* Man 2: 76, 106 (MATCHES CHILD'S OBLIGATE BAND!) */}
          <rect x="232" y="76" width="32" height="6" rx="2" fill="#d2e2e8" />
          <rect x="232" y="106" width="32" height="6" rx="2" fill={step === 2 ? '#7be3cf' : '#d2e2e8'} />

          {/* Man 3: 66, 92 (NO 106) */}
          <rect x="294" y="66" width="32" height="6" rx="2" fill="#d2e2e8" opacity={step === 2 ? 0.35 : 1} />
          <rect x="294" y="92" width="32" height="6" rx="2" fill="#d2e2e8" opacity={step === 2 ? 0.35 : 1} />

          {/* Highlight dashed guide across obligate band on Step 2 (plenty of vertical margin above Red Anode!) */}
          {step === 2 ? (
            <>
              <line x1="96" y1="109" x2="270" y2="109" stroke="#7be3cf" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="248" y="126" textAnchor="middle" fill="#7be3cf" fontSize="9.5" fontWeight="800">MATCH ✓</text>
            </>
          ) : null}
        </svg>

        <div className="sm:col-span-5 space-y-1.5 bg-white rounded-lg border border-[#e5dfd0] p-3">
          <div className="font-bold text-[#126d5f]">
            {step === 0
              ? '3 Gel Electrophoresis Laws'
              : step === 1
                ? 'Step 1: Cross off Maternal Band!'
                : 'Step 2: Man 2 is the Biological Father! ✓'}
          </div>
          <p className="text-[#16333a] leading-relaxed">
            {step === 0
              ? 'Negative PO₄⁻ pulls DNA to the (+) Red Anode. Shorter STR alleles squeeze faster through agarose pores toward the bottom!'
              : step === 1
                ? 'The Child’s upper band aligns with Mom → inherited from Mom! Therefore the LOWER glowing band MUST come from the biological father.'
                : 'Only Man 2 carries that exact shorter obligate STR allele! Man 1 & Man 3 are 100% excluded (even though Man 3 shares Mom’s band!).'}
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// LO 10.4: Direct / Indirect / Sandwich ELISA Well + 1:10 Dilution Multiplier
// ============================================================================
function M10LO4() {
  const [tab, setTab] = useState<'elisa' | 'dilution'>('elisa');
  const [variant, setVariant] = useState<'direct' | 'indirect' | 'sandwich'>('indirect');
  const [blocked, setBlocked] = useState(true);
  const [dilution, setDilution] = useState(10);

  const curveReading = 24; // ng/mL read off standard curve
  const realConc = curveReading * dilution;

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTab('elisa')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'elisa' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Direct / Indirect / Sandwich ELISA + Blocking (2025 Q15–16, 2022 Q47/Q49)
        </button>
        <button
          type="button"
          onClick={() => setTab('dilution')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'dilution' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. Standard Curve &amp; Dilution Factor Math (2020 Q35)
        </button>
      </div>

      {tab === 'elisa' ? (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {([
                ['direct', 'Direct'],
                ['indirect', 'Indirect (2025 Q16)'],
                ['sandwich', 'Sandwich (2022 Q47)'],
              ] as const).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setVariant(id)}
                  className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${
                    variant === id ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setBlocked((v) => !v)}
              className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                blocked ? 'bg-[#2d5986] text-white' : 'bg-[#9b3a24] text-white'
              }`}
            >
              {blocked ? 'BSA Blocking: ON ✓' : 'Skip Blocking: False Positive! ✗'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            {/* Proven zero-overlap viewBox 420×226 Sandwich/Indirect/Direct well geometry */}
            <div className="lg:col-span-7 rounded-xl bg-white border border-[#e5dfd0] p-2">
              <svg viewBox="0 0 420 226" className="w-full h-auto" role="img" aria-label={`ELISA well diagram showing ${variant} ELISA`}>
                <rect x="55" y="6" width="310" height="22" rx="11" fill="#ecf4f0" stroke="#126d5f" />
                <text x="210" y="21" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">
                  Add TMB Chromogen → Enzyme Produces Color!
                </text>

                <path d="M 24,38 L 24,194 Q 24,206 36,206 L 384,206 Q 396,206 396,194 L 396,38" fill="#faf7f0" stroke="#16333a" strokeWidth="3" />
                <text x="210" y="221" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">Sticky Polystyrene ELISA Well</text>

                {blocked ? (
                  <g>
                    {[54, 84, 336, 366].map((cx) => (
                      <g key={cx}>
                        <circle cx={cx} cy="194" r="8.5" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.4" />
                        <text x={cx} y="197" textAnchor="middle" fill="#2d5986" fontSize="8" fontWeight="700">BSA</text>
                      </g>
                    ))}
                    <text x="69" y="177" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">Blocked ✓</text>
                  </g>
                ) : (
                  <g>
                    <circle cx="69" cy="188" r="10.5" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.6" />
                    <text x="69" y="192" textAnchor="middle" fill="#9b3a24" fontSize="9.5" fontWeight="700">HRP</text>
                    <text x="69" y="159" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">Sticks to</text>
                    <text x="69" y="171" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">bare wall!</text>
                  </g>
                )}

                {variant === 'sandwich' ? (
                  <g>
                    <path d="M 210,202 L 210,184 M 210,184 L 196,173 M 210,184 L 224,173" stroke="#16333a" strokeWidth="3" fill="none" />
                    <text x="234" y="185" fill="#16333a" fontSize="10.5" fontWeight="700">Capture Ab</text>
                    <text x="234" y="197" fill="#50686d" fontSize="9.5" fontWeight="600">(Unconjugated)</text>
                  </g>
                ) : null}

                <circle cx="210" cy={variant === 'sandwich' ? 161 : 190} r={variant === 'sandwich' ? 12 : 13} fill="#b85828" />
                <text x="210" y={variant === 'sandwich' ? 165 : 194} textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">Ag</text>

                <g transform={`translate(0, ${variant === 'sandwich' ? -28 : 0})`}>
                  <path d="M 210,176 L 210,156 M 210,156 L 194,142 M 210,156 L 226,142" stroke="#126d5f" strokeWidth="3.2" fill="none" />
                  <text x="178" y="159" textAnchor="end" fill="#126d5f" fontSize="11" fontWeight="700">1° Ab</text>

                  {variant === 'direct' ? (
                    <g>
                      <circle cx="210" cy="126" r="13" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                      <text x="210" y="130" textAnchor="middle" fill="#8c5300" fontSize="10" fontWeight="800">HRP</text>
                      <text x="234" y="130" fill="#b85828" fontSize="11" fontWeight="700">1× TMB Color</text>
                    </g>
                  ) : (
                    <g>
                      <path d="M 194,142 L 174,124 M 174,124 L 162,112 M 174,124 L 186,112" stroke="#2d5986" strokeWidth="2.8" fill="none" />
                      <path d="M 226,142 L 246,124 M 246,124 L 234,112 M 246,124 L 258,112" stroke="#2d5986" strokeWidth="2.8" fill="none" />
                      <circle cx="172" cy="96" r="12" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                      <text x="172" y="100" textAnchor="middle" fill="#8c5300" fontSize="9.5" fontWeight="800">HRP</text>
                      <circle cx="248" cy="96" r="12" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                      <text x="248" y="100" textAnchor="middle" fill="#8c5300" fontSize="9.5" fontWeight="800">HRP</text>
                      <text x="268" y="100" fill="#2d5986" fontSize="10.5" fontWeight="700">2° Abs Amplify!</text>
                    </g>
                  )}
                </g>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-2 bg-white rounded-xl border border-[#e5dfd0] p-3">
              <div className="font-bold text-[#126d5f]">
                {variant === 'direct'
                  ? 'Direct ELISA (Fastest, 1× Signal)'
                  : variant === 'indirect'
                    ? 'Indirect ELISA (2025 Q16 Favorite!)'
                    : 'Sandwich ELISA (Highest Specificity · 2022 Q47)'}
              </div>
              <p className="text-[#16333a] leading-relaxed">
                {variant === 'direct'
                  ? 'HRP enzyme is linked directly onto the Primary (1°) Ab. Fewer steps, but no secondary signal amplification.'
                  : variant === 'indirect'
                    ? 'Enzyme is linked to the SECONDARY (2°) Ab! Multiple 2° Abs bind each 1° Ab → huge signal amplification!'
                    : 'An UNCONJUGATED capture Ab coats the well first, trapping the antigen between two specific antibodies.'}
              </p>
              <div className={`rounded-lg px-2.5 py-2 border ${blocked ? 'bg-[#ecf4f0] border-[#b8d8cc] text-[#126d5f]' : 'bg-[#fbe9e4] border-[#e4b6a7] text-[#9b3a24]'}`}>
                <strong>{blocked ? 'Blocking ON:' : '2025 Q15 Trap:'}</strong>{' '}
                {blocked
                  ? 'BSA coats bare plastic so ONLY true antigen captures HRP. Color comes from TMB chromogen (2022 Q49)!'
                  : 'Skipping BSA lets enzyme-linked Abs stick straight to bare plastic → FALSE POSITIVE color in negative controls!'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[#50686d]">Select serum dilution before reading the standard curve (2020 Q35):</span>
            <div className="flex gap-1.5">
              {[1, 5, 10, 20].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDilution(d)}
                  className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                    dilution === d ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  {d === 1 ? 'Undiluted (1×)' : `1:${d} Diluted`}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 560 116" className="w-full min-w-[440px] h-auto" role="img" aria-label="ELISA standard curve and dilution factor multiplier">
            {/* Axes */}
            <line x1="48" y1="96" x2="268" y2="96" stroke="#16333a" strokeWidth="2" />
            <line x1="48" y1="16" x2="48" y2="96" stroke="#16333a" strokeWidth="2" />
            <line x1="48" y1="96" x2="256" y2="20" stroke="#126d5f" strokeWidth="2.8" />
            {/* Sample point on linear standard curve: A450 = 0.60 → 24 ng/mL */}
            <line x1="48" y1="54" x2="162" y2="54" stroke="#b85828" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="162" y1="54" x2="162" y2="96" stroke="#b85828" strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="162" cy="54" r="5.5" fill="#b85828" />
            <text x="162" y="110" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="800">24 ng/mL (in well)</text>
            <text x="24" y="58" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">A₄₅₀</text>
            <text x="158" y="22" fill="#126d5f" fontSize="10.5" fontWeight="800">Linear Standard Curve</text>

            {/* Formula box */}
            <rect x="296" y="16" width="252" height="84" rx="10" fill="#fffefa" stroke="#2d5986" strokeWidth="1.8" />
            <text x="422" y="38" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">Original Serum Concentration:</text>
            <text x="422" y="64" textAnchor="middle" fill="#16333a" fontSize="14" fontWeight="800">
              {curveReading} ng/mL × {dilution} = {realConc} ng/mL
            </text>
            <text x="422" y="86" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">
              NEVER forget to multiply by the dilution factor!
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}

export function renderM10Visual(loId: string) {
  switch (loId) {
    case 'm10-lo1': return <M10LO1 />;
    case 'm10-lo2': return <M10LO2 />;
    case 'm10-lo3': return <M10LO3 />;
    case 'm10-lo4': return <M10LO4 />;
    default: return null;
  }
}
