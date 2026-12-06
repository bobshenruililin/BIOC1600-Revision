'use client';

import { useState } from 'react';
import { LatexMath } from '@/components/LatexMath';

const PHOSPHATES = [
  { name: 'Phosphoenolpyruvate (PEP)', dg: -61.9, color: '#b85828', reason: 'Enol → keto tautomerization stabilizes pyruvate strongly' },
  { name: '1,3-Bisphosphoglycerate', dg: -49.3, color: '#c46f2b', reason: '3-PG product stabilized by resonance + ionization' },
  { name: 'Phosphocreatine', dg: -43.0, color: '#2d5986', reason: 'Creatine resonance; recycles muscle ATP in first 5–8 s' },
  { name: 'Acetyl-CoA (thioester)', dg: -31.4, color: '#4a6b39', reason: 'Weak S-ester resonance vs. resonance-stabilized acetate' },
  { name: 'ATP → ADP + Pi', dg: -30.5, color: '#126d5f', reason: 'Middleman currency: charge repulsion relief, Pi resonance, solvation' },
  { name: 'Glucose-6-phosphate', dg: -13.8, color: '#6b7e82', reason: 'Low-energy ester; CANNOT phosphorylate ADP directly' },
];

export function ThermoVisualizer() {
  const [mode, setMode] = useState<'gibbs' | 'atp'>('gibbs');
  const [dh, setDh] = useState(23); // kJ/mol
  const [ds, setDs] = useState(75); // J/(mol K)
  const [tempK, setTempK] = useState(310); // K
  const [withEnzyme, setWithEnzyme] = useState(true);
  const [coupled, setCoupled] = useState(false);

  const dg = dh - (tempK * ds) / 1000;
  const keq = Math.exp((-dg * 1000) / (8.315 * tempK));
  const tempC = tempK - 273.15;
  const hasCrossover = (dh > 0 && ds > 0) || (dh < 0 && ds < 0);
  const tEq = hasCrossover ? (dh * 1000) / ds : null;

  const formatKeq = (k: number) => {
    if (!Number.isFinite(k) || k > 1e6) return '> 10⁶ (products strongly dominate)';
    if (k < 1e-6) return '< 10⁻⁶ (reactants strongly dominate)';
    if (k >= 100 || k <= 0.01) return k.toExponential(2);
    return k.toFixed(2);
  };

  // Reaction profile path helper
  const buildCurve = (barrier: number) => {
    const pts: string[] = [];
    const clampedDg = Math.max(-45, Math.min(45, dg));
    const peak = Math.max(0, clampedDg) + barrier;
    const smooth = (u: number) => u * u * (3 - 2 * u);
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const g = t <= 0.45 ? peak * smooth(t / 0.45) : peak + (clampedDg - peak) * smooth((t - 0.45) / 0.55);
      const x = 44 + t * 356;
      const y = 148 - g * 1.15;
      pts.push(`${x.toFixed(1)},${Math.max(18, Math.min(220, y)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const quadrantLabel =
    dh < 0 && ds > 0
      ? 'Exothermic & Entropy-Favored → Spontaneous at ALL temperatures'
      : dh > 0 && ds < 0
      ? 'Endothermic & Entropy-Opposed → NEVER spontaneous on its own'
      : dh < 0 && ds < 0
      ? `Exothermic but Entropy-Opposed → Spontaneous ONLY below ${tEq?.toFixed(0)} K (${(tEq! - 273.15).toFixed(0)}°C)`
      : dh > 0 && ds > 0
      ? `Endothermic but Entropy-Driven → Spontaneous ONLY above ${tEq?.toFixed(0)} K (${(tEq! - 273.15).toFixed(0)}°C)`
      : 'Boundary case (ΔH or ΔS = 0)';

  const uphill = 10.25; // Pokfulamase K'eq = 0.016
  const atpStep = -32.2; // ATP -> AMP + PPi
  const netCoupled = uphill + atpStep;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('gibbs')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            mode === 'gibbs'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          1. ΔG = ΔH − TΔS &amp; Enzyme Barrier Explorer
        </button>
        <button
          type="button"
          onClick={() => setMode('atp')}
          className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
            mode === 'atp'
              ? 'bg-[#126d5f] text-white border-[#126d5f]'
              : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
          }`}
        >
          2. ATP Coupling &amp; High-Energy Phosphate Staircase
        </button>
      </div>

      {mode === 'gibbs' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setDh(-45); setDs(-150); setTempK(300); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                Preset: 2025 Q3 Folding (Eq at 27°C)
              </button>
              <button
                type="button"
                onClick={() => { setDh(23); setDs(75); setTempK(310); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                Preset: 2025 Q8 Endo + Exergonic
              </button>
              <button
                type="button"
                onClick={() => { setDh(-5.7); setDs(0); setTempK(298); }}
                className="px-2.5 py-1 text-xs rounded-md bg-white border border-[#dcd5c5] hover:bg-[#ecf4f0] font-medium"
              >
                Preset: 2025 Q6 (ΔG°′ = −5.7 → Keq=10)
              </button>
            </div>

            <svg viewBox="0 0 430 245" className="w-full h-auto" role="img" aria-label="Reaction free-energy diagram">
              <line x1="44" y1="20" x2="44" y2="220" stroke="#50686d" strokeWidth="1.5" />
              <line x1="44" y1="148" x2="405" y2="148" stroke="#dcd5c5" strokeWidth="1" strokeDasharray="4 4" />
              <text x="10" y="18" fontSize="11" fill="#50686d" fontWeight="700">G (kJ/mol)</text>
              <text x="220" y="238" textAnchor="middle" fontSize="11" fill="#50686d" fontWeight="600">
                Reaction Progress (not clock time)
              </text>

              {/* Uncatalyzed */}
              <polyline points={buildCurve(58)} fill="none" stroke="#b85828" strokeWidth="3" />
              {/* Catalyzed */}
              {withEnzyme ? (
                <polyline points={buildCurve(24)} fill="none" stroke="#126d5f" strokeWidth="3" strokeDasharray="6 3" />
              ) : null}

              {/* Reactant & product markers */}
              <circle cx="44" cy="148" r="5" fill="#16333a" />
              <text x="50" y="165" fontSize="11" fill="#16333a" fontWeight="700">Reactants (0)</text>
              <circle
                cx="400"
                cy={Math.max(24, Math.min(216, 148 - Math.max(-45, Math.min(45, dg)) * 1.15))}
                r="5"
                fill={dg < 0 ? '#126d5f' : '#b53629'}
              />
              <text
                x="396"
                y={Math.max(24, Math.min(216, 148 - Math.max(-45, Math.min(45, dg)) * 1.15)) - 10}
                textAnchor="end"
                fontSize="11"
                fill={dg < 0 ? '#126d5f' : '#b53629'}
                fontWeight="700"
              >
                Products ({dg >= 0 ? '+' : ''}{dg.toFixed(1)} kJ/mol)
              </text>
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-1 bg-[#b85828] inline-block" /> Uncatalyzed barrier
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-4 h-1 bg-[#126d5f] inline-block" /> Enzyme-catalyzed barrier
                </span>
              </div>
              <label className="inline-flex items-center gap-2 font-semibold text-[#126d5f] cursor-pointer">
                <input
                  type="checkbox"
                  checked={withEnzyme}
                  onChange={(e) => setWithEnzyme(e.target.checked)}
                  className="accent-[#126d5f]"
                />
                Add Enzyme Catalyst
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Enthalpy ΔH (kJ/mol)</span>
                  <span className="font-code text-[#b85828]">{dh > 0 ? `+${dh}` : dh} kJ/mol ({dh > 0 ? 'Endothermic' : dh < 0 ? 'Exothermic' : 'Zero'})</span>
                </div>
                <input type="range" min={-60} max={60} step={1} value={dh} onChange={(e) => setDh(Number(e.target.value))} className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Entropy ΔS (J·mol⁻¹·K⁻¹) — auto ÷1000!</span>
                  <span className="font-code text-[#2d5986]">{ds > 0 ? `+${ds}` : ds} J/mol·K</span>
                </div>
                <input type="range" min={-200} max={200} step={5} value={ds} onChange={(e) => setDs(Number(e.target.value))} className="w-full" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Temperature T</span>
                  <span className="font-code text-[#126d5f]">{tempK} K ({tempC.toFixed(1)}°C)</span>
                </div>
                <input type="range" min={273} max={373} step={1} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full" />
              </div>
            </div>

            <div className={`rounded-lg p-3.5 border ${dg < -0.05 ? 'bg-[#ecf4f0] border-[#a7d4c6]' : dg > 0.05 ? 'bg-[#fdf1ee] border-[#e6b9b3]' : 'bg-[#fbf0e1] border-[#e6c7a1]'}`}>
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#50686d]">Live ΔG = ΔH − TΔS</span>
                <span className={`font-code text-xl font-bold ${dg < -0.05 ? 'text-[#126d5f]' : dg > 0.05 ? 'text-[#b53629]' : 'text-[#b85828]'}`}>
                  {dg > 0 ? '+' : ''}{dg.toFixed(2)} kJ/mol
                </span>
              </div>
              <div className="mt-2 rounded-lg bg-white/85 border border-[#dcd5c5] px-3 py-1.5 text-center">
                <LatexMath
                  displayMode
                  className="text-xs sm:text-sm text-[#16333a]"
                  latex={`\\Delta G = \\color{#b85828}{${dh > 0 ? `+${dh}` : dh}} - (\\color{#126d5f}{${tempK}})(\\color{#2d5986}{${(ds / 1000).toFixed(3)}}) = \\mathbf{${dg > 0 ? '+' : ''}${dg.toFixed(2)}\\,\\text{kJ/mol}}`}
                />
              </div>
              <div className="text-sm font-semibold text-[#16333a] mt-2">
                {dg < -0.05 ? 'EXERGONIC (Spontaneous forward!)' : dg > 0.05 ? 'ENDERGONIC (Non-spontaneous uphill)' : 'AT EQUILIBRIUM (ΔG = 0)'}
              </div>
              <div className="text-xs text-[#50686d] mt-1">{quadrantLabel}</div>
            </div>

            <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-3 text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[#50686d]">
                  Equilibrium ratio <LatexMath latex="K^{\prime}_{\text{eq}} = e^{-\Delta G / RT}" />:
                </span>
                <span className="font-code font-bold text-[#16333a]">{formatKeq(keq)}</span>
              </div>
              <div className="text-[#50686d]">
                <strong className="text-[#16333a]">Catalyst check:</strong>{' '}
                {withEnzyme
                  ? 'Enzyme lowered the hill for faster speed, while ΔG and K′eq stayed 100% IDENTICAL!'
                  : 'Without an enzyme, even a downhill reaction can be painfully slow.'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <h4 className="font-editorial text-lg font-semibold text-[#16333a]">
              High-Energy Phosphate Transfer Staircase (ΔG°′ of Hydrolysis)
            </h4>
            <p className="text-xs text-[#50686d]">
              Compounds higher up (more negative ΔG°′) can donate phosphate DOWNHILL to ADP to make ATP. ATP sits deliberately in the middle!
            </p>
            <div className="space-y-2.5 pt-1">
              {PHOSPHATES.map((p) => {
                const widthPct = Math.round((Math.abs(p.dg) / 65) * 100);
                return (
                  <div key={p.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#16333a]">{p.name}</span>
                      <span className="font-code" style={{ color: p.color }}>{p.dg.toFixed(1)} kJ/mol</span>
                    </div>
                    <div className="h-3 w-full bg-[#f0ece1] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${widthPct}%`, backgroundColor: p.color }} />
                    </div>
                    <div className="text-[11px] text-[#50686d]">{p.reason}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">
                Past Paper Classic (2019–2023 Pokfulamase)
              </div>
              <h4 className="font-editorial text-lg font-semibold text-[#16333a]">
                Drive an Uphill Reaction with ATP Coupling
              </h4>
              <div className="rounded-lg bg-[#fdf1ee] border border-[#e6b9b3] p-3 text-xs space-y-1">
                <div className="font-semibold text-[#16333a]">Reaction 1 (Uphill Synthesis): XOH + YH → XY + H₂O</div>
                <div className="font-code text-[#b53629]">K′eq = 0.016 → ΔG°′₁ = −RT ln(0.016) = +10.25 kJ/mol</div>
              </div>

              <button
                type="button"
                onClick={() => setCoupled((c) => !c)}
                className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                  coupled
                    ? 'bg-[#126d5f] text-white'
                    : 'bg-[#fbf0e1] text-[#b85828] border border-[#e6c7a1] hover:bg-[#f5e1c7]'
                }`}
              >
                {coupled ? '✓ Coupled with ATP → AMP + PPi (−32.2 kJ/mol)' : '+ Click to Couple with ATP → AMP + PPi (−32.2 kJ/mol)'}
              </button>

              {coupled ? (
                <div className="rounded-lg bg-[#ecf4f0] border border-[#a7d4c6] p-3.5 text-xs space-y-1.5">
                  <div className="font-semibold text-[#126d5f]">Combined Enzymatic Reaction:</div>
                  <div className="font-code text-sm font-bold text-[#16333a]">
                    ΔG°′_net = (+10.25) + (−32.2) = {netCoupled.toFixed(1)} kJ/mol
                  </div>
                  <p className="text-[#50686d]">
                    Because ΔG values are additive when linked through a covalent intermediate inside the enzyme, the overall synthesis flips from uphill to strongly spontaneous!
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#50686d]">
                  Alone, XOH + YH → XY + H₂O has ΔG°′ = +10.25 kJ/mol and barely makes any product. Click above to couple it to ATP hydrolysis!
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
