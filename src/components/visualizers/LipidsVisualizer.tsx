'use client';

import { useState } from 'react';

type FaKey = 'palmitic' | 'oleic' | 'linoleic' | 'ala' | 'arachidonic' | 'epa';

const FATTY_ACIDS: Record<
  FaKey,
  {
    name: string;
    shorthand: string;
    omega: string;
    carbons: number;
    doubleBonds: number[]; // Δ positions (from COOH C1)
    essential: boolean;
    meltingC: string;
    plainFact: string;
    examRef: string;
  }
> = {
  palmitic: {
    name: 'Palmitic acid (Saturated)',
    shorthand: '16:0',
    omega: 'Saturated (no C=C)',
    carbons: 16,
    doubleBonds: [],
    essential: false,
    meltingC: '+63°C (solid at room temp)',
    plainFact: 'Zero double bonds → completely straight hydrocarbon tail that stacks tightly like stacked Lego bricks, creating high melting point.',
    examRef: 'Classic saturated fatty acid baseline',
  },
  oleic: {
    name: 'Oleic acid (Olive oil)',
    shorthand: '18:1(Δ⁹)',
    omega: 'ω-9 (18 − 9 = 9)',
    carbons: 18,
    doubleBonds: [9],
    essential: false,
    meltingC: '+13°C (liquid oil!)',
    plainFact: 'ONE cis double bond at C9 puts a rigid 30° kink in the chain, preventing tight packing and dropping the melting point by 50°C!',
    examRef: 'Non-essential (humans have Δ⁹ desaturase)',
  },
  linoleic: {
    name: 'Linoleic acid (LA)',
    shorthand: '18:2(Δ⁹,¹²)',
    omega: 'ω-6 (18 − 12 = 6)',
    carbons: 18,
    doubleBonds: [9, 12],
    essential: true,
    meltingC: '−5°C',
    plainFact: 'Humans CANNOT insert double bonds beyond C9, so we must eat ω-6 Linoleic acid in our diet!',
    examRef: '2025 Q39: Essential fatty acid = Linoleic acid!',
  },
  ala: {
    name: 'α-Linolenic acid (ALA)',
    shorthand: '18:3(Δ⁹,¹²,¹⁵)',
    omega: 'ω-3 (18 − 15 = 3)',
    carbons: 18,
    doubleBonds: [9, 12, 15],
    essential: true,
    meltingC: '−11°C',
    plainFact: 'All-cis-9,12,15-octadecatrienoic acid: 18 carbons with three cis double bonds at Δ9, 12, 15 (the last one is 3 carbons from the methyl ω end → ω-3!).',
    examRef: '2025 Q40 exact IUPAC name: all cis-9,12,15-octadecatrienoic acid!',
  },
  arachidonic: {
    name: 'Arachidonic acid (AA)',
    shorthand: '20:4(Δ⁵,⁸,¹¹,¹⁴)',
    omega: 'ω-6 (20 − 14 = 6)',
    carbons: 20,
    doubleBonds: [5, 8, 11, 14],
    essential: true,
    meltingC: '−49°C',
    plainFact: '20-carbon ω-6 fatty acid used to make prostaglandins & eicosanoids. WARNING: Do NOT confuse with saturated Arachidic acid (20:0)!',
    examRef: '2024 Q17 exact answer: Arachidonic acid (NOT Arachidic!)',
  },
  epa: {
    name: 'Eicosapentaenoic acid (EPA)',
    shorthand: '20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷)',
    omega: 'ω-3 (20 − 17 = 3)',
    carbons: 20,
    doubleBonds: [5, 8, 11, 14, 17],
    essential: false,
    meltingC: '−54°C (fish oil)',
    plainFact: '“Eicosa” = 20 carbons, “penta” = 5 double bonds starting at Δ5 and spaced every 3 carbons (5, 8, 11, 14, 17). Last double bond is 20 − 17 = 3 from the ω end → ω-3!',
    examRef: '2024 Q18 exact notation: 20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷)!',
  },
};

