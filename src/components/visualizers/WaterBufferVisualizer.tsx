'use client';

import { useState } from 'react';
import { LatexMath } from '@/components/LatexMath';

interface BufferDef {
  id: string;
  name: string;
  acid: string;
  base: string;
  pka: number;
  note: string;
}

const BUFFERS: BufferDef[] = [
  { id: 'acetate', name: 'Acetate (Lab classic)', acid: 'CH₃COOH', base: 'CH₃COO⁻', pka: 4.76, note: 'Tested in 2019 Q42, 2021 Q25, 2023 Q26, 2024 Q46, 2025 Q5!' },
  { id: 'histidine', name: 'Histidine Side Chain', acid: 'HisH⁺', base: 'His', pka: 6.0, note: 'Protein buffer near neutral pH — tested in 2025 Q9!' },
  { id: 'phosphate', name: 'Phosphate (Intracellular)', acid: 'H₂PO₄⁻', base: 'HPO₄²⁻', pka: 7.2, note: 'Principal buffer inside CELLS & optimal for pH 7.4 assays (2025 Q10)!' },
  { id: 'bicarbonate', name: 'Bicarbonate (Blood)', acid: 'H₂CO₃', base: 'HCO₃⁻', pka: 6.1, note: 'Principal buffer in BLOOD (open system regulated by breathing CO₂, 2022 Q35)!' },
];

const SOLUTES = [
  { id: 'sucrose', label: 'Sucrose (i = 1)', i: 1 },
  { id: 'glucose', label: 'Glucose (i = 1)', i: 1 },
  { id: 'nacl', label: 'NaCl (i = 2)', i: 2 },
  { id: 'kcl', label: 'KCl (i = 2)', i: 2 },
  { id: 'mgcl2', label: 'MgCl₂ (i = 3)', i: 3 },
];

