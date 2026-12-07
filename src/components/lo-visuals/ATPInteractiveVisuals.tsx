'use client';

import { useState, useEffect, useRef } from 'react';

type AtpMode = 'intact' | 'adp' | 'amp' | 'cycle';
type AtpDriver = 'repulsion' | 'resonance' | 'solvation' | 'ionization' | null;

const DRIVER_META: Record<Exclude<AtpDriver, null>, { label: string; text: string }> = {
  repulsion: {
    label: '1. Repulsion Relief',
    text: 'Intact ATP jams 4 negative O⁻ charges side-by-side. Cleaving Pγ lets those repelling negative charges spring far apart into ADP³⁻ and Pi²⁻.',
  },
  resonance: {
    label: '2. Pi Resonance (4×)',
    text: 'Free inorganic phosphate (HPO₄²⁻) spreads its electrons equally across 4 equivalent resonance structures—impossible while its bridging oxygen is locked inside ATP.',
  },
  solvation: {
    label: '3. Water Solvation',
    text: 'Polar H₂O molecules wrap favorably around separated ADP³⁻ and Pi²⁻ far better than around crowded intact ATP⁴⁻, lowering free energy further.',
  },
  ionization: {
    label: '4. H⁺ Ionization',
    text: 'Hydrolysis releases a free proton (H⁺) into pH 7 buffer (where [H⁺] is tiny, 10⁻⁷ M), pulling the equilibrium even further downhill.',
  },
};

const STATE_META: Record<AtpMode, { lead: string; text: string }> = {
  intact: {
    lead: 'ATP Anatomy (Adenosine + 3 Phosphates):',
    text: 'Adenine + Ribose = Adenosine. Notice the 1 low-energy phosphoester bond vs. 2 high-energy phosphoanhydride (~) bonds crowding 4 negative O⁻ charges. Click “✂ Add H₂O Here” to cleave!',
  },
  adp: {
    lead: 'Why ATP releases −30.5 kJ/mol:',
    text: 'Breaking ANY bond actually costs energy—ATP wins because the products (ADP³⁻ + Pi²⁻ + H⁺) are vastly more stable via Repulsion Relief, 4× Pi Resonance, Water Solvation, and Ionization. Click any driver below to spotlight it!',
  },
  amp: {
    lead: 'Irreversible α–β Cleavage (DNA/RNA & Luciferase):',
    text: 'Attack at Pα releases AMP + PPi (−32.2 kJ/mol). Inorganic pyrophosphatase immediately splits PPi → 2 Pi (−19.2 kJ/mol more) for ≈ −51.4 kJ/mol total pull!',
  },
  cycle: {
    lead: 'Why ATP is a Rechargeable “Currency” (Not Long-Term Storage):',
    text: 'Cells never stockpile mountains of ATP—they continuously spend ATP → ADP + Pi for cellular work and immediately recharge ADP + Pi → ATP using glucose/O₂, recycling roughly your body weight every single day!',
  },
};

