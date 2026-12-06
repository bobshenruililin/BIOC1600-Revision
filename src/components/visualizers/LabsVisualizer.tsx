'use client';

import { useState } from 'react';

const EXTRACTION_STEPS = [
  {
    name: '1. Cell Lysis — 1% SDS Detergent',
    reagent: 'SDS (Sodium Dodecyl Sulfate)',
    what: 'Dissolves the phospholipid plasma membrane and nuclear envelope, releasing DNA into solution (2025 Q11, 2024 Q36!).',
    why: 'SDS is amphipathic (hydrophobic tail + charged head), so it breaks up lipid bilayers just like dish soap cuts grease.',
  },
  {
    name: '2. Salt Addition — NaCl / Chelex',
    reagent: 'Na⁺ cations',
    what: 'Neutralizes the negatively charged phosphate backbone of DNA so DNA strands stop repelling each other.',
    why: 'Also helps strip proteins away from DNA so strands can clump together in the next step.',
  },
  {
    name: '3. Precipitation — Ice-Cold 95% Ethanol',
    reagent: 'Cold Ethanol (EtOH)',
    what: 'Reduces DNA solubility so white thread-like DNA precipitates out of water for centrifugation (2025 Q12, 2024 Q37!).',
    why: 'DNA loves polar water; adding less-polar cold ethanol strips its hydration shell and forces DNA out of solution.',
  },
];

const PCR_STAGES = [
  {
    id: 'denature',
    label: '1. Denaturation (94–95°C)',
    temp: 95,
    color: '#b85828',
    what: 'High heat breaks the hydrogen bonds between base pairs, unzipping dsDNA into two single strands (2024 Q39!).',
  },
  {
    id: 'anneal',
    label: '2. Annealing (50–65°C)',
    temp: 55,
    color: '#2d5986',
    what: 'Temperature drops just below primer Tₘ so short forward & reverse primers hydrogen-bond to their exact complementary sites (2024 Q15!).',
  },
  {
    id: 'extend',
    label: '3. Extension (72°C)',
    temp: 72,
    color: '#126d5f',
    what: 'Heat-stable Taq DNA polymerase works at its optimal 72°C to synthesize new complementary strands 5′→3′ using dNTPs (2025 Q13, 2024 Q38!).',
  },
];

