'use client';

import { useState } from 'react';

// ============================================================================
// LO 9.1: Animated Catabolism ↔ Anabolism Battery + Convergent Fuel Funnel
// ============================================================================
function M9LO1() {
  const [tab, setTab] = useState<'battery' | 'funnel'>('battery');
  const [side, setSide] = useState<'cat' | 'ana'>('cat');
  const [fuel, setFuel] = useState<'carb' | 'fat' | 'aa'>('carb');

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTab('battery')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'battery' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Catabolism ↔ Anabolism Battery (2025 Q48)
        </button>
        <button
          type="button"
          onClick={() => setTab('funnel')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'funnel' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. Convergent Metabolic Pool → TCA Hub
        </button>
      </div>

      {tab === 'battery' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSide('cat')}
              className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                side === 'cat' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              Inspect Catabolism (Charges ADP → ATP)
            </button>
            <button
              type="button"
              onClick={() => setSide('ana')}
              className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                side === 'ana' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              Inspect Anabolism (Spends ATP → ADP)
            </button>
          </div>

          <svg viewBox="0 0 560 138" className="w-full min-w-[440px] h-auto" role="img" aria-label="Animated catabolism and anabolism rechargeable ATP cycle">
            <text x="280" y="16" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">
              2025 Q48 EXAM DIAGRAM: LABEL A = ADP (DISCHARGED) · LABEL B = ATP (CHARGED!)
            </text>

            <rect
              x="16"
              y="38"
              width="148"
              height="74"
              rx="12"
              fill={side === 'cat' ? '#ecf4f0' : '#faf7f0'}
              stroke="#126d5f"
              strokeWidth={side === 'cat' ? 3 : 1.6}
            />
            <text x="90" y="62" textAnchor="middle" fill="#126d5f" fontSize="12.5" fontWeight="800">CATABOLISM</text>
            <text x="90" y="80" textAnchor="middle" fill="#16333a" fontSize="10.5">Break Fuel (−ΔG)</text>
            <text x="90" y="96" textAnchor="middle" fill="#50686d" fontSize="9.5">Makes ATP &amp; NADH</text>

            {/* Top ATP arrow */}
            <path d="M 168,54 Q 280,22 392,54" fill="none" stroke="#126d5f" strokeWidth="3.4" className="bioc-flow" />
            <polygon points="388,48 399,56 385,58" fill="#126d5f" />
            <rect x="228" y="25" width="104" height="24" rx="12" fill="#126d5f" />
            <text x="280" y="41" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="800">ATP (Label B)</text>

            {/* Bottom ADP arrow */}
            <path d="M 392,100 Q 280,132 168,100" fill="none" stroke="#b85828" strokeWidth="3.4" className="bioc-flow" />
            <polygon points="172,106 161,98 175,96" fill="#b85828" />
            <rect x="228" y="103" width="104" height="24" rx="12" fill="#b85828" />
            <text x="280" y="119" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="800">ADP (Label A)</text>

            <rect
              x="396"
              y="38"
              width="148"
              height="74"
              rx="12"
              fill={side === 'ana' ? '#fbf0e1' : '#faf7f0'}
              stroke="#b85828"
              strokeWidth={side === 'ana' ? 3 : 1.6}
            />
            <text x="470" y="62" textAnchor="middle" fill="#b85828" fontSize="12.5" fontWeight="800">ANABOLISM</text>
            <text x="470" y="80" textAnchor="middle" fill="#16333a" fontSize="10.5">Build Cell (+ΔG)</text>
            <text x="470" y="96" textAnchor="middle" fill="#50686d" fontSize="9.5">Spends ATP &amp; NADPH</text>
          </svg>

          <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-[#16333a]">
            {side === 'cat' ? (
              <span>
                <strong className="text-[#126d5f]">Catabolism (Convergent · Oxidative):</strong> Breaks glucose, fatty acids, and amino acids into CO₂ + H₂O while harvesting electrons into <strong>NADH/FADH₂</strong> and recharging <strong>ADP + Pi → ATP</strong>.
              </span>
            ) : (
              <span>
                <strong className="text-[#b85828]">Anabolism (Divergent · Reductive):</strong> Uses charged <strong>ATP</strong> + reducing power (<strong>NADPH</strong>) to build proteins, DNA, glycogen, and lipids from small precursors.
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              ['carb', 'Carbohydrates → Pyruvate'],
              ['fat', 'Fats → β-Oxidation'],
              ['aa', 'Proteins → Amino Acids'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFuel(id as typeof fuel)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  fuel === id ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 560 112" className="w-full min-w-[440px] h-auto" role="img" aria-label="Convergent catabolism into Acetyl-CoA and TCA cycle">
            {[
              { id: 'carb', y: 12, lbl: 'Glucose (Glycolysis → Pyruvate)' },
              { id: 'fat', y: 44, lbl: 'Fatty Acids (β-Oxidation)' },
              { id: 'aa', y: 76, lbl: 'Amino Acids (Deamination)' },
            ].map((f) => {
              const active = fuel === f.id;
              return (
                <g key={f.id}>
                  <rect
                    x="12"
                    y={f.y}
                    width="196"
                    height="26"
                    rx="7"
                    fill={active ? '#126d5f' : '#fffefa'}
                    stroke={active ? '#126d5f' : '#dcd5c5'}
                    strokeWidth="1.8"
                  />
                  <text x="110" y={f.y + 17} textAnchor="middle" fill={active ? 'white' : '#16333a'} fontSize="10.5" fontWeight="700">
                    {f.lbl}
                  </text>
                  <line
                    x1="210"
                    y1={f.y + 13}
                    x2="262"
                    y2="56"
                    stroke={active ? '#b85828' : '#c9c1b0'}
                    strokeWidth={active ? 3 : 1.6}
                    className={active ? 'bioc-flow' : ''}
                  />
                </g>
              );
            })}
            <rect x="266" y="34" width="114" height="44" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="2.2" />
            <text x="323" y="54" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">Acetyl-CoA</text>
            <text x="323" y="70" textAnchor="middle" fill="#50686d" fontSize="9.5">Universal 2-C Hub</text>

            <line x1="382" y1="56" x2="416" y2="56" stroke="#126d5f" strokeWidth="2.8" className="bioc-flow" />

            <circle cx="478" cy="56" r="44" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.4" />
            <text x="478" y="48" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">TCA Cycle</text>
            <text x="478" y="64" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">NADH · FADH₂</text>
            <text x="478" y="78" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">→ ETC (~30 ATP)</text>
          </svg>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LO 9.2: 3-Mode Cellular Respiration Studio (Chemiosmosis, PDH Switch, Scorecard)
// ============================================================================
function M9LO2() {
  const [tab, setTab] = useState<'etc' | 'pdh' | 'yield'>('etc');
  const [o2, setO2] = useState(true);
  const [pdhMode, setPdhMode] = useState<'on' | 'off' | 'mutant'>('on');
  const [basis, setBasis] = useState<'acetyl' | 'glucose'>('acetyl');

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {[
          ['etc', '1. Animated Chemiosmosis ETC (2025 Q49–50)'],
          ['pdh', '2. PDH Phosphorylation Switch (2025 Q44, 2020 Q22)'],
          ['yield', '3. Organelle & Yield Scorecard (2024 Q32)'],
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as typeof tab)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              tab === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'etc' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#50686d] font-semibold">Toggle O₂ to watch H⁺ Chemiosmosis vs. Hypoxic Traffic Jam:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setO2(true)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  o2 ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                O₂ Present (Aerobic ✓)
              </button>
              <button
                type="button"
                onClick={() => setO2(false)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  !o2 ? 'bg-[#9b3a24] text-white border-[#9b3a24]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Cut O₂ (Hypoxia! ✗)
              </button>
            </div>
          </div>

          <div className={o2 ? '' : 'bioc-paused'}>
            <svg viewBox="0 0 540 206" className="w-full min-w-[440px] h-auto" role="img" aria-label="Animated mitochondrial ETC and H+ chemiosmosis">
              <rect x="6" y="6" width="528" height="62" rx="8" fill="#eaf0f7" />
              <text x="16" y="24" fill="#2d5986" fontSize="11" fontWeight="700">Intermembrane Space (HIGH [H⁺])</text>
              <rect x="6" y="74" width="528" height="44" rx="6" fill="#fbf0e1" stroke="#e6c7a1" />
              <text x="460" y="93" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Inner Membrane</text>
              <text x="460" y="106" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="600">(Impermeable to H⁺)</text>
              <rect x="6" y="124" width="528" height="76" rx="8" fill="#ecf4f0" />
              <text x="16" y="191" fill="#50686d" fontSize="10.5" fontWeight="600">
                Mitochondrial Matrix (LOW [H⁺]) · Glycolysis happens outside in Cytoplasm!
              </text>

              {/* Electron wire drawn BEHIND Complexes I / III / IV for zero text overlap */}
              <path d="M 69,148 L 69,96 L 163,96 L 257,96 L 257,148" fill="none" stroke="#b85828" strokeWidth="3.2" className="bioc-flow" />

              {[
                { x: 42, lbl: 'I' },
                { x: 136, lbl: 'III' },
                { x: 230, lbl: 'IV' },
              ].map((c) => (
                <g key={c.lbl}>
                  <rect x={c.x} y="66" width="54" height="58" rx="9" fill="#126d5f" />
                  <text x={c.x + 27} y="99" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">{c.lbl}</text>
                </g>
              ))}

              <text x="69" y="167" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">NADH → NAD⁺</text>
              <text x="257" y="167" textAnchor="middle" fill={o2 ? '#126d5f' : '#9b3a24'} fontSize="11" fontWeight="700">
                {o2 ? '½ O₂ + 2H⁺ → H₂O ✓' : 'NO O₂! Jammed ✗'}
              </text>

              <g style={{ opacity: o2 ? 1 : 0.2 }}>
                <g className="bioc-rise">
                  <circle cx="69" cy="56" r="10" fill="#2d5986" />
                  <text x="69" y="60" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">H⁺</text>
                </g>
                <g className="bioc-rise-delay">
                  <circle cx="163" cy="56" r="10" fill="#2d5986" />
                  <text x="163" y="60" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">H⁺</text>
                </g>
                <g className="bioc-rise">
                  <circle cx="257" cy="56" r="10" fill="#2d5986" />
                  <text x="257" y="60" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">H⁺</text>
                </g>
              </g>

              <rect x="336" y="66" width="46" height="42" rx="8" fill="#b85828" />
              <circle cx="359" cy="116" r="22" fill="#fffefa" stroke="#b85828" strokeWidth="3" />
              <g className="bioc-spin">
                <line x1="359" y1="100" x2="359" y2="132" stroke="#b85828" strokeWidth="3" />
                <line x1="343" y1="116" x2="375" y2="116" stroke="#b85828" strokeWidth="3" />
              </g>
              <text x="359" y="24" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">ATP Synthase ↓</text>
              <text x="456" y="167" textAnchor="middle" fill={o2 ? '#126d5f' : '#9b3a24'} fontSize="12" fontWeight="700">
                {o2 ? 'ADP + Pi → ~28 ATP!' : '0 ETC ATP (Stalled)'}
              </text>
              <g style={{ opacity: o2 ? 1 : 0.15 }} className="bioc-fall">
                <circle cx="359" cy="60" r="10" fill="#2d5986" />
                <text x="359" y="64" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">H⁺</text>
              </g>
            </svg>
          </div>
        </div>
      ) : tab === 'pdh' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setPdhMode('on')}
              className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                pdhMode === 'on' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              Fed / Insulin → PDH Active ✓
            </button>
            <button
              type="button"
              onClick={() => setPdhMode('off')}
              className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                pdhMode === 'off' ? 'bg-[#9b3a24] text-white border-[#9b3a24]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              High ATP/NADH → PDH–P Parked OFF ✗
            </button>
            <button
              type="button"
              onClick={() => setPdhMode('mutant')}
              className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                pdhMode === 'mutant' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              Broken Phosphatase (2020 Q22!)
            </button>
          </div>

          <svg viewBox="0 0 600 124" className="w-full min-w-[460px] h-auto" role="img" aria-label="PDH covalent phosphorylation regulation switch">
            <rect x="8" y="28" width="106" height="62" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
            <text x="61" y="55" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">Pyruvate (3C)</text>
            <text x="61" y="73" textAnchor="middle" fill="#50686d" fontSize="9.5">From Glycolysis</text>

            <rect
              x="146"
              y="14"
              width="308"
              height="92"
              rx="12"
              fill={pdhMode === 'on' ? '#ecf4f0' : '#fbe9e4'}
              stroke={pdhMode === 'on' ? '#126d5f' : '#9b3a24'}
              strokeWidth="2.4"
            />
            <text x="300" y="40" textAnchor="middle" fill={pdhMode === 'on' ? '#126d5f' : '#9b3a24'} fontSize="12.5" fontWeight="800">
              {pdhMode === 'on' ? 'PDH (Dephosphorylated) · ON ✓' : 'PDH–P (Phosphorylated) · OFF ✗'}
            </text>
            <text x="300" y="64" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
              {pdhMode === 'on'
                ? 'PDH Phosphatase strips –P (Insulin / Ca²⁺)'
                : pdhMode === 'off'
                  ? 'PDH Kinase adds –P (High ATP / NADH / Ac-CoA)'
                  : 'Phosphatase broken → STUCK phosphorylated!'}
            </text>
            <text x="300" y="88" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">
              Trick: “P = PARKED!” (2025 Q44 · 2024 Q28)
            </text>

            <line
              x1="116"
              y1="59"
              x2="144"
              y2="59"
              stroke={pdhMode === 'on' ? '#126d5f' : '#9b3a24'}
              strokeWidth="3"
              className={pdhMode === 'on' ? 'bioc-flow' : ''}
            />
            <line
              x1="456"
              y1="59"
              x2="484"
              y2="59"
              stroke={pdhMode === 'on' ? '#126d5f' : '#9b3a24'}
              strokeWidth="3"
              strokeDasharray={pdhMode === 'on' ? undefined : '4 4'}
              className={pdhMode === 'on' ? 'bioc-flow' : ''}
            />

            <rect
              x="486"
              y="28"
              width="106"
              height="62"
              rx="10"
              fill={pdhMode === 'on' ? '#ecf4f0' : '#faf7f0'}
              stroke={pdhMode === 'on' ? '#126d5f' : '#9b3a24'}
              strokeWidth="2"
            />
            <text x="539" y="54" textAnchor="middle" fill={pdhMode === 'on' ? '#126d5f' : '#9b3a24'} fontSize="11" fontWeight="800">
              {pdhMode === 'on' ? 'Acetyl-CoA' : 'Acetyl-CoA ↓'}
            </text>
            <text x="539" y="72" textAnchor="middle" fill="#50686d" fontSize="9.5">
              {pdhMode === 'on' ? '+ CO₂ + NADH' : 'Pyr → Lactate ↑'}
            </text>
          </svg>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[#50686d]">Watch the classic HKU multiplier trap (2024 Q32 · 1 Acetyl-CoA vs 1 Glucose):</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setBasis('acetyl')}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  basis === 'acetyl' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Per 1 Acetyl-CoA (1 TCA Turn)
              </button>
              <button
                type="button"
                onClick={() => setBasis('glucose')}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  basis === 'glucose' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Per 1 Full Glucose (×2 Turns!)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="rounded-lg bg-[#eaf0f7] border border-[#c4d5e8] p-2.5">
              <div className="font-bold text-[#2d5986]">1. Glycolysis · CYTOPLASM</div>
              <div className="font-code font-extrabold text-sm text-[#16333a] mt-1">
                {basis === 'acetyl' ? '(Runs before Acetyl-CoA)' : '2 Pyruvate · 2 ATP · 2 NADH'}
              </div>
              <div className="text-[11px] text-[#50686d] mt-0.5">Formula “2-2-2” · O₂ NOT required!</div>
            </div>
            <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] p-2.5">
              <div className="font-bold text-[#b85828]">2. PDH + TCA · MATRIX</div>
              <div className="font-code font-extrabold text-sm text-[#16333a] mt-1">
                {basis === 'acetyl' ? '3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂' : 'PDH: 2 NADH · TCA: 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂'}
              </div>
              <div className="text-[11px] text-[#50686d] mt-0.5">
                {basis === 'acetyl' ? '“3-1-1-2” per single turn!' : 'Double every single TCA number for 1 glucose!'}
              </div>
            </div>
            <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2.5">
              <div className="font-bold text-[#126d5f]">3. ETC · INNER MEMBRANE</div>
              <div className="font-code font-extrabold text-sm text-[#16333a] mt-1">
                {basis === 'acetyl' ? '~10 ATP per Acetyl-CoA' : '~30–32 Total ATP / Glucose!'}
              </div>
              <div className="text-[11px] text-[#50686d] mt-0.5">1 NADH ≈ 2.5 ATP · 1 FADH₂ ≈ 1.5 ATP</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LO 9.3: Animated Lactate NAD+ Rescue Loop + Glycolysis vs Gluconeogenesis
// ============================================================================
function M9LO3() {
  const [tab, setTab] = useState<'lactate' | 'gluco'>('lactate');
  const [hypoxia, setHypoxia] = useState(true);
  const [fed, setFed] = useState(false);

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTab('lactate')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'lactate' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Hypoxic Lactate NAD⁺ Rescue Loop (2025 Q49, 2024 Q34)
        </button>
        <button
          type="button"
          onClick={() => setTab('gluco')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'gluco' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. Glycolysis (3 Gates) vs. Gluconeogenesis (4 Bypasses · 2024 Q29 &amp; Q31)
        </button>
      </div>

      {tab === 'lactate' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#50686d] font-semibold">Why do sprinting muscles &amp; RBCs convert Pyruvate → Lactate?</span>
            <button
              type="button"
              onClick={() => setHypoxia((v) => !v)}
              className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
                hypoxia ? 'bg-[#9b3a24] text-white' : 'bg-[#126d5f] text-white'
              }`}
            >
              {hypoxia ? 'Mode: Hypoxia / RBC (LDH Rescues NAD⁺!)' : 'Mode: Aerobic (ETC Recycles NAD⁺)'}
            </button>
          </div>

          <svg viewBox="0 0 560 128" className="w-full min-w-[440px] h-auto" role="img" aria-label="Lactate fermentation recycling NAD+ for glycolysis step 6">
            <rect x="14" y="16" width="160" height="96" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
            <text x="94" y="38" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">Glycolysis (Cytosol)</text>
            <text x="94" y="58" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Step 6 (GAPDH)</text>
            <text x="94" y="76" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="800">NEEDS free NAD⁺!</text>
            <text x="94" y="96" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Yield: 2 Net ATP ✓</text>

            {/* Top arrow NADH → right */}
            <path d="M 178,40 L 352,40" fill="none" stroke="#b85828" strokeWidth="3.2" className="bioc-flow" />
            <polygon points="348,34 360,40 348,46" fill="#b85828" />
            <rect x="218" y="20" width="96" height="20" rx="10" fill="#b85828" />
            <text x="266" y="34" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">2 NADH + Pyr</text>

            {/* Bottom return arrow NAD+ → left */}
            <path d="M 356,88 L 182,88" fill="none" stroke="#126d5f" strokeWidth="3.2" className="bioc-flow" />
            <polygon points="186,82 174,88 186,94" fill="#126d5f" />
            <rect x="212" y="88" width="110" height="22" rx="11" fill="#126d5f" />
            <text x="267" y="103" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">Fresh 2 NAD⁺ ✓</text>

            <rect
              x="364"
              y="16"
              width="184"
              height="96"
              rx="10"
              fill={hypoxia ? '#fbe9e4' : '#ecf4f0'}
              stroke={hypoxia ? '#9b3a24' : '#126d5f'}
              strokeWidth="2.2"
            />
            <text x="456" y="38" textAnchor="middle" fill={hypoxia ? '#9b3a24' : '#126d5f'} fontSize="11.5" fontWeight="800">
              {hypoxia ? 'LDH Fermentation (2025 Q49)' : 'Mitochondrial ETC'}
            </text>
            <text x="456" y="60" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
              {hypoxia ? 'Pyruvate → LACTATE' : 'Pyruvate → TCA + O₂'}
            </text>
            <text x="456" y="80" textAnchor="middle" fill="#50686d" fontSize="10">
              {hypoxia ? 'Makes 0 extra ATP itself,' : 'Recycles NAD⁺ aerobically'}
            </text>
            <text x="456" y="96" textAnchor="middle" fill={hypoxia ? '#9b3a24' : '#126d5f'} fontSize="10" fontWeight="800">
              {hypoxia ? 'ONLY job = recycle NAD⁺!' : '+ ~28 extra ETC ATP!'}
            </text>
          </svg>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[#50686d]">Flip metabolic state to compare irreversible gates vs. bypasses:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setFed(true)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  fed ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Fed State: Glycolysis ↓ (3 Gates)
              </button>
              <button
                type="button"
                onClick={() => setFed(false)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  !fed ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Fasting Liver: Gluconeogenesis ↑ (4 Bypasses!)
              </button>
            </div>
          </div>

          <svg viewBox="0 0 560 132" className="w-full min-w-[440px] h-auto" role="img" aria-label="Glycolysis 3 irreversible steps vs Gluconeogenesis 4 bypass enzymes">
            {[
              { y: 10, gly: 'Step 1: Hexokinase (Glc → G6P)', glu: 'Bypass 1: Glucose 6-Phosphatase (ER)' },
              { y: 48, gly: 'Step 3: PFK-1 (F6P → F1,6BP · Rate-Limiting!)', glu: 'Bypass 2: Fructose 1,6-Bisphosphatase' },
              { y: 86, gly: 'Step 10: Pyruvate Kinase (PEP → Pyruvate)', glu: 'Bypass 3+4: Pyruvate Carboxylase + PEPCK' },
            ].map((row) => (
              <g key={row.y}>
                <rect
                  x="10"
                  y={row.y}
                  width="258"
                  height="32"
                  rx="7"
                  fill={fed ? '#ecf4f0' : '#faf7f0'}
                  stroke={fed ? '#126d5f' : '#dcd5c5'}
                  strokeWidth={fed ? 2.2 : 1.3}
                />
                <text x="139" y={row.y + 20} textAnchor="middle" fill={fed ? '#126d5f' : '#50686d'} fontSize="10.5" fontWeight="700">
                  {row.gly}
                </text>

                <text x="280" y={row.y + 21} textAnchor="middle" fill="#b85828" fontSize="13" fontWeight="800">
                  {fed ? '↓' : '↑'}
                </text>

                <rect
                  x="292"
                  y={row.y}
                  width="258"
                  height="32"
                  rx="7"
                  fill={!fed ? '#eaf0f7' : '#faf7f0'}
                  stroke={!fed ? '#2d5986' : '#dcd5c5'}
                  strokeWidth={!fed ? 2.2 : 1.3}
                />
                <text x="421" y={row.y + 20} textAnchor="middle" fill={!fed ? '#2d5986' : '#50686d'} fontSize="10.5" fontWeight="700">
                  {row.glu}
                </text>
              </g>
            ))}
          </svg>

          <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] px-3 py-2 text-[#16333a]">
            <strong className="text-[#9b3a24]">2024 Q29 Net Products Trap:</strong> Gluconeogenesis spends <strong>4 ATP + 2 GTP + 2 NADH</strong> (inputs) to yield <strong>1 Glucose + 4 ADP + 2 GDP + 6 Pi + 2 NAD⁺</strong> (products)! Never pick “ATP” as a product!
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LO 9.4: Interactive Fat-Soluble (ADEK) vs Water-Soluble (B/C) Vitamin Triage
// ============================================================================
const VIT_CHIPS = [
  {
    id: 'a',
    lbl: 'Vit A (Fat · 2024 Q19)',
    sol: 'fat' as const,
    role: 'Vision (retinal in rhodopsin) & epithelial gene control.',
    trap: 'HIGHEST hypervitaminosis toxicity risk (stored in liver → hepatotoxicity & teratogenicity!).',
  },
  {
    id: 'd',
    lbl: 'Vit D (Fat · 2023 Q30)',
    sol: 'fat' as const,
    role: 'Skin 7-dehydrocholesterol + UVB → Liver → Kidney → Calcitriol → ↑ gut Ca²⁺ absorption.',
    trap: 'Deficiency → Rickets (children) / Osteomalacia (adults).',
  },
  {
    id: 'k',
    lbl: 'Vit K (Fat · Clotting)',
    sol: 'fat' as const,
    role: 'Required for γ-carboxylation of clotting factors (II, VII, IX, X).',
    trap: 'Antagonized by Warfarin; deficiency → uncontrolled bleeding.',
  },
  {
    id: 'b9',
    lbl: 'Vit B9 Folate (Water · 2025 Q42!)',
    sol: 'water' as const,
    role: '1-carbon donor for DNA/thymidine synthesis during rapid embryonic cell division.',
    trap: '2025 Q42 GUARANTEED RECALL: Maternal Folate deficiency → Neural Tube Defects (Spina Bifida)!',
  },
  {
    id: 'c',
    lbl: 'Vit C (Water · 2020 Q25)',
    sol: 'water' as const,
    role: 'Cofactor for prolyl/lysyl hydroxylase in collagen + boosts gut Fe²⁺ iron absorption.',
    trap: 'Deficiency → Scurvy (weak collagen, bleeding gums); excess flushed in urine.',
  },
];

function M9LO4() {
  const [vitId, setVitId] = useState('b9');
  const cur = VIT_CHIPS.find((v) => v.id === vitId) ?? VIT_CHIPS[3];

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {VIT_CHIPS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVitId(v.id)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              vitId === v.id
                ? v.sol === 'fat'
                  ? 'bg-[#b85828] text-white border-[#b85828]'
                  : 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {v.lbl}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 560 116" className="w-full min-w-[440px] h-auto" role="img" aria-label="Fat-soluble ADEK lymphatic absorption vs water-soluble B and C portal blood absorption">
        <rect
          x="8"
          y="8"
          width="266"
          height="100"
          rx="10"
          fill={cur.sol === 'fat' ? '#fbf0e1' : '#faf7f0'}
          stroke="#b85828"
          strokeWidth={cur.sol === 'fat' ? 2.6 : 1.3}
        />
        <text x="141" y="28" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="800">
          FAT-SOLUBLE: A · D · E · K
        </text>
        <text x="141" y="49" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
          Bile Salts → Chylomicrons → Lymph!
        </text>
        <text x="141" y="70" textAnchor="middle" fill="#50686d" fontSize="10">
          Stored in Liver &amp; Adipose (slow deficiency)
        </text>
        <text x="141" y="92" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="800">
          HIGH Toxicity Risk (Vit A · 2024 Q19!)
        </text>

        <rect
          x="286"
          y="8"
          width="266"
          height="100"
          rx="10"
          fill={cur.sol === 'water' ? '#ecf4f0' : '#faf7f0'}
          stroke="#126d5f"
          strokeWidth={cur.sol === 'water' ? 2.6 : 1.3}
        />
        <text x="419" y="28" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">
          WATER-SOLUBLE: B-Complex · C
        </text>
        <text x="419" y="49" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
          Direct → Portal Vein Blood (2023 Q32)
        </text>
        <text x="419" y="70" textAnchor="middle" fill="#50686d" fontSize="10">
          Surplus flushed in Urine (except B12!)
        </text>
        <text x="419" y="92" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="800">
          Folate (B9) → Neural Tube Defects (2025 Q42)
        </text>
      </svg>

      <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-[#16333a] space-y-0.5">
        <div>
          <strong style={{ color: cur.sol === 'fat' ? '#b85828' : '#126d5f' }}>{cur.lbl}:</strong> {cur.role}
        </div>
        <div className="text-[11px] font-semibold text-[#9b3a24]">{cur.trap}</div>
      </div>
    </div>
  );
}

export function renderM9Visual(loId: string) {
  switch (loId) {
    case 'm9-lo1': return <M9LO1 />;
    case 'm9-lo2': return <M9LO2 />;
    case 'm9-lo3': return <M9LO3 />;
    case 'm9-lo4': return <M9LO4 />;
    default: return null;
  }
}