export function ATPStudioVisual() {
  const [mode, setMode] = useState<AtpMode>('intact');
  const [mgOn, setMgOn] = useState(false);
  const [driver, setDriver] = useState<AtpDriver>(null);

  const selectMode = (next: AtpMode) => {
    setMode(next);
    if (next !== 'adp') setDriver(null);
  };

  const toggleMg = () => {
    setMgOn((prev) => {
      const next = !prev;
      if (next && mode !== 'intact') {
        setMode('intact');
        setDriver(null);
      }
      return next;
    });
  };

  const toggleDriver = (d: Exclude<AtpDriver, null>) => {
    if (mode !== 'adp') {
      setMode('adp');
      setMgOn(false);
    }
    setDriver((prev) => (prev === d ? null : d));
  };

  const showAllDrivers = !driver;
  const betaShift = mode === 'amp' ? 38 : 0;
  const gammaShift = mode === 'adp' ? 60 : mode === 'amp' ? 38 : 0;
  const ballShift = mode === 'adp' ? 104 : mode === 'amp' ? 158 : 0;

  const dgPillText =
    mode === 'cycle'
      ? '±30.5 kJ/mol Loop'
      : mode === 'adp'
        ? 'ΔG°′ = −30.5 kJ/mol'
        : mode === 'amp'
          ? 'ΔG°′ ≈ −51.4 kJ/mol'
          : mgOn
            ? 'Mg·ATP²⁻ Ready'
            : 'High G (4− Tense)';

  const leadText = driver
    ? `Driver Spotlight (${DRIVER_META[driver].label}):`
    : mgOn && mode === 'intact'
      ? 'Mg²⁺ Shield ON (Mg·ATP²⁻):'
      : STATE_META[mode].lead;

  const bodyText = driver
    ? DRIVER_META[driver].text
    : mgOn && mode === 'intact'
      ? 'In real cells, Mg²⁺ bridges the β and γ oxygens to dampen electrostatic repulsion and position ATP cleanly inside kinase and PCR enzyme active sites.'
      : STATE_META[mode].text;

  return (
    <div className="space-y-2.5">
      {/* Control row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="ATP interactive modes">
          {[
            { id: 'intact' as const, label: '1. ATP Structure', activeCls: 'bg-[#16333a] text-white border-[#16333a]' },
            { id: 'adp' as const, label: '2. Hydrolyze → ADP + Pi', activeCls: 'bg-[#126d5f] text-white border-[#126d5f]' },
            { id: 'amp' as const, label: '3. Cleave α–β → AMP + 2Pi', activeCls: 'bg-[#b85828] text-white border-[#b85828]' },
            { id: 'cycle' as const, label: '4. ATP ↔ ADP Cycle', activeCls: 'bg-[#2d5986] text-white border-[#2d5986]' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => selectMode(btn.id)}
              className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer ${
                mode === btn.id ? btn.activeCls : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMg}
            className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              mgOn && mode === 'intact'
                ? 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
            }`}
          >
            <span className={`inline-block w-2 h-2 rounded-full ${mgOn && mode === 'intact' ? 'bg-white' : 'bg-[#126d5f]'}`} />
            <span>Mg²⁺ Shield</span>
          </button>
          <span className="font-code font-bold px-2.5 py-1 rounded-md bg-white border border-[#dcd5c5] text-[#16333a]">
            {dgPillText}
          </span>
        </div>
      </div>

      {/* Main SVG Canvas */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 700 264" className="w-full min-w-[560px] h-auto select-none" role="img" aria-label="Interactive ATP molecular anatomy, hydrolysis stability drivers, and ATP-ADP energy cycle">
          <defs>
            <marker id="atp-arr-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#126d5f" />
            </marker>
            <marker id="atp-arr-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#2d5986" />
            </marker>
            <radialGradient id="atp-res-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#126d5f" stopOpacity="0.34" />
              <stop offset="70%" stopColor="#126d5f" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#126d5f" stopOpacity="0" />
            </radialGradient>
          </defs>

          {mode !== 'cycle' ? (
            <g>
              {/* Nested AMP / ADP / ATP Anatomy Brackets (Intact Mode) */}
              <g style={{ opacity: mode === 'intact' ? 1 : 0, transition: 'opacity 0.35s ease' }}>
                <path d="M 20,21 L 20,14 L 263,14 L 263,21" fill="none" stroke="#2d5986" strokeWidth="1.6" />
                <text x="270" y="19" fill="#2d5986" fontSize="12" fontWeight="700">AMP</text>
                <path d="M 20,37 L 20,30 L 357,30 L 357,37" fill="none" stroke="#126d5f" strokeWidth="1.6" />
                <text x="364" y="35" fill="#126d5f" fontSize="12" fontWeight="700">ADP</text>
                <path d="M 20,53 L 20,46 L 494,46 L 494,53" fill="none" stroke="#b85828" strokeWidth="1.8" />
                <text x="501" y="51" fill="#b85828" fontSize="12" fontWeight="700">ATP</text>
              </g>

              {/* Adenosine (Adenine Purine + Ribose) */}
              <g>
                <polygon points="22,88 44,74 66,88 66,112 44,126 22,112" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
                <polygon points="66,88 89,80 103,100 89,120 66,112" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
                <line x1="28" y1="92" x2="28" y2="108" stroke="#2d5986" strokeWidth="1.6" />
                <line x1="45" y1="81" x2="60" y2="90" stroke="#2d5986" strokeWidth="1.6" />
                <line x1="45" y1="119" x2="60" y2="110" stroke="#2d5986" strokeWidth="1.6" />
                <line x1="86" y1="87" x2="96" y2="100" stroke="#2d5986" strokeWidth="1.6" />
                <line x1="44" y1="74" x2="44" y2="66" stroke="#2d5986" strokeWidth="1.8" />
                <text x="44" y="64" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">NH₂</text>
                <text x="45" y="105" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
                <text x="56" y="142" textAnchor="middle" fill="#50686d" fontSize="12" fontWeight="600">Adenine</text>

                <line x1="89" y1="120" x2="106" y2="156" stroke="#16333a" strokeWidth="2" />

                <polygon points="138,134 170,156 158,192 118,192 106,156" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
                <circle cx="138" cy="134" r="9" fill="#fffefa" />
                <text x="138" y="138" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">O</text>
                <line x1="118" y1="192" x2="113" y2="204" stroke="#126d5f" strokeWidth="1.6" />
                <line x1="158" y1="192" x2="163" y2="204" stroke="#126d5f" strokeWidth="1.6" />
                <text x="138" y="218" textAnchor="middle" fill="#50686d" fontSize="12" fontWeight="600">Ribose</text>

                <path d="M 20,224 L 20,231 L 174,231 L 174,224" fill="none" stroke="#50686d" strokeWidth="1.4" />
                <text x="97" y="248" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Adenosine</text>

                <polyline points="170,156 186,138 228,138" fill="none" stroke="#16333a" strokeWidth="2.2" />
                <circle cx="205" cy="138" r="10" fill="#fffefa" />
                <text x="205" y="142" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">O</text>
                <text x="204" y="120" textAnchor="middle" fill="#50686d" fontSize="11.5" fontWeight="600" style={{ opacity: mode === 'intact' ? 1 : 0.45 }}>
                  Ester
                </text>
              </g>

              {/* Alpha Phosphate */}
              <g>
                <line x1="242" y1="121" x2="242" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <line x1="248" y1="121" x2="248" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <text x="245" y="98" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">O</text>
                <line x1="245" y1="155" x2="245" y2="171" stroke="#16333a" strokeWidth="2" />
                <circle cx="245" cy="185" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                <text x="245" y="189" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>
                <circle cx="245" cy="138" r="17" fill="#126d5f" />
                <text x="245" y="143" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Pα</text>
                <g style={{ opacity: mode === 'amp' ? 1 : 0, transition: 'opacity 0.35s ease' }}>
                  <line x1="262" y1="138" x2="278" y2="138" stroke="#16333a" strokeWidth="2" />
                  <circle cx="291" cy="138" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                  <text x="291" y="142" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>
                </g>
              </g>

              {/* Alpha-Beta Bond */}
              <g style={{ opacity: mode === 'amp' ? 0 : 1, transition: 'opacity 0.35s ease' }}>
                <line x1="262" y1="138" x2="322" y2="138" stroke="#b85828" strokeWidth="2.6" />
                <circle cx="292" cy="138" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.4" />
                <text x="292" y="142" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">O</text>
                <text x="292" y="119" textAnchor="middle" fill="#b85828" fontSize="13" fontWeight="700">~</text>
              </g>

              {/* Beta Phosphate */}
              <g className="bioc-move" style={{ transform: `translateX(${betaShift}px)` }}>
                <g style={{ opacity: mode === 'amp' ? 1 : 0, transition: 'opacity 0.35s ease' }}>
                  <line x1="305" y1="138" x2="322" y2="138" stroke="#16333a" strokeWidth="2" />
                  <text x="292" y="142" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">HO</text>
                </g>
                <line x1="336" y1="121" x2="336" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <line x1="342" y1="121" x2="342" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <text x="339" y="98" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">O</text>
                <line x1="339" y1="155" x2="339" y2="171" stroke="#16333a" strokeWidth="2" />
                <circle cx="339" cy="185" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                <text x="339" y="189" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>
                <circle cx="339" cy="138" r="17" fill="#126d5f" />
                <text x="339" y="143" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Pβ</text>
                <g style={{ opacity: mode === 'adp' ? 1 : 0, transition: 'opacity 0.35s ease' }}>
                  <line x1="356" y1="138" x2="371" y2="138" stroke="#16333a" strokeWidth="2" />
                  <circle cx="384" cy="138" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                  <text x="384" y="142" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>
                </g>
              </g>

              {/* Beta-Gamma Bond */}
              <g
                className="bioc-move"
                style={{
                  transform: `translateX(${betaShift}px)`,
                  opacity: mode === 'adp' ? 0 : mode === 'amp' ? 0.55 : 1,
                }}
              >
                <line x1="356" y1="138" x2="416" y2="138" stroke="#b85828" strokeWidth="3" />
                <circle cx="386" cy="138" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.6" />
                <text x="386" y="142" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">O</text>
              </g>

              {/* Clickable Scissor Target on Beta-Gamma Bond */}
              <g
                onClick={() => selectMode('adp')}
                style={{
                  opacity: mode === 'intact' ? 1 : 0,
                  pointerEvents: mode === 'intact' ? 'auto' : 'none',
                  cursor: 'pointer',
                  transition: 'opacity 0.35s ease',
                }}
              >
                <line x1="386" y1="84" x2="386" y2="124" stroke="#b85828" strokeWidth="1.8" strokeDasharray="4 3" />
                <rect x="328" y="57" width="116" height="27" rx="13" fill="#b85828" />
                <text x="386" y="75" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">✂ Add H₂O Here</text>
              </g>

              {/* Pyrophosphatase Callout in AMP mode */}
              <g style={{ opacity: mode === 'amp' ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
                <line x1="424" y1="62" x2="424" y2="204" stroke="#b85828" strokeWidth="2" strokeDasharray="4 4" />
                <rect x="356" y="30" width="136" height="26" rx="13" fill="#b85828" />
                <text x="424" y="47" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">PPi → 2 Pi (PPase!)</text>
                <text x="424" y="226" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Extra −19.2 kJ/mol pull!</text>
              </g>

              {/* Gamma Phosphate */}
              <g className="bioc-move" style={{ transform: `translateX(${gammaShift}px)` }}>
                {/* Resonance Halo */}
                <g
                  style={{
                    opacity: mode === 'adp' ? (showAllDrivers || driver === 'resonance' ? 1 : 0.14) : 0,
                    transition: 'opacity 0.35s ease',
                  }}
                >
                  <circle cx="433" cy="138" r="56" fill="url(#atp-res-grad)" className="bioc-pulse" />
                  <circle cx="433" cy="138" r="46" fill="none" stroke="#126d5f" strokeWidth="2" className="bioc-flow" />
                  <text x="433" y="62" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">4 Resonance Forms</text>
                </g>

                <g style={{ opacity: mode === 'adp' ? 1 : 0, transition: 'opacity 0.35s ease' }}>
                  <line x1="402" y1="138" x2="416" y2="138" stroke="#126d5f" strokeWidth="2" />
                  <text x="389" y="142" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">HO</text>
                </g>

                <line x1="430" y1="121" x2="430" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <line x1="436" y1="121" x2="436" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <text x="433" y="98" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">O</text>

                <line x1="433" y1="155" x2="433" y2="171" stroke="#16333a" strokeWidth="2" />
                <circle cx="433" cy="185" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                <text x="433" y="189" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>

                <line x1="450" y1="138" x2="466" y2="138" stroke="#16333a" strokeWidth="2" />
                <circle cx="479" cy="138" r="13" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
                <text x="479" y="142" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>

                <circle cx="433" cy="138" r="17" fill={mode === 'adp' ? '#126d5f' : '#b85828'} />
                <text x="433" y="143" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Pγ</text>
              </g>

              {/* Electrostatic Repulsion Arcs */}
              <g style={{ opacity: mode === 'intact' ? (mgOn ? 0.25 : 1) : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
                <g className="bioc-repel">
                  <path d="M 262,191 Q 292,209 322,191" fill="none" stroke="#9b3a24" strokeWidth="2.2" strokeDasharray="4 2" />
                  <text x="292" y="216" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">↔</text>
                  <path d="M 356,191 Q 386,209 416,191" fill="none" stroke="#9b3a24" strokeWidth="2.2" strokeDasharray="4 2" />
                  <text x="386" y="216" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">↔</text>
                  <path d="M 450,183 Q 474,177 479,156" fill="none" stroke="#9b3a24" strokeWidth="2.2" strokeDasharray="4 2" />
                </g>
                {!mgOn ? (
                  <text x="372" y="248" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">
                    2 phosphoanhydride (~) bonds + 4 crowded O⁻ repel!
                  </text>
                ) : null}
              </g>

              {/* Mg2+ Shield Layer */}
              <g style={{ opacity: mode === 'intact' && mgOn ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
                <line x1="350" y1="195" x2="374" y2="214" stroke="#126d5f" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="422" y1="195" x2="398" y2="214" stroke="#126d5f" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx="386" cy="218" r="16" fill="#126d5f" />
                <text x="386" y="222" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Mg²⁺</text>
                <text x="386" y="252" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">
                  Mg²⁺ shields β/γ O⁻ so kinases can grip ATP
                </text>
              </g>

              {/* Post-Hydrolysis Stability Callouts */}
              <g
                style={{
                  opacity: mode === 'adp' ? (showAllDrivers || driver === 'repulsion' ? 1 : 0.15) : 0,
                  pointerEvents: 'none',
                  transition: 'opacity 0.35s ease',
                }}
              >
                <line x1="402" y1="164" x2="438" y2="164" stroke="#126d5f" strokeWidth="2" strokeDasharray="3 2" />
                <text x="420" y="181" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Split!</text>
                <text x="360" y="248" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">
                  ADP³⁻ (3−) + free HPO₄²⁻ (2−) separated
                </text>
              </g>

              <g
                style={{
                  opacity: mode === 'adp' ? (showAllDrivers || driver === 'solvation' ? 1 : 0.14) : 0,
                  pointerEvents: 'none',
                  transition: 'opacity 0.35s ease',
                }}
              >
                {[
                  { x: 366, y: 84 },
                  { x: 398, y: 196 },
                  { x: 488, y: 206 },
                ].map((w) => (
                  <g key={`${w.x}-${w.y}`} className="bioc-bob">
                    <rect x={w.x} y={w.y} width="44" height="20" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.3" />
                    <text x={w.x + 22} y={w.y + 14} textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">H₂O</text>
                  </g>
                ))}
              </g>

              <g
                style={{
                  opacity: mode === 'adp' ? (showAllDrivers || driver === 'ionization' ? 1 : 0.16) : 0,
                  pointerEvents: 'none',
                  transition: 'opacity 0.35s ease',
                }}
              >
                <g className="bioc-bob">
                  <circle cx="394" cy="42" r="15" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="1.8" />
                  <text x="394" y="47" textAnchor="middle" fill="#6b3fa0" fontSize="12" fontWeight="700">+H⁺</text>
                </g>
              </g>

              {/* Right Free-Energy (G) Barometer */}
              <g>
                <line x1="576" y1="16" x2="576" y2="248" stroke="#dcd5c5" strokeWidth="1.5" />
                <text x="638" y="24" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Free Energy (G)</text>
                <rect x="606" y="42" width="14" height="186" rx="7" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
                <line x1="598" y1="56" x2="628" y2="56" stroke="#9b3a24" strokeWidth="1.8" strokeDasharray="3 2" />
                <text x="634" y="60" fill="#9b3a24" fontSize="12" fontWeight="600">ATP⁴⁻</text>
                <line
                  x1="613"
                  y1="60"
                  x2="613"
                  y2={mode === 'adp' ? 146 : mode === 'amp' ? 200 : 60}
                  stroke="#126d5f"
                  strokeWidth="3"
                  markerEnd="url(#atp-arr-teal)"
                  style={{ opacity: mode === 'intact' ? 0 : 1, transition: 'all 0.55s ease' }}
                />
                <circle
                  cx="613"
                  cy="56"
                  r="9"
                  fill={mode === 'adp' ? '#126d5f' : mode === 'amp' ? '#b85828' : mgOn ? '#126d5f' : '#9b3a24'}
                  stroke="#fffefa"
                  strokeWidth="2"
                  className="bioc-move"
                  style={{ transform: `translateY(${ballShift}px)` }}
                />
                <text x="634" y="148" fill={mode === 'adp' ? '#126d5f' : mode === 'amp' ? '#b85828' : '#50686d'} fontSize="12" fontWeight="700">
                  {mode === 'adp' ? '−30.5 kJ' : mode === 'amp' ? '−51.4 kJ' : '0 kJ'}
                </text>
                <text x="634" y="166" fill="#50686d" fontSize="12">
                  {mode === 'adp' ? 'ADP + Pi' : mode === 'amp' ? 'AMP + 2Pi' : mgOn ? 'Shielded' : 'Tense'}
                </text>
              </g>
            </g>
          ) : (
            /* VIEW 4: ATP <-> ADP RECHARGEABLE CURRENCY CYCLE */
            <g>
              <rect x="242" y="12" width="216" height="66" rx="12" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
              <text x="350" y="34" textAnchor="middle" fill="#126d5f" fontSize="13.5" fontWeight="700">ATP (Charged Currency)</text>
              <rect x="278" y="44" width="42" height="22" rx="5" fill="#126d5f" />
              <text x="299" y="59" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Pα</text>
              <rect x="328" y="44" width="42" height="22" rx="5" fill="#126d5f" />
              <text x="349" y="59" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Pβ</text>
              <rect x="378" y="44" width="42" height="22" rx="5" fill="#b85828" />
              <text x="399" y="59" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Pγ</text>

              <rect x="242" y="186" width="216" height="66" rx="12" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
              <text x="350" y="208" textAnchor="middle" fill="#b85828" fontSize="13.5" fontWeight="700">ADP + Pi (Discharged)</text>
              <rect x="268" y="218" width="42" height="22" rx="5" fill="#126d5f" />
              <text x="289" y="233" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Pα</text>
              <rect x="316" y="218" width="42" height="22" rx="5" fill="#126d5f" />
              <text x="337" y="233" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Pβ</text>
              <text x="372" y="233" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="700">+</text>
              <rect x="386" y="218" width="44" height="22" rx="11" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
              <text x="408" y="233" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Pi</text>

              <circle cx="350" cy="132" r="35" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.8" />
              <text x="350" y="128" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">~Body Wt</text>
              <text x="350" y="144" textAnchor="middle" fill="#50686d" fontSize="11.5">recycled/day</text>

              <path d="M 240,206 Q 214,132 240,58" fill="none" stroke="#2d5986" strokeWidth="3" className="bioc-flow" markerEnd="url(#atp-arr-blue)" />
              <rect x="8" y="66" width="196" height="132" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
              <text x="106" y="88" textAnchor="middle" fill="#2d5986" fontSize="12.5" fontWeight="700">RECHARGE (+30.5 kJ)</text>
              <text x="106" y="106" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="600">Phosphorylation (− H₂O)</text>
              <line x1="22" y1="116" x2="190" y2="116" stroke="#c7d8ea" strokeWidth="1" />
              <text x="20" y="135" fill="#16333a" fontSize="12">• Glycolysis (PEP, 1,3-BPG)</text>
              <text x="20" y="154" fill="#16333a" fontSize="12">• Mitochondrial ETC / O₂</text>
              <text x="20" y="173" fill="#16333a" fontSize="12">• Muscle Phosphocreatine</text>

              <path d="M 460,58 Q 486,132 460,206" fill="none" stroke="#126d5f" strokeWidth="3" className="bioc-flow" markerEnd="url(#atp-arr-teal)" />
              <rect x="496" y="66" width="196" height="132" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
              <text x="594" y="88" textAnchor="middle" fill="#126d5f" fontSize="12.5" fontWeight="700">SPEND (−30.5 kJ)</text>
              <text x="594" y="106" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="600">Hydrolysis (+ H₂O)</text>
              <line x1="510" y1="116" x2="678" y2="116" stroke="#b8d8cc" strokeWidth="1" />
              <text x="508" y="135" fill="#16333a" fontSize="12">• Biosynthesis (DNA/Prot)</text>
              <text x="508" y="154" fill="#16333a" fontSize="12">• Active Ion Pumps</text>
              <text x="508" y="173" fill="#16333a" fontSize="12">• Muscle &amp; Luciferase</text>
            </g>
          )}
        </svg>
      </div>

      {/* 4-Driver Spotlight Bar + Plain-English Intuition */}
      <div className="space-y-2 text-xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {(['repulsion', 'resonance', 'solvation', 'ionization'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => toggleDriver(d)}
              className={`px-2.5 py-1.5 rounded-md border text-left font-bold transition-colors cursor-pointer ${
                driver === d
                  ? 'bg-[#126d5f] text-white border-[#126d5f]'
                  : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
              }`}
            >
              {DRIVER_META[d].label}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-[#16333a] leading-relaxed">
          <strong className="text-[#126d5f]">{leadText}</strong> {bodyText}
        </div>
      </div>
    </div>
  );
}

export function PhosphorylWaterfallVisual() {
  const [selected, setSelected] = useState(0);
  const rows = [
    {
      name: 'Phosphoenolpyruvate (PEP)',
      tier: 'ABOVE ATP · Makes ATP!',
      val: '−61.9 kJ',
      w: 96,
      col: '#b85828',
      reason: '1-word hook: TAUTOMERIZATION! Once phosphate leaves, unstable enol-pyruvate snaps into stable keto-pyruvate (Glycolysis Step 10 — Pyruvate Kinase).',
    },
    {
      name: '1,3-Bisphosphoglycerate',
      tier: 'ABOVE ATP · Makes ATP!',
      val: '−49.3 kJ',
      w: 78,
      col: '#c46f2b',
      reason: 'Glycolysis Step 7 substrate-level phosphorylation: acyl-phosphate cleavage yields resonance-stabilized 3-phosphoglycerate.',
    },
    {
      name: 'Phosphocreatine (PCr)',
      tier: 'ABOVE ATP · Makes ATP!',
      val: '−43.0 kJ',
      w: 68,
      col: '#2d5986',
      reason: 'Muscle & brain 5–8 second sprint reserve: rapidly hands phosphate to ADP to regenerate ATP via creatine resonance.',
    },
    {
      name: 'ATP → ADP + Pi (MIDDLEMAN!)',
      tier: 'MIDDLE CURRENCY',
      val: '−30.5 kJ',
      w: 50,
      col: '#126d5f',
      reason: 'Deliberately sits in the MIDDLE! Takes phosphate downhill from PEP/1,3-BPG/PCr and hands phosphate downhill to glucose or proteins. (Acetyl-CoA thioester ≈ −31.4 sits right beside it.)',
    },
    {
      name: 'Glucose 6-phosphate (G6P)',
      tier: 'BELOW ATP · Cannot Make ATP',
      val: '−13.8 kJ',
      w: 24,
      col: '#7a8a8e',
      reason: 'Ordinary low-energy phosphate ester: receives phosphate FROM ATP (Hexokinase), can NEVER run backwards to phosphorylate ADP!',
    },
  ];
  const cur = rows[selected];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] px-3 py-1.5 text-xs">
        <span className="font-bold text-[#b85828]">Past-Paper Triage (2019–2025):</span>
        <span className="text-[#16333a]">
          <strong>Do NOT memorize the exact decimals!</strong> Only know the <strong>3-tier order</strong> (PEP / 1,3-BPG / PCr ABOVE ATP; G6P BELOW ATP).
        </span>
      </div>

      <div className="space-y-1.5">
        {rows.map((r, i) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setSelected(i)}
            className={`w-full grid grid-cols-12 items-center gap-2 text-xs px-2 py-1.5 rounded-lg border transition-all cursor-pointer text-left ${
              selected === i ? 'bg-white border-[#16333a] shadow-xs' : 'bg-transparent border-transparent hover:bg-white/70'
            }`}
          >
            <div className="col-span-5 font-semibold text-[#16333a] truncate">{r.name}</div>
            <div className="col-span-5 h-4 rounded-full bg-[#efeadd] overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${r.w}%`, backgroundColor: r.col }} />
            </div>
            <div className="col-span-2 text-right font-code font-bold" style={{ color: r.col }}>{r.val}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-white border-l-4 px-3 py-2 text-xs text-[#16333a]" style={{ borderLeftColor: cur.col }}>
        <span className="font-bold uppercase tracking-wider mr-1.5" style={{ color: cur.col }}>[{cur.tier}]</span>
        {cur.reason}
      </div>
    </div>
  );
}

export function PhosphorylTransferVisual() {
  const [mode, setMode] = useState<'myth' | 'step1' | 'step2'>('step1');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const go = (next: 'myth' | 'step1' | 'step2') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setMode(next);
  };

  const replay = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMode('step1');
    timerRef.current = setTimeout(() => {
      setMode('step2');
      timerRef.current = null;
    }, 1400);
  };

  return (
    <div className="space-y-2.5">
      {/* Control row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => go('myth')}
            className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer ${
              mode === 'myth' ? 'bg-[#9b3a24] text-white border-[#9b3a24]' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#9b3a24]'
            }`}
          >
            ✗ Myth: Just Heat?
          </button>
          <button
            type="button"
            onClick={() => go('step1')}
            className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer ${
              mode === 'step1' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#b85828]'
            }`}
          >
            Step 1: ATP Activates
          </button>
          <button
            type="button"
            onClick={() => go('step2')}
            className={`px-2.5 py-1.5 rounded-md font-bold border transition-colors cursor-pointer ${
              mode === 'step2' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5] hover:border-[#126d5f]'
            }`}
          >
            Step 2: NH₃ Kicks Out Pi
          </button>
          <button
            type="button"
            onClick={replay}
            className="px-2.5 py-1.5 rounded-md font-bold border border-[#126d5f] bg-[#ecf4f0] text-[#126d5f] hover:bg-[#126d5f] hover:text-white transition-colors cursor-pointer"
          >
            ▶ Replay 1 → 2
          </button>
        </div>

        <span className="font-code font-bold px-2.5 py-1 rounded-md bg-white border border-[#dcd5c5] text-[#16333a]">
          {mode === 'myth' ? 'Stuck: +14.2 kJ/mol' : mode === 'step1' ? 'Activated Intermediate' : 'Net: −16.3 kJ/mol ✓'}
        </span>
      </div>

      {/* Main SVG */}
      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 700 232" className="w-full min-w-[560px] h-auto select-none" role="img" aria-label="Glutamine synthetase covalent phosphoryl group transfer vs bare hydrolysis heat myth">
          <defs>
            <marker id="pt-arr-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#b85828" />
            </marker>
            <marker id="pt-arr-teal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#126d5f" />
            </marker>
            <marker id="pt-arr-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#9b3a24" />
            </marker>
            <radialGradient id="pt-pi-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#126d5f" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#126d5f" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Active Site Pocket */}
          <g style={{ opacity: mode === 'myth' ? 0 : 1, transition: 'opacity 0.35s ease' }}>
            <rect x="12" y="14" width="676" height="206" rx="18" fill="#ecf4f0" fillOpacity="0.5" stroke="#126d5f" strokeWidth="1.6" strokeDasharray="6 4" />
            <text x="28" y="34" fill="#126d5f" fontSize="12" fontWeight="700">
              Enzyme Active Site (Glutamine Synthetase) — Direct Covalent Group Transfer
            </text>
          </g>

          {/* Myth Layer */}
          <g style={{ opacity: mode === 'myth' ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
            <rect x="12" y="16" width="356" height="202" rx="14" fill="#fbe9e4" fillOpacity="0.55" stroke="#9b3a24" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="26" y="36" fill="#9b3a24" fontSize="12" fontWeight="700">Uphill Biosynthesis (+14.2 kJ/mol — STUCK!)</text>
            <g className="bioc-bob">
              <rect x="274" y="48" width="56" height="28" rx="14" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
              <text x="302" y="66" textAnchor="middle" fill="#2d5986" fontSize="13" fontWeight="700">NH₃</text>
            </g>
            <path d="M 272,72 Q 246,84 226,104" fill="none" stroke="#9b3a24" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#pt-arr-red)" />
            <text x="255" y="96" fill="#9b3a24" fontSize="13" fontWeight="700">✗</text>
            <line x1="222" y1="126" x2="248" y2="126" stroke="#16333a" strokeWidth="2.2" />
            <circle cx="264" cy="126" r="15" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.8" />
            <text x="264" y="130" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻</text>
            <text x="190" y="182" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">O⁻ is a TERRIBLE leaving group!</text>
            <text x="190" y="201" textAnchor="middle" fill="#50686d" fontSize="12">NH₃ bounces off → 0% Glutamine made</text>

            <line x1="392" y1="22" x2="392" y2="212" stroke="#dcd5c5" strokeWidth="2" strokeDasharray="4 4" />

            <rect x="414" y="16" width="274" height="202" rx="14" fill="#fbf0e1" fillOpacity="0.65" stroke="#b85828" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="551" y="36" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Bare ATP Hydrolysis in Water</text>
            <rect x="444" y="54" width="134" height="32" rx="8" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
            <text x="511" y="74" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">ATP + H₂O</text>
            <line x1="511" y1="88" x2="511" y2="128" stroke="#b85828" strokeWidth="2.4" markerEnd="url(#pt-arr-amber)" />
            <rect x="444" y="138" width="134" height="32" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.8" />
            <text x="511" y="158" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">ADP + Pi</text>
            <g className="bioc-heat">
              <path d="M 594,126 Q 604,116 594,106 Q 584,96 594,86" fill="none" stroke="#9b3a24" strokeWidth="2.2" />
              <path d="M 614,126 Q 624,116 614,106 Q 604,96 614,86" fill="none" stroke="#9b3a24" strokeWidth="2.2" />
              <path d="M 634,126 Q 644,116 634,106 Q 624,96 634,86" fill="none" stroke="#9b3a24" strokeWidth="2.2" />
            </g>
            <text x="618" y="76" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">HEAT!</text>
            <text x="551" y="201" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">−30.5 kJ wasted as warmth</text>
          </g>

          {/* Shared Glutamate Backbone */}
          <g>
            <rect x="30" y="108" width="132" height="36" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
            <text x="96" y="130" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">Glutamate Body</text>
            <line x1="162" y1="126" x2="189" y2="126" stroke="#16333a" strokeWidth="2.2" />
            <line x1="203" y1="109" x2="203" y2="90" stroke="#16333a" strokeWidth="1.8" />
            <line x1="209" y1="109" x2="209" y2="90" stroke="#16333a" strokeWidth="1.8" />
            <text x="206" y="83" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">O</text>
            <circle cx="206" cy="126" r="16" fill="#2d5986" />
            <text x="206" y="131" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">C</text>
          </g>

          {/* Covalent -O-P_gamma -> Free Pi */}
          <g
            className="bioc-move"
            style={{
              opacity: mode === 'myth' ? 0 : 1,
              transform: `translateX(${mode === 'step2' ? 108 : 0}px)`,
            }}
          >
            <circle cx="322" cy="126" r="46" fill="url(#pt-pi-halo)" className="bioc-pulse" style={{ opacity: mode === 'step2' ? 1 : 0 }} />
            <line x1="222" y1="126" x2="245" y2="126" stroke="#b85828" strokeWidth="2.8" style={{ opacity: mode === 'step1' ? 1 : 0 }} />
            <circle cx="258" cy="126" r="12" fill="#fffefa" stroke={mode === 'step2' ? '#126d5f' : '#b85828'} strokeWidth="1.8" />
            <text x="258" y="130" textAnchor="middle" fill={mode === 'step2' ? '#126d5f' : '#b85828'} fontSize="11.5" fontWeight="700">
              {mode === 'step2' ? 'HO' : 'O'}
            </text>
            <line x1="270" y1="126" x2="290" y2="126" stroke={mode === 'step2' ? '#126d5f' : '#b85828'} strokeWidth="2.6" />
            <rect x="290" y="106" width="76" height="40" rx="20" fill={mode === 'step2' ? '#126d5f' : '#b85828'} />
            <text x="328" y="131" textAnchor="middle" fill="white" fontSize="12.5" fontWeight="700">
              {mode === 'step2' ? 'HPO₄²⁻' : 'PO₃²⁻'}
            </text>
          </g>

          {/* NH3 -> -NH2 */}
          <g
            className="bioc-move"
            style={{
              opacity: mode === 'myth' ? 0 : 1,
              transform: mode === 'step1' ? 'translate(0px, -44px)' : 'translate(0px, 0px)',
            }}
          >
            <line x1="222" y1="126" x2="248" y2="126" stroke="#126d5f" strokeWidth="2.8" style={{ opacity: mode === 'step2' ? 1 : 0 }} />
            <rect x="248" y="108" width="60" height="36" rx="18" fill={mode === 'step2' ? '#126d5f' : '#2d5986'} />
            <text x="278" y="131" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
              {mode === 'step2' ? 'NH₂' : 'NH₃'}
            </text>
          </g>

          {/* Step 1 Callouts */}
          <g style={{ opacity: mode === 'step1' ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
            <path d="M 488,104 Q 436,62 362,102" fill="none" stroke="#b85828" strokeWidth="2.4" className="bioc-flow" markerEnd="url(#pt-arr-amber)" />
            <text x="446" y="64" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">ATP donates Pγ!</text>
            <path d="M 32,158 L 32,168 L 366,168 L 366,158" fill="none" stroke="#b85828" strokeWidth="1.8" />
            <text x="199" y="188" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">γ-Glutamyl Phosphate (Activated Intermediate!)</text>
            <text x="199" y="206" textAnchor="middle" fill="#50686d" fontSize="12">Now carries a great phosphate leaving group</text>
            <text x="278" y="56" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">NH₃ ready ↓</text>
          </g>

          {/* Step 2 Callouts */}
          <g style={{ opacity: mode === 'step2' ? 1 : 0, pointerEvents: 'none', transition: 'opacity 0.35s ease' }}>
            <path d="M 308,100 Q 344,68 386,98" fill="none" stroke="#126d5f" strokeWidth="2.2" className="bioc-flow" markerEnd="url(#pt-arr-teal)" />
            <text x="352" y="66" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">NH₃ displaces Pi!</text>
            <path d="M 32,158 L 32,168 L 308,168 L 308,158" fill="none" stroke="#126d5f" strokeWidth="1.8" />
            <text x="170" y="188" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Glutamine (Amide Product ✓)</text>
            <text x="170" y="206" textAnchor="middle" fill="#50686d" fontSize="12">Covalent C–N bond formed!</text>
            <text x="336" y="131" textAnchor="middle" fill="#16333a" fontSize="16" fontWeight="700">+</text>
            <text x="488" y="131" textAnchor="middle" fill="#16333a" fontSize="16" fontWeight="700">+</text>
            <text x="414" y="188" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Free Pi (HPO₄²⁻)</text>
            <text x="414" y="206" textAnchor="middle" fill="#50686d" fontSize="12">Resonance-stabilized!</text>
          </g>

          {/* Departing ADP */}
          <g className="bioc-move" style={{ opacity: mode === 'myth' ? 0 : 1, transform: `translateX(${mode === 'step2' ? 4 : 0}px)` }}>
            <rect x="506" y="106" width="164" height="40" rx="10" fill="#fffefa" stroke="#126d5f" strokeWidth="1.8" />
            <text x="588" y="131" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Adenosine—Pα—Pβ</text>
            <text x="588" y="168" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">ADP leaves →</text>
            <text x="588" y="186" textAnchor="middle" fill="#50686d" fontSize="12">(Donated its Pγ!)</text>
          </g>
        </svg>
      </div>

      {/* Equation Sum + Intuition */}
      <div className="space-y-1.5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 font-code">
          <div className={`px-2.5 py-1.5 rounded-md border ${mode === 'step1' ? 'bg-[#fbf0e1] border-[#b85828] text-[#16333a] font-bold' : 'bg-white border-[#e5dfd0] text-[#50686d]'}`}>
            Step 1: Glu + ATP → Glu–P + ADP
          </div>
          <div className={`px-2.5 py-1.5 rounded-md border ${mode === 'step2' ? 'bg-[#ecf4f0] border-[#126d5f] text-[#16333a] font-bold' : 'bg-white border-[#e5dfd0] text-[#50686d]'}`}>
            Step 2: Glu–P + NH₃ → Gln + Pi
          </div>
          <div className={`px-2.5 py-1.5 rounded-md border ${mode === 'step2' ? 'bg-[#ecf4f0] border-[#126d5f] text-[#126d5f] font-bold' : 'bg-white border-[#e5dfd0] text-[#50686d]'}`}>
            Net: +14.2 − 30.5 = −16.3 kJ/mol
          </div>
        </div>
        <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-[#16333a] leading-relaxed">
          {mode === 'myth' ? (
            <>
              <strong className="text-[#9b3a24]">Common Trap:</strong> Breaking ATP in water just warms up the tube! Without a shared covalent intermediate, Glutamate + NH₃ still faces +14.2 kJ/mol uphill and makes zero Glutamine.
            </>
          ) : mode === 'step1' ? (
            <>
              <strong className="text-[#b85828]">Step 1 (Activation):</strong> ATP covalently staples its γ-phosphate onto Glutamate, turning a terrible leaving group (O⁻) into a high-energy acyl-phosphate intermediate while ADP departs.
            </>
          ) : (
            <>
              <strong className="text-[#126d5f]">Step 2 (Displacement · 2025 Q43):</strong> NH₃ attacks C=O and kicks out resonance-stabilized Pi to form Glutamine! Remember: a <strong>kinase</strong> transfers a phosphoryl group from ATP, whereas a <strong>phosphatase</strong> removes a phosphate with water.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