export function LabsVisualizer() {
  const [tab, setTab] = useState<'pcr' | 'gel' | 'elisa'>('pcr');
  const [extractIdx, setExtractIdx] = useState(0);
  const [pcrStageIdx, setPcrStageIdx] = useState(2);
  const [cycles, setCycles] = useState(10);
  const [skipBlocking, setSkipBlocking] = useState(false);
  const [elisaType, setElisaType] = useState<'indirect' | 'sandwich'>('indirect');
  const [sampleOd, setSampleOd] = useState(0.75);

  const stage = PCR_STAGES[pcrStageIdx];
  const copies = Math.pow(2, cycles);
  // Linear ELISA calibration: OD = 0.015 * conc(ng/mL) + 0.05  => conc = (OD - 0.05) / 0.015
  const estimatedConc = Math.max(0, (sampleOd - 0.05) / 0.015);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['pcr', '1. DNA Extraction & PCR Thermal Cycler'],
          ['gel', '2. STR Paternity / Forensic Gel Solver (2020 Q28)'],
          ['elisa', '3. Quantitative Indirect ELISA & Blocking Simulator'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as 'pcr' | 'gel' | 'elisa')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
              tab === id
                ? 'bg-[#4a6b39] text-white border-[#4a6b39]'
                : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#edf3e9]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'pcr' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* DNA extraction stepper */}
          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a6b39]">Lab 1A · Cheek Cell DNA Extraction</div>
            <div className="space-y-2">
              {EXTRACTION_STEPS.map((st, idx) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setExtractIdx(idx)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    extractIdx === idx
                      ? 'bg-[#edf3e9] border-[#4a6b39]'
                      : 'bg-[#faf7f0] border-[#e5dfd0] hover:bg-[#f2f6ef]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#16333a]">{st.name}</div>
                  {extractIdx === idx ? (
                    <div className="mt-1.5 text-xs text-[#16333a] space-y-1 leading-relaxed">
                      <p>{st.what}</p>
                      <p className="text-[#50686d]">
                        <strong>Why:</strong> {st.why}
                      </p>
                    </div>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          {/* PCR thermal cycler */}
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#4a6b39]">Lab 1B · PCR Thermal Cycler (Click a Phase)</div>
              <span className="font-code text-xs font-bold text-[#16333a]">
                {cycles} cycles → {copies.toLocaleString()}× DNA copies (2ⁿ)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PCR_STAGES.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setPcrStageIdx(idx)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors ${
                    pcrStageIdx === idx
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#edf3e9]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 440 155" className="w-full h-auto" role="img" aria-label="PCR temperature cycle graph">
              {/* Axes */}
              <line x1="44" y1="16" x2="44" y2="132" stroke="#50686d" strokeWidth="1.5" />
              <line x1="44" y1="132" x2="424" y2="132" stroke="#50686d" strokeWidth="1.5" />
              <text x="10" y="34" fill="#50686d" fontSize="10" fontWeight="700">95°C</text>
              <text x="10" y="72" fill="#50686d" fontSize="10" fontWeight="700">72°C</text>
              <text x="10" y="106" fill="#50686d" fontSize="10" fontWeight="700">55°C</text>
              {/* Cycle curve */}
              <polyline
                points="52,32 146,32 174,102 268,102 292,66 398,66"
                fill="none"
                stroke="#16333a"
                strokeWidth="3"
              />
              {/* Highlight active plateau */}
              {pcrStageIdx === 0 ? <rect x="52" y="24" width="96" height="16" rx="4" fill="#b85828" fillOpacity="0.3" stroke="#b85828" strokeWidth="2" /> : null}
              {pcrStageIdx === 1 ? <rect x="172" y="94" width="96" height="16" rx="4" fill="#2d5986" fillOpacity="0.3" stroke="#2d5986" strokeWidth="2" /> : null}
              {pcrStageIdx === 2 ? <rect x="292" y="58" width="106" height="16" rx="4" fill="#126d5f" fillOpacity="0.3" stroke="#126d5f" strokeWidth="2" /> : null}
              <text x="100" y="20" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">(i) Denature 95°C</text>
              <text x="220" y="124" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">(iii) Anneal ~55°C</text>
              <text x="345" y="52" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">(iv) Taq Extend 72°C</text>
            </svg>

            <div className="rounded-lg bg-[#fffefa] border border-[#e5dfd0] p-3.5 text-sm text-[#16333a] leading-relaxed">
              <strong style={{ color: stage.color }}>{stage.label}:</strong> {stage.what}
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Number of PCR Cycles (n)</span>
                <span className="font-code text-[#4a6b39]">n = {cycles} → 2^{cycles} = {copies.toLocaleString()} copies</span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={cycles}
                onChange={(e) => setCycles(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'gel' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a6b39] mb-3">
              Agarose Gel Electrophoresis · STR Paternity Analysis (Smaller Bands Migrate Faster Toward + Anode!)
            </div>
            <svg viewBox="0 0 460 220" className="w-full h-auto" role="img" aria-label="STR paternity agarose gel diagram">
              <rect x="44" y="26" width="388" height="172" rx="8" fill="#1c2a30" />
              {/* Wells & Labels */}
              {[
                { label: 'Mother', x: 88, bands: [72, 132] },
                { label: 'Child', x: 162, bands: [72, 156] },
                { label: 'Man A', x: 236, bands: [96, 132] },
                { label: 'Man B ✓', x: 310, bands: [108, 156] },
                { label: 'Man C', x: 384, bands: [62, 118] },
              ].map((lane) => (
                <g key={lane.label}>
                  <text x={lane.x} y="18" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
                    {lane.label}
                  </text>
                  <rect x={lane.x - 16} y="34" width="32" height="7" rx="2" fill="#3a4f57" />
                  {lane.bands.map((by, idx) => (
                    <rect
                      key={idx}
                      x={lane.x - 18}
                      y={by}
                      width="36"
                      height="6"
                      rx="2"
                      fill={by === 156 ? '#f5b878' : by === 72 ? '#7be3cf' : '#d2e2e8'}
                    />
                  ))}
                </g>
              ))}
              {/* Polarity markers */}
              <text x="20" y="46" fill="#b85828" fontSize="14" fontWeight="700">−</text>
              <text x="18" y="190" fill="#126d5f" fontSize="14" fontWeight="700">+</text>
              <line x1="22" y1="54" x2="22" y2="174" stroke="#50686d" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="238" y="214" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">
                Negatively charged DNA migrates (−) → (+). Shorter STR repeats run farther down!
              </text>
            </svg>
          </div>
          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a6b39]">How to Solve Any STR Gel in 10 Seconds</div>
            <ol className="text-sm text-[#16333a] space-y-2 list-decimal list-inside leading-relaxed">
              <li>Look at the <strong>Child’s</strong> bands (here: top teal band + bottom gold band).</li>
              <li>Cross off every band that matches the <strong>Mother</strong> (top teal band came from Mother).</li>
              <li>The remaining unmatched band (bottom gold band) <strong>MUST come from the biological father</strong> → only <strong>Man B</strong> carries it!</li>
            </ol>
            <div className="rounded-lg bg-[#edf3e9] border border-[#c3d6b9] p-3 text-xs text-[#16333a]">
              <strong>2025 Q14 &amp; 2024 Q41:</strong> Forensic DNA profiling amplifies <strong>STRs / VNTRs</strong> (short/variable tandem repeats) because people inherit different <strong>copy numbers of repeats</strong> (allelic variation) → different PCR fragment lengths on the gel!
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'elisa' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setElisaType('indirect')}
                  className={`px-3 py-1.5 rounded text-xs font-bold border ${
                    elisaType === 'indirect' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  Indirect ELISA (Lab 3 · 2025 Q16)
                </button>
                <button
                  type="button"
                  onClick={() => setElisaType('sandwich')}
                  className={`px-3 py-1.5 rounded text-xs font-bold border ${
                    elisaType === 'sandwich' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  Sandwich ELISA
                </button>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#b85828] cursor-pointer">
                <input
                  type="checkbox"
                  checked={skipBlocking}
                  onChange={(e) => setSkipBlocking(e.target.checked)}
                  className="accent-[#b85828]"
                />
                Skip Blocking Step (2025 Q15!)
              </label>
            </div>

            <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="ELISA well stack schematic">
              {/* Microplate well */}
              <path d="M 60,40 L 60,158 L 400,158 L 400,40" fill={skipBlocking ? '#fbe9e4' : '#fffefa'} stroke="#16333a" strokeWidth="3.5" />
              {/* Blocking BSA layer */}
              {!skipBlocking ? (
                <>
                  {[85, 130, 325, 370].map((bx) => (
                    <g key={bx}>
                      <circle cx={bx} cy="148" r="8" fill="#d9e5d1" stroke="#4a6b39" strokeWidth="1.5" />
                      <text x={bx} y="151" textAnchor="middle" fill="#4a6b39" fontSize="7" fontWeight="700">BSA</text>
                    </g>
                  ))}
                  <text x="112" y="176" textAnchor="middle" fill="#4a6b39" fontSize="10" fontWeight="700">
                    Blocking protein coats empty plastic!
                  </text>
                </>
              ) : (
                <>
                  {/* Non-specific stuck secondary Ab */}
                  {[95, 360].map((nx) => (
                    <g key={nx} transform={`translate(${nx}, 126)`}>
                      <line x1="0" y1="28" x2="0" y2="10" stroke="#b85828" strokeWidth="3" />
                      <line x1="0" y1="10" x2="-10" y2="0" stroke="#b85828" strokeWidth="3" />
                      <line x1="0" y1="10" x2="10" y2="0" stroke="#b85828" strokeWidth="3" />
                      <circle cx="0" cy="-6" r="7" fill="#b85828" />
                      <text x="0" y="-3" textAnchor="middle" fill="white" fontSize="7" fontWeight="700">E</text>
                    </g>
                  ))}
                  <text x="230" y="176" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">
                    FALSE POSITIVE! Antibodies stick straight to empty plastic well!
                  </text>
                </>
              )}

              {/* Target Antigen + Antibody stack in center */}
              {elisaType === 'indirect' ? (
                <g transform="translate(230, 0)">
                  <circle cx="0" cy="146" r="10" fill="#2d5986" />
                  <text x="0" y="149" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">Ag</text>
                  {/* Primary Ab */}
                  <line x1="0" y1="134" x2="0" y2="106" stroke="#16333a" strokeWidth="3" />
                  <line x1="0" y1="120" x2="-12" y2="132" stroke="#16333a" strokeWidth="3" />
                  <line x1="0" y1="120" x2="12" y2="132" stroke="#16333a" strokeWidth="3" />
                  <text x="48" y="122" fill="#16333a" fontSize="10" fontWeight="700">1° Ab (binds Ag)</text>
                  {/* Secondary Ab with Enzyme */}
                  <line x1="0" y1="104" x2="0" y2="74" stroke="#126d5f" strokeWidth="3" />
                  <line x1="0" y1="88" x2="-12" y2="100" stroke="#126d5f" strokeWidth="3" />
                  <line x1="0" y1="88" x2="12" y2="100" stroke="#126d5f" strokeWidth="3" />
                  <circle cx="0" cy="64" r="10" fill="#b85828" />
                  <text x="0" y="67" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="700">HRP</text>
                  <text x="86" y="74" fill="#126d5f" fontSize="10" fontWeight="700">2° Ab + Enzyme (2025 Q16!)</text>
                  <text x="0" y="34" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">
                    Substrate (TMB) → Colored Product (OD₄₅₀)
                  </text>
                </g>
              ) : (
                <g transform="translate(230, 0)">
                  {/* Capture Ab */}
                  <line x1="0" y1="156" x2="0" y2="136" stroke="#4a6b39" strokeWidth="3" />
                  <line x1="0" y1="136" x2="-11" y2="124" stroke="#4a6b39" strokeWidth="3" />
                  <line x1="0" y1="136" x2="11" y2="124" stroke="#4a6b39" strokeWidth="3" />
                  <text x="58" y="144" fill="#4a6b39" fontSize="10" fontWeight="700">Capture Ab</text>
                  {/* Antigen */}
                  <circle cx="0" cy="116" r="10" fill="#2d5986" />
                  <text x="0" y="119" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">Ag</text>
                  {/* Detection Ab */}
                  <line x1="0" y1="104" x2="0" y2="74" stroke="#126d5f" strokeWidth="3" />
                  <line x1="0" y1="88" x2="-11" y2="100" stroke="#126d5f" strokeWidth="3" />
                  <line x1="0" y1="88" x2="11" y2="100" stroke="#126d5f" strokeWidth="3" />
                  <circle cx="0" cy="64" r="10" fill="#b85828" />
                  <text x="0" y="67" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="700">HRP</text>
                  <text x="72" y="76" fill="#126d5f" fontSize="10" fontWeight="700">Detection Ab + Enzyme</text>
                </g>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4a6b39]">Standard Curve Calculator (Lab 3)</div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Measured Absorbance (OD₄₅₀)</span>
                <span className="font-code text-[#126d5f]">{sampleOd.toFixed(2)} AU</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={1.55}
                step={0.05}
                value={sampleOd}
                onChange={(e) => setSampleOd(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="rounded-lg bg-[#ecf4f0] p-3 flex items-baseline justify-between">
              <span className="text-xs font-bold text-[#50686d]">Interpolated Antigen Conc.</span>
              <span className="font-code text-xl font-bold text-[#126d5f]">{estimatedConc.toFixed(1)} ng/mL</span>
            </div>
            <p className="text-xs text-[#16333a] leading-relaxed">
              <strong>Why Indirect ELISA uses a Secondary Antibody (2024 Q40, 2025 Q16):</strong> Multiple enzyme-linked secondary antibodies can bind to one primary antibody, <strong>amplifying the color signal</strong> — and you can reuse one universal enzyme-linked 2° Ab for many different 1° antibodies!
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