export function WaterBufferVisualizer() {
  const [tab, setTab] = useState<'buffer' | 'osmosis'>('buffer');
  const [bufId, setBufId] = useState('acetate');
  const [initAcid, setInitAcid] = useState(0.1); // M
  const [initBase, setInitBase] = useState(0.1); // M
  const [addedM, setAddedM] = useState(-0.02); // negative = HCl added, positive = NaOH added

  // Osmosis state
  const [leftSolute, setLeftSolute] = useState('sucrose');
  const [leftConc, setLeftConc] = useState(0.1);
  const [rightSolute, setRightSolute] = useState('nacl');
  const [rightConc, setRightConc] = useState(0.1);

  const buf = BUFFERS.find((b) => b.id === bufId) ?? BUFFERS[0];

  // Neutralization stoichiometry
  const newAcid = Math.max(0.001, initAcid - addedM);
  const newBase = Math.max(0.001, initBase + addedM);
  const ratio = newBase / newAcid;
  const pH = buf.pka + Math.log10(ratio);
  const baseFrac = newBase / (newAcid + newBase);
  const acidFrac = 1 - baseFrac;
  const inRange = Math.abs(pH - buf.pka) <= 1.0;

  // Titration curve polyline (x: base fraction 0.02..0.98, y: pH)
  const curvePts: string[] = [];
  for (let i = 2; i <= 98; i += 2) {
    const f = i / 100;
    const phVal = buf.pka + Math.log10(f / (1 - f));
    const cx = 48 + f * 330;
    const cy = 205 - ((phVal - (buf.pka - 3)) / 6) * 175;
    curvePts.push(`${cx.toFixed(1)},${Math.max(18, Math.min(212, cy)).toFixed(1)}`);
  }
  const dotX = 48 + baseFrac * 330;
  const dotY = Math.max(18, Math.min(212, 205 - ((pH - (buf.pka - 3)) / 6) * 175));

  // Osmosis calculations
  const lSol = SOLUTES.find((s) => s.id === leftSolute) ?? SOLUTES[0];
  const rSol = SOLUTES.find((s) => s.id === rightSolute) ?? SOLUTES[2];
  const leftOsm = lSol.i * leftConc;
  const rightOsm = rSol.i * rightConc;
  const diff = rightOsm - leftOsm;
  const shiftPx = Math.max(-34, Math.min(34, diff * 140));
  const piLeft = leftOsm * 0.08206 * 298.15;
  const piRight = rightOsm * 0.08206 * 298.15;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('buffer')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'buffer'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          1. Henderson–Hasselbalch Buffer Perturbation Lab
        </button>
        <button
          type="button"
          onClick={() => setTab('osmosis')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            tab === 'osmosis'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          2. U-Tube Osmosis &amp; Van’t Hoff (Π = icRT) Lab
        </button>
      </div>

      {tab === 'buffer' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setBufId('acetate'); setInitAcid(0.1); setInitBase(0.1); setAddedM(-0.02); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                2024 Q46: Acetate + 20 mM HCl
              </button>
              <button
                type="button"
                onClick={() => { setBufId('acetate'); setInitAcid(0.04); setInitBase(0.1); setAddedM(0); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                2025 Q5: 0.04 HA / 0.10 A⁻
              </button>
              <button
                type="button"
                onClick={() => { setBufId('histidine'); setInitAcid(0.1); setInitBase(0.1); setAddedM(0.02); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                2025 Q9: Histidine + NaOH
              </button>
            </div>

            <svg viewBox="0 0 420 235" className="w-full h-auto" role="img" aria-label="Buffer titration curve">
              {/* Effective buffering band pKa ± 1 */}
              <rect
                x="48"
                y={205 - (4 / 6) * 175}
                width="330"
                height={(2 / 6) * 175}
                fill="#126d5f"
                fillOpacity="0.1"
              />
              <text x="372" y={205 - (3.85 / 6) * 175} textAnchor="end" fontSize="10" fill="#126d5f" fontWeight="700">
                Buffer Zone (pKa ± 1)
              </text>

              {/* Axes */}
              <line x1="48" y1="20" x2="48" y2="205" stroke="#50686d" strokeWidth="1.5" />
              <line x1="48" y1="205" x2="380" y2="205" stroke="#50686d" strokeWidth="1.5" />
              {/* pKa midline */}
              <line x1="48" y1={205 - (3 / 6) * 175} x2="380" y2={205 - (3 / 6) * 175} stroke="#b85828" strokeWidth="1.2" strokeDasharray="4 4" />
              <text x="42" y={209 - (3 / 6) * 175} textAnchor="end" fontSize="11" fill="#b85828" fontWeight="700">
                {buf.pka.toFixed(2)}
              </text>
              <text x="42" y={209 - (4 / 6) * 175} textAnchor="end" fontSize="10" fill="#50686d">{(buf.pka + 1).toFixed(1)}</text>
              <text x="42" y={209 - (2 / 6) * 175} textAnchor="end" fontSize="10" fill="#50686d">{(buf.pka - 1).toFixed(1)}</text>
              <text x="214" y="226" textAnchor="middle" fontSize="11" fill="#50686d" fontWeight="600">
                Fraction in Conjugate Base [{buf.base}] →
              </text>

              <polyline points={curvePts.join(' ')} fill="none" stroke="#16333a" strokeWidth="3" />
              <line x1={dotX} y1="20" x2={dotX} y2="205" stroke="#126d5f" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx={dotX} cy={dotY} r="7" fill="#b85828" stroke="white" strokeWidth="2" />
            </svg>

            {/* Species ratio bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#2d5986]">Acid [{buf.acid}]: {newAcid.toFixed(3)} M ({(acidFrac * 100).toFixed(0)}%)</span>
                <span className="text-[#126d5f]">Base [{buf.base}]: {newBase.toFixed(3)} M ({(baseFrac * 100).toFixed(0)}%)</span>
              </div>
              <div className="h-3.5 rounded-full overflow-hidden flex border border-[#dcd5c5]">
                <div style={{ width: `${acidFrac * 100}%` }} className="bg-[#2d5986]" />
                <div style={{ width: `${baseFrac * 100}%` }} className="bg-[#126d5f]" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#50686d] block mb-1.5">
                Choose Buffer System
              </label>
              <select
                value={bufId}
                onChange={(e) => setBufId(e.target.value)}
                className="w-full rounded-lg border border-[#dcd5c5] bg-white px-3 py-2 text-sm font-semibold text-[#16333a]"
              >
                {BUFFERS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} (pKa {b.pka})
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#50686d] mt-1">{buf.note}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Initial [HA]</span>
                  <span className="font-code">{initAcid.toFixed(2)} M</span>
                </div>
                <input type="range" min={0.02} max={0.2} step={0.01} value={initAcid} onChange={(e) => setInitAcid(Number(e.target.value))} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Initial [A⁻]</span>
                  <span className="font-code">{initBase.toFixed(2)} M</span>
                </div>
                <input type="range" min={0.02} max={0.2} step={0.01} value={initBase} onChange={(e) => setInitBase(Number(e.target.value))} className="w-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Add Strong Acid (HCl) ← 0 → Strong Base (NaOH)</span>
                <span className="font-code text-[#b85828]">
                  {addedM < 0 ? `+${Math.abs(addedM * 1000).toFixed(0)} mM HCl` : addedM > 0 ? `+${(addedM * 1000).toFixed(0)} mM NaOH` : 'None'}
                </span>
              </div>
              <input
                type="range"
                min={-Math.max(0.01, initBase - 0.01)}
                max={Math.max(0.01, initAcid - 0.01)}
                step={0.005}
                value={addedM}
                onChange={(e) => setAddedM(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="rounded-lg bg-[#ecf4f0] border border-[#b9ddd2] p-3.5 space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Resultant pH</span>
                <span className="font-code text-2xl font-bold text-[#16333a]">{pH.toFixed(2)}</span>
              </div>
              <div className="mt-1.5 rounded-lg bg-white/90 border border-[#cce2d9] px-3 py-1.5 text-center">
                <LatexMath
                  displayMode
                  className="text-xs sm:text-sm text-[#16333a]"
                  latex={`\\text{pH} = ${buf.pka.toFixed(2)} + \\log_{10}\\!\\left(\\frac{\\color{#126d5f}{${newBase.toFixed(3)}}}{\\color{#2d5986}{${newAcid.toFixed(3)}}}\\right) = \\mathbf{${pH.toFixed(2)}}`}
                />
              </div>
              <div className="text-xs text-[#16333a] pt-1">
                {inRange
                  ? '✓ Inside effective buffer zone (pKa ± 1): pH barely budged!'
                  : '⚠ Outside pKa ± 1: buffer capacity is nearly exhausted.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5">
            <svg viewBox="0 0 420 250" className="w-full h-auto" role="img" aria-label="U-tube osmosis simulator">
              {/* U-tube outer glass */}
              <path
                d="M 105,30 L 105,180 Q 105,225 210,225 Q 315,225 315,180 L 315,30"
                fill="none"
                stroke="#16333a"
                strokeWidth="4"
              />
              <path
                d="M 165,30 L 165,165 Q 165,180 210,180 Q 255,180 255,165 L 255,30"
                fill="none"
                stroke="#16333a"
                strokeWidth="4"
              />

              {/* Left liquid fill */}
              <path
                d={`M 108,${112 + shiftPx} L 162,${112 + shiftPx} L 162,167 Q 162,183 210,183 L 210,222 Q 108,222 108,179 Z`}
                fill="#2d5986"
                fillOpacity="0.22"
              />
              {/* Right liquid fill */}
              <path
                d={`M 258,${112 - shiftPx} L 312,${112 - shiftPx} L 312,179 Q 312,222 210,222 L 210,183 Q 258,183 258,167 Z`}
                fill="#126d5f"
                fillOpacity="0.25"
              />

              {/* Semipermeable membrane */}
              <line x1="210" y1="181" x2="210" y2="224" stroke="#b85828" strokeWidth="4" strokeDasharray="5 4" />
              <text x="210" y="242" textAnchor="middle" fontSize="11" fill="#b85828" fontWeight="700">
                Semipermeable Membrane (Water Only)
              </text>

              {/* Water direction arrow */}
              {Math.abs(diff) > 0.001 ? (
                <g>
                  <line
                    x1={diff > 0 ? 182 : 238}
                    y1="202"
                    x2={diff > 0 ? 238 : 182}
                    y2="202"
                    stroke="#b85828"
                    strokeWidth="3"
                  />
                  <polygon
                    points={diff > 0 ? '242,202 232,196 232,208' : '178,202 188,196 188,208'}
                    fill="#b85828"
                  />
                  <text x="210" y="168" textAnchor="middle" fontSize="11" fill="#b85828" fontWeight="700">
                    Net H₂O flow {diff > 0 ? '→' : '←'}
                  </text>
                </g>
              ) : (
                <text x="210" y="168" textAnchor="middle" fontSize="11" fill="#126d5f" fontWeight="700">
                  Isotonic — No Net H₂O Flow
                </text>
              )}

              {/* Column labels */}
              <text x="135" y="22" textAnchor="middle" fontSize="12" fill="#2d5986" fontWeight="700">
                LEFT: {leftOsm.toFixed(2)} Osm
              </text>
              <text x="285" y="22" textAnchor="middle" fontSize="12" fill="#126d5f" fontWeight="700">
                RIGHT: {rightOsm.toFixed(2)} Osm
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2 rounded-lg bg-[#edf2f8] p-3">
                <div className="text-xs font-bold text-[#2d5986]">Left Chamber</div>
                <select
                  value={leftSolute}
                  onChange={(e) => setLeftSolute(e.target.value)}
                  className="w-full rounded border border-[#bfd2e6] bg-white px-2 py-1.5 text-xs font-semibold"
                >
                  {SOLUTES.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                <div className="text-xs font-code font-bold">{leftConc.toFixed(2)} M → {leftOsm.toFixed(2)} Osm</div>
                <input type="range" min={0.05} max={0.3} step={0.05} value={leftConc} onChange={(e) => setLeftConc(Number(e.target.value))} className="w-full" />
              </div>

              <div className="space-y-2 rounded-lg bg-[#ecf4f0] p-3">
                <div className="text-xs font-bold text-[#126d5f]">Right Chamber</div>
                <select
                  value={rightSolute}
                  onChange={(e) => setRightSolute(e.target.value)}
                  className="w-full rounded border border-[#b9ddd2] bg-white px-2 py-1.5 text-xs font-semibold"
                >
                  {SOLUTES.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
                <div className="text-xs font-code font-bold">{rightConc.toFixed(2)} M → {rightOsm.toFixed(2)} Osm</div>
                <input type="range" min={0.05} max={0.3} step={0.05} value={rightConc} onChange={(e) => setRightConc(Number(e.target.value))} className="w-full" />
              </div>
            </div>

            <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] p-3.5 text-xs space-y-1.5">
              <div className="font-bold text-[#16333a] text-sm">
                {Math.abs(diff) < 0.001
                  ? 'Equal Osmolarity (Isotonic): Both columns stay level!'
                  : diff > 0
                  ? 'Water moves LEFT → RIGHT, so the RIGHT column rises!'
                  : 'Water moves RIGHT → LEFT, so the LEFT column rises!'}
              </div>
              <div className="font-code text-[#50686d]">
                Π_left = {piLeft.toFixed(2)} atm · Π_right = {piRight.toFixed(2)} atm (at 25°C)
              </div>
              <p className="text-[#50686d]">
                Water always moves toward whichever side has MORE total solute particles (<span className="font-code">i × c</span>). Remember 2025 Q7: 0.10 M NaCl (<span className="font-code">i=2 → 0.20 Osm</span>) pulls water away from 0.10 M sucrose (<span className="font-code">i=1 → 0.10 Osm</span>)!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