export function LipidsVisualizer() {
  const [tab, setTab] = useState<'naming' | 'membrane'>('naming');
  const [fa, setFa] = useState<FaKey>('ala');
  const [numberFrom, setNumberFrom] = useState<'delta' | 'omega'>('delta');
  const [cisRatio, setCisRatio] = useState(50);
  const [transMode, setTransMode] = useState(false);
  const [tempC, setTempC] = useState(37);

  const info = FATTY_ACIDS[fa];

  // Fluidity score 0..100
  const effectiveKinks = transMode ? 0 : cisRatio;
  const fluidity = Math.min(100, Math.max(8, Math.round(effectiveKinks * 0.55 + (tempC - 5) * 0.9)));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('naming')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'naming'
              ? 'bg-[#b85828] text-white border-[#b85828]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
          }`}
        >
          1. Δ vs. ω Carbon-Numbering Decoder (LA, ALA, AA, EPA)
        </button>
        <button
          type="button"
          onClick={() => setTab('membrane')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'membrane'
              ? 'bg-[#b85828] text-white border-[#b85828]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
          }`}
        >
          2. Cis-Kink vs. Trans-Fat &amp; Membrane Fluidity Lab
        </button>
      </div>

      {tab === 'naming' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(FATTY_ACIDS) as FaKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFa(k)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    fa === k
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
                  }`}
                >
                  {FATTY_ACIDS[k].name.split(' (')[0]} ({FATTY_ACIDS[k].shorthand.split('(')[0]})
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#50686d]">Count carbons from:</span>
              <button
                type="button"
                onClick={() => setNumberFrom('delta')}
                className={`px-3 py-1 rounded font-bold border ${
                  numberFrom === 'delta' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Δ System (Start at –COOH = C1)
              </button>
              <button
                type="button"
                onClick={() => setNumberFrom('omega')}
                className={`px-3 py-1 rounded font-bold border ${
                  numberFrom === 'omega' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                ω System (Start at tail –CH₃ = ω1)
              </button>
            </div>

            {/* Interactive carbon chain strip */}
            <div className="bg-[#fffefa] border border-[#e5dfd0] rounded-xl p-4 overflow-x-auto">
              <div className="flex items-center gap-0.5 min-w-[560px] py-3">
                <div className="px-2 py-1 rounded bg-[#fbe9e4] border border-[#b85828] text-[11px] font-code font-bold text-[#b85828] mr-1">
                  HOOC
                </div>
                {Array.from({ length: info.carbons }, (_, i) => {
                  const deltaNum = i + 1;
                  const omegaNum = info.carbons - i;
                  const isDbStart = info.doubleBonds.includes(deltaNum);
                  const isDbEnd = info.doubleBonds.includes(deltaNum - 1);
                  const highlight = isDbStart || isDbEnd;
                  return (
                    <div key={deltaNum} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <span
                          className={`text-[9px] font-code font-bold mb-1 ${
                            numberFrom === 'delta' ? 'text-[#126d5f]' : 'text-[#b85828]'
                          }`}
                        >
                          {numberFrom === 'delta' ? `Δ${deltaNum}` : `ω${omegaNum}`}
                        </span>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${
                            highlight
                              ? 'bg-[#b85828] text-white border-[#b85828]'
                              : deltaNum === 1
                              ? 'bg-[#126d5f] text-white border-[#126d5f]'
                              : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5]'
                          }`}
                        >
                          C
                        </div>
                      </div>
                      {deltaNum < info.carbons ? (
                        <div className="flex flex-col gap-0.5 mx-0.5 mt-4">
                          <div className={`w-2.5 h-0.5 ${isDbStart ? 'bg-[#b85828]' : 'bg-[#16333a]'}`} />
                          {isDbStart ? <div className="w-2.5 h-0.5 bg-[#b85828]" /> : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
                <div className="px-2 py-1 rounded bg-[#ecf4f0] border border-[#126d5f] text-[11px] font-code font-bold text-[#126d5f] ml-1">
                  CH₃ (ω1)
                </div>
              </div>
              <div className="text-xs text-[#50686d] mt-1">
                Highlighted terracotta circles mark <strong>cis C=C double bonds</strong>. Notice how in natural unsaturated fatty acids, double bonds are always spaced <strong>3 carbons apart</strong> (non-conjugated)!
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-code text-sm font-bold text-[#b85828]">{info.shorthand}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  info.essential ? 'bg-[#ecf4f0] text-[#126d5f]' : 'bg-[#f5f2ea] text-[#50686d]'
                }`}
              >
                {info.essential ? 'ESSENTIAL (Diet Required)' : 'Non-Essential / Synthesizable'}
              </span>
            </div>
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{info.name}</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-[#faf7f0] p-2.5 border border-[#e5dfd0]">
                <div className="text-[#50686d]">Omega Family</div>
                <div className="font-code font-bold text-[#16333a] mt-0.5">{info.omega}</div>
              </div>
              <div className="rounded-lg bg-[#faf7f0] p-2.5 border border-[#e5dfd0]">
                <div className="text-[#50686d]">Melting Point</div>
                <div className="font-code font-bold text-[#126d5f] mt-0.5">{info.meltingC}</div>
              </div>
            </div>
            <p className="text-sm text-[#16333a] leading-relaxed">{info.plainFact}</p>
            <div className="rounded-lg bg-[#fbf0e1] border border-[#e8cfa8] p-3 text-xs text-[#16333a]">
              <strong className="text-[#b85828]">Past Paper Link:</strong> {info.examRef}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#50686d]">Phospholipid Bilayer Packing Simulator</span>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#b85828] cursor-pointer">
                <input
                  type="checkbox"
                  checked={transMode}
                  onChange={(e) => setTransMode(e.target.checked)}
                  className="accent-[#b85828]"
                />
                Convert cis C=C into TRANS Fat (2025 Q41!)
              </label>
            </div>

            <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Phospholipid bilayer packing">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const isKinked = !transMode && (i * 14) % 100 < cisRatio;
                const spacing = 42 + (fluidity / 100) * 14;
                const x = 36 + i * Math.min(54, spacing);
                return (
                  <g key={i} transform={`translate(${x}, 18)`}>
                    {/* Top hydrophilic head */}
                    <circle cx="0" cy="14" r="11" fill="#2d5986" />
                    {/* Top tails */}
                    <path
                      d={isKinked ? 'M -4,25 L -4,52 L -14,76' : 'M -4,25 L -4,76'}
                      fill="none"
                      stroke={isKinked ? '#b85828' : '#16333a'}
                      strokeWidth="2.6"
                    />
                    <path d="M 4,25 L 4,76" fill="none" stroke="#16333a" strokeWidth="2.6" />
                    {/* Bottom tails */}
                    <path
                      d={isKinked ? 'M -4,142 L -4,116 L -14,90' : 'M -4,142 L -4,90'}
                      fill="none"
                      stroke={isKinked ? '#b85828' : '#16333a'}
                      strokeWidth="2.6"
                    />
                    <path d="M 4,142 L 4,90" fill="none" stroke="#16333a" strokeWidth="2.6" />
                    {/* Bottom head */}
                    <circle cx="0" cy="153" r="11" fill="#2d5986" />
                  </g>
                );
              })}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#dcd5c5]">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Unsaturated (cis C=C) tails</span>
                  <span className="font-code text-[#b85828]">{transMode ? '0% cis (TRANS!)' : `${cisRatio}%`}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={cisRatio}
                  disabled={transMode}
                  onChange={(e) => setCisRatio(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Temperature</span>
                  <span className="font-code text-[#126d5f]">{tempC}°C</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={55}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Live Membrane State</div>
            <div className="flex items-baseline justify-between">
              <h4 className="font-editorial text-xl font-semibold text-[#16333a]">
                {fluidity > 62 ? 'Fluid & Flexible' : fluidity > 35 ? 'Balanced Fluid Mosaic' : 'Rigid & Tightly Packed'}
              </h4>
              <span className="font-code text-2xl font-bold text-[#126d5f]">{fluidity}%</span>
            </div>
            <p className="text-sm text-[#16333a] leading-relaxed">
              {transMode
                ? 'Watch what happened! Even though trans fats still contain a C=C double bond, the hydrogens sit on OPPOSITE sides—making the chain STRAIGHT like a saturated fat! Trans fats pack tightly, raise LDL (“bad” cholesterol), lower HDL (“good” cholesterol), and strongly increase cardiovascular disease risk (2025 Q41!).'
                : 'Natural cis double bonds bend the fatty acid tail like a bent knee, pushing neighboring phospholipids apart so van der Waals forces weaken and the membrane stays liquid and alive.'}
            </p>
            <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-3 text-xs text-[#50686d] leading-relaxed">
              <strong className="text-[#16333a]">Cholesterol is a bidirectional fluidity buffer:</strong> At cold temperatures it wedges between tails to stop freezing; at warm temperatures its rigid steroid rings restrain wild movement!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
