'use client';

import { useState } from 'react';

// ===== MODULE 8 VISUALS =====
// OUR LOVED DEMO #3 — Interactive Saturated vs Cis vs Trans Fatty Acid Packing Visual!
function M8LO1() {
  const [fat, setFat] = useState<'sat' | 'cis' | 'trans'>('cis');
  const meta = {
    sat: { lbl: 'Saturated (0 C=C)', tm: '+63°C (Solid)', why: 'Completely straight chain stacks tightly like Lego bricks → strong van der Waals!', ref: 'Palmitic 16:0 · Stearic 18:0 · Contains carboxyl (–COOH, 2025 Q38)', col: '#2d5986' },
    cis: { lbl: 'Cis-Unsaturated (Natural)', tm: '+13°C (Liquid Oil!)', why: 'H atoms on SAME side force a permanent 30° kink → breaks tight packing → LOWERS melting point!', ref: '2020 Q24: Mixing cis fats into saturated fats LOWERS melting point!', col: '#126d5f' },
    trans: { lbl: 'Trans Fat (2025 Q41!)', tm: '+45°C (Solid)', why: 'H atoms sit OPPOSITE → chain stays STRAIGHT like saturated fat → packs tightly!', ref: '2025 Q41: Raises LDL, lowers HDL → Cardiovascular disease!', col: '#9b3a24' },
  }[fat];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d] font-semibold">Switch fatty acid geometry to see packing &amp; melting point:</span>
        <div className="flex gap-1.5">
          {(['sat', 'cis', 'trans'] as const).map((k) => (
            <button key={k} type="button" onClick={() => setFat(k)} className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${fat === k ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
              {k === 'sat' ? 'Saturated' : k === 'cis' ? 'Cis (Kinked Oil)' : 'Trans (2025 Q41!)'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <svg viewBox="0 0 340 150" className="sm:col-span-7 w-full h-auto" role="img" aria-label="Fatty acid chain packing comparison">
          {fat === 'cis' ? (
            <>
              <text x="170" y="18" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">Cis C=C Kinks Push Chains Apart (Liquid!)</text>
              {[36, 84].map((y, idx) => (
                <g key={y} transform={`translate(${idx * 16},${y})`}>
                  <polyline points="20,16 55,4 90,16 125,4 160,16" fill="none" stroke="#16333a" strokeWidth="3.2" strokeLinejoin="round" />
                  <line x1="160" y1="16" x2="196" y2="16" stroke="#126d5f" strokeWidth="3.8" />
                  <line x1="162" y1="22" x2="194" y2="22" stroke="#126d5f" strokeWidth="2.4" />
                  <text x="178" y="8" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">H · H same side</text>
                  <polyline points="196,16 226,42 260,34 290,56" fill="none" stroke="#16333a" strokeWidth="3.2" strokeLinejoin="round" />
                </g>
              ))}
            </>
          ) : fat === 'trans' ? (
            <>
              <text x="170" y="18" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="700">Trans C=C Stays Straight → Packs Tight (CVD Risk!)</text>
              {[40, 76, 112].map((y) => (
                <g key={y} transform={`translate(0,${y})`}>
                  <polyline points="24,16 58,4 92,16 126,4 160,16" fill="none" stroke="#16333a" strokeWidth="3.2" />
                  <line x1="160" y1="16" x2="196" y2="4" stroke="#9b3a24" strokeWidth="3.8" />
                  <line x1="163" y1="22" x2="199" y2="10" stroke="#9b3a24" strokeWidth="2.4" />
                  <polyline points="196,4 230,16 264,4 298,16" fill="none" stroke="#16333a" strokeWidth="3.2" />
                </g>
              ))}
              <text x="178" y="34" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">H atoms opposite → NO kink!</text>
            </>
          ) : (
            <>
              <text x="170" y="18" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">Saturated Chains Stack Tightly (Solid Butter)</text>
              {[40, 74, 108].map((y) => (
                <polyline key={y} points={`24,${y + 16} 58,${y + 4} 92,${y + 16} 126,${y + 4} 160,${y + 16} 194,${y + 4} 228,${y + 16} 262,${y + 4} 296,${y + 16}`} fill="none" stroke="#16333a" strokeWidth="3.2" />
              ))}
            </>
          )}
        </svg>
        <div className="sm:col-span-5 space-y-1.5 text-xs bg-white rounded-lg border border-[#e5dfd0] p-3">
          <div className="font-code font-bold text-sm" style={{ color: meta.col }}>{meta.tm}</div>
          <div className="text-[#16333a] leading-relaxed">{meta.why}</div>
          <div className="text-[11px] font-semibold text-[#b85828]">{meta.ref}</div>
        </div>
      </div>
    </div>
  );
}

function M8LO2() {
  return (
    <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="Delta vs Omega fatty acid carbon numbering on EPA and essential fatty acids">
      <text x="12" y="18" fill="#b85828" fontSize="11.5" fontWeight="700">COUNTING RULE: Δ STARTS AT –COOH (C1) → | ← ω STARTS AT TAIL –CH₃ (ω1)</text>
      <rect x="14" y="28" width="512" height="44" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.6" />
      <text x="24" y="47" fill="#126d5f" fontSize="11" fontWeight="700">Δ1 (HOOC) ───▶  Δ5=  Δ8=  Δ11=  Δ14=  Δ17=  ───  C20 (CH₃)</text>
      <text x="24" y="64" fill="#b85828" fontSize="10.5" fontWeight="700">EPA (2024 Q18): 20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷)   ◀─── 20 − 17 = 3 (ω-3 family!)</text>
      <rect x="14" y="80" width="248" height="44" rx="8" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="138" y="98" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Essential FAs (Humans lack &gt;Δ9!)</text>
      <text x="138" y="114" textAnchor="middle" fill="#16333a" fontSize="10">Linoleic (ω-6, 18:2) · ALA (ω-3, 18:3)</text>
      <rect x="276" y="80" width="250" height="44" rx="8" fill="#fbe9e4" stroke="#e4b6a7" />
      <text x="401" y="98" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">2024 Q17 SPELLING TRAP!</text>
      <text x="401" y="114" textAnchor="middle" fill="#16333a" fontSize="10">Arachidonic (20:4 Essential ✓) ≠ Arachidic (20:0 ✗)</text>
    </svg>
  );
}

function M8LO3() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Four biological lipid roles including Vitamin D3 to Calcitriol activation">
      <rect x="6" y="10" width="166" height="100" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="89" y="28" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">1. Fuel Storage</text>
      <text x="89" y="50" textAnchor="middle" fill="#16333a" fontSize="10.5">TAGs in Lipid Droplets</text>
      <text x="89" y="68" textAnchor="middle" fill="#50686d" fontSize="10">Lipase hydrolyzes →</text>
      <text x="89" y="86" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Glycerol (to Glycolysis!)</text>
      <text x="89" y="100" textAnchor="middle" fill="#50686d" fontSize="9.5">+ 3 Fatty Acids (β-ox)</text>

      <rect x="182" y="10" width="166" height="100" rx="10" fill="#eaf0f7" stroke="#c4d5e8" />
      <text x="265" y="28" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2. Membranes &amp; Signals</text>
      <text x="265" y="50" textAnchor="middle" fill="#16333a" fontSize="10">Phospholipids + Cholesterol</text>
      <text x="265" y="68" textAnchor="middle" fill="#50686d" fontSize="9.5">Myelin: Galactocerebroside</text>
      <text x="265" y="90" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">PAF = Ether Phospholipid</text>
      <text x="265" y="103" textAnchor="middle" fill="#50686d" fontSize="9">(Pro-inflammatory · 2024 Q26)</text>

      <rect x="358" y="10" width="176" height="100" rx="10" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="446" y="28" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">3. Calcitriol (Vit D₃)</text>
      <text x="446" y="48" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">7-Dehydrocholesterol (Skin)</text>
      <text x="446" y="64" textAnchor="middle" fill="#b85828" fontSize="9.5">↓ UVB → Liver → Kidney</text>
      <text x="446" y="82" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Active Calcitriol!</text>
      <text x="446" y="98" textAnchor="middle" fill="#50686d" fontSize="9.5">↑ Gut Ca²⁺ uptake (2023 Q30)</text>
    </svg>
  );
}

// ===== MODULE 9 VISUALS =====
function M9LO1() {
  return (
    <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="Animated Catabolism and Anabolism rechargeable ATP cycle">
      <text x="12" y="18" fill="#b85828" fontSize="11.5" fontWeight="700">THE RECHARGEABLE BATTERY LOOP (2025 Q48: CATABOLISM = ADP→ATP; ANABOLISM = ATP→ADP)</text>
      <rect x="14" y="40" width="136" height="66" rx="12" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.2" />
      <text x="82" y="66" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">CATABOLISM</text>
      <text x="82" y="84" textAnchor="middle" fill="#16333a" fontSize="10">Break food (−ΔG)</text>
      <text x="82" y="98" textAnchor="middle" fill="#50686d" fontSize="9.5">Charges battery ↑</text>

      {/* Top arrow ATP */}
      <path d="M 156,52 Q 270,18 384,52" fill="none" stroke="#126d5f" strokeWidth="3.2" className="bioc-flow" />
      <polygon points="382,46 392,54 378,56" fill="#126d5f" />
      <rect x="226" y="24" width="88" height="24" rx="12" fill="#126d5f" />
      <text x="270" y="40" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">ATP (Label B)</text>

      {/* Bottom arrow ADP */}
      <path d="M 384,96 Q 270,130 156,96" fill="none" stroke="#b85828" strokeWidth="3.2" className="bioc-flow" />
      <polygon points="158,102 148,94 162,92" fill="#b85828" />
      <rect x="226" y="98" width="88" height="24" rx="12" fill="#b85828" />
      <text x="270" y="114" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">ADP (Label A)</text>

      <rect x="390" y="40" width="136" height="66" rx="12" fill="#fbf0e1" stroke="#b85828" strokeWidth="2.2" />
      <text x="458" y="66" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">ANABOLISM</text>
      <text x="458" y="84" textAnchor="middle" fill="#16333a" fontSize="10">Build cell (+ΔG)</text>
      <text x="458" y="98" textAnchor="middle" fill="#50686d" fontSize="9.5">Spends battery ↓</text>
    </svg>
  );
}

// OUR LOVED DEMO #1 — Animated Mitochondrial Chemiosmosis & Hypoxia Switch!
function M9LO2() {
  const [o2, setO2] = useState(true);
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d] font-semibold">Toggle O₂ to watch H⁺ Chemiosmosis (2025 Q50) vs. Hypoxic Stall (2025 Q49):</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setO2(true)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${o2 ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>O₂ Present (Aerobic)</button>
          <button type="button" onClick={() => setO2(false)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${!o2 ? 'bg-[#9b3a24] text-white border-[#9b3a24]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>Cut O₂ (Hypoxia!)</button>
        </div>
      </div>

      <div className={o2 ? '' : 'bioc-paused'}>
        <svg viewBox="0 0 540 206" className="w-full h-auto" role="img" aria-label="Animated mitochondrial ETC and H+ chemiosmosis">
          <rect x="6" y="6" width="528" height="62" rx="8" fill="#eaf0f7" />
          <text x="16" y="24" fill="#2d5986" fontSize="11" fontWeight="700">Intermembrane Space (HIGH [H⁺])</text>
          <rect x="6" y="74" width="528" height="44" rx="6" fill="#fbf0e1" stroke="#e6c7a1" />
          <text x="460" y="93" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Inner Membrane</text>
          <text x="460" y="106" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="600">(Impermeable to H⁺)</text>
          <rect x="6" y="124" width="528" height="76" rx="8" fill="#ecf4f0" />
          <text x="16" y="191" fill="#50686d" fontSize="10.5" fontWeight="600">Mitochondrial Matrix (LOW [H⁺]) · Glycolysis happens outside in Cytoplasm!</text>

          {/* Electron wire drawn BEHIND the complex boxes so I / III / IV stay crystal clear! */}
          <path d="M 69,148 L 69,96 L 163,96 L 257,96 L 257,148" fill="none" stroke="#b85828" strokeWidth="3.2" className="bioc-flow" />

          {/* Complexes I, III, IV */}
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

          {/* Pumped H+ */}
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

          {/* ATP Synthase */}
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
  );
}

function M9LO3() {
  return (
    <svg viewBox="0 0 540 130" className="w-full h-auto" role="img" aria-label="Hypoxic lactate fermentation NAD+ loop and Gluconeogenesis 4 bypasses">
      <rect x="8" y="8" width="246" height="114" rx="10" fill="#fbe9e4" stroke="#e4b6a7" />
      <text x="131" y="28" textAnchor="middle" fill="#9b3a24" fontSize="11" fontWeight="700">1. LACTATE FERMENTATION (2025 Q49)</text>
      <text x="131" y="52" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">Pyruvate + NADH ──▶ Lactate + NAD⁺</text>
      <text x="131" y="76" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">TRUE JOB: Recycle cytosolic NAD⁺!</text>
      <text x="131" y="98" textAnchor="middle" fill="#50686d" fontSize="9.5">Keeps Step 6 (GAPDH) alive in hypoxic muscle &amp; RBCs</text>

      <rect x="266" y="8" width="266" height="114" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
      <text x="399" y="28" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2. GLUCONEOGENESIS 4 BYPASSES (2024 Q31)</text>
      <text x="278" y="50" fill="#16333a" fontSize="10"><tspan fontWeight="700" fill="#b85828">Step 1 (HK)</tspan> ← Glucose 6-phosphatase</text>
      <text x="278" y="70" fill="#16333a" fontSize="10"><tspan fontWeight="700" fill="#b85828">Step 3 (PFK-1)</tspan> ← Fructose 1,6-bisphosphatase</text>
      <text x="278" y="90" fill="#16333a" fontSize="10"><tspan fontWeight="700" fill="#b85828">Step 10 (PK)</tspan> ← Pyruvate carboxylase + PEPCK</text>
      <text x="278" y="110" fill="#2d5986" fontSize="9.5" fontWeight="700">Fasting liver feeds brain &amp; RBCs (cannot use FAs!)</text>
    </svg>
  );
}

function M9LO4() {
  return (
    <svg viewBox="0 0 540 122" className="w-full h-auto" role="img" aria-label="Fat-soluble ADEK lymph transport vs Water-soluble B and C portal vein absorption">
      <rect x="8" y="8" width="256" height="106" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
      <text x="136" y="28" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">FAT-SOLUBLE: A · D · E · K</text>
      <text x="136" y="50" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Bile Salts → Chylomicrons → Lymph</text>
      <text x="136" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Stored in Liver &amp; Fat (slow deficiency)</text>
      <text x="136" y="96" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">HIGH Hypervitaminosis Risk (Vit A · 2024 Q19!)</text>

      <rect x="276" y="8" width="256" height="106" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
      <text x="404" y="28" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">WATER-SOLUBLE: B-Complex · C</text>
      <text x="404" y="50" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Direct → Portal Vein Blood (2023 Q32)</text>
      <text x="404" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Surplus flushed in Urine (except B12)</text>
      <text x="404" y="96" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Folate (B9) Deficiency → NTDs (2025 Q42!)</text>
    </svg>
  );
}

// ===== MODULE 10 VISUALS =====
function M10LO1() {
  return (
    <svg viewBox="0 0 540 106" className="w-full h-auto" role="img" aria-label="Three-step genomic DNA extraction: SDS lysis, Na+ shield, cold Ethanol precipitation">
      {[
        { s: '1. 1% SDS Detergent', d: 'Dissolves lipid cell &', d2: 'nuclear membranes (2025 Q11)', x: 6, col: '#b85828' },
        { s: '2. Na⁺ Salt Ions', d: 'Shields negative PO₄⁻', d2: 'DNA backbone (2022 Q44)', x: 184, col: '#2d5986' },
        { s: '3. Cold Ethanol', d: 'Reduces DNA solubility', d2: '→ Precipitates! (2025 Q12)', x: 362, col: '#4a6b39' },
      ].map((st, i) => (
        <g key={st.s}>
          <rect x={st.x} y="14" width="168" height="76" rx="10" fill={st.col} />
          <text x={st.x + 84} y="38" textAnchor="middle" fill="white" fontSize="11.5" fontWeight="700">{st.s}</text>
          <text x={st.x + 84} y="58" textAnchor="middle" fill="#ecf4f0" fontSize="10">{st.d}</text>
          <text x={st.x + 84} y="74" textAnchor="middle" fill="#ffd4a8" fontSize="9.5" fontWeight="700">{st.d2}</text>
          {i < 2 ? <text x={st.x + 176} y="56" textAnchor="middle" fill="#50686d" fontSize="15" fontWeight="700">→</text> : null}
        </g>
      ))}
    </svg>
  );
}

function M10LO2() {
  return (
    <svg viewBox="0 0 540 118" className="w-full h-auto" role="img" aria-label="PCR 3 temperature steps: 95C Denaturation, 55C Annealing, 72C Extension">
      <polyline points="24,26 154,26 196,88 326,88 364,56 516,56" fill="none" stroke="#16333a" strokeWidth="3.5" />
      <rect x="28" y="16" width="122" height="22" rx="6" fill="#b85828" />
      <text x="89" y="31" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">1. Denature 95°C</text>
      <text x="89" y="54" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Breaks H-bonds (2024 Q39)</text>

      <rect x="200" y="76" width="124" height="22" rx="6" fill="#2d5986" />
      <text x="262" y="91" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">2. Anneal 50–65°C</text>
      <text x="262" y="112" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">ssDNA primers bind (2024 Q15)</text>

      <rect x="372" y="44" width="138" height="22" rx="6" fill="#126d5f" />
      <text x="441" y="59" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">3. Extend 72°C (Taq!)</text>
      <text x="441" y="82" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">Taq copies 5′→3′ (2025 Q13)</text>
    </svg>
  );
}

function M10LO3() {
  return (
    <svg viewBox="0 0 540 116" className="w-full h-auto" role="img" aria-label="Agarose gel electrophoresis negative to positive anode migration">
      <rect x="18" y="14" width="290" height="88" rx="8" fill="#1c2a30" />
      <text x="34" y="36" fill="#e4b6a7" fontSize="12" fontWeight="700">− Cathode (Wells)</text>
      <text x="294" y="94" textAnchor="end" fill="#7be3cf" fontSize="12" fontWeight="700">+ Anode (Run to Red!)</text>
      <line x1="162" y1="32" x2="162" y2="86" stroke="#7be3cf" strokeWidth="2.8" className="bioc-flow" />
      <polygon points="156,84 162,94 168,84" fill="#7be3cf" />
      <rect x="74" y="44" width="40" height="6" rx="2" fill="#d2e2e8" />
      <text x="94" y="64" textAnchor="middle" fill="#d2e2e8" fontSize="9">Long (slow)</text>
      <rect x="210" y="72" width="40" height="6" rx="2" fill="#f5b878" />
      <text x="230" y="66" textAnchor="middle" fill="#f5b878" fontSize="9">Short (fast!)</text>

      <g transform="translate(324,16)" fontSize="10.5">
        <text y="14" fill="#126d5f" fontWeight="700">3 Gel Electrophoresis Laws:</text>
        <text y="36" fill="#16333a">1. Phosphate (−) pulls DNA to <tspan fontWeight="700" fill="#126d5f">+ Anode</tspan></text>
        <text y="58" fill="#16333a">2. Shorter STR fragments migrate farther</text>
        <text y="80" fill="#b85828" fontWeight="700">3. Heterozygote = 2 bands (Mom + Dad!)</text>
      </g>
    </svg>
  );
}

function M10LO4() {
  const [blocked, setBlocked] = useState(true);
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d] font-semibold">Indirect ELISA Stack (2025 Q15 &amp; Q16):</span>
        <button type="button" onClick={() => setBlocked((v) => !v)} className={`px-2.5 py-1 rounded font-bold cursor-pointer ${blocked ? 'bg-[#4a6b39] text-white' : 'bg-[#9b3a24] text-white'}`}>
          {blocked ? 'Blocking ON ✓ (Clean Well)' : 'Skip Blocking ✗ (False Positive!)'}
        </button>
      </div>
      <svg viewBox="0 0 540 118" className="w-full h-auto" role="img" aria-label="Indirect ELISA antibody stack with blocking toggle">
        <path d="M 28,22 L 28,100 L 258,100 L 258,22" fill={blocked ? '#fffefa' : '#fbe9e4'} stroke="#16333a" strokeWidth="3" />
        {/* Antigen + 1 Ab + 2 Ab-HRP */}
        <circle cx="143" cy="88" r="9" fill="#2d5986" />
        <text x="143" y="91" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">Ag</text>
        <line x1="143" y1="78" x2="143" y2="56" stroke="#16333a" strokeWidth="3" />
        <line x1="143" y1="54" x2="143" y2="32" stroke="#126d5f" strokeWidth="3" />
        <circle cx="143" cy="24" r="9" fill="#b85828" />
        <text x="143" y="27" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">E</text>
        {blocked ? (
          <>
            <circle cx="72" cy="91" r="7" fill="#d9e5d1" stroke="#4a6b39" />
            <circle cx="214" cy="91" r="7" fill="#d9e5d1" stroke="#4a6b39" />
            <text x="143" y="114" textAnchor="middle" fill="#4a6b39" fontSize="10" fontWeight="700">BSA blocks bare plastic → Zero false signal!</text>
          </>
        ) : (
          <>
            <circle cx="72" cy="84" r="8" fill="#9b3a24" />
            <circle cx="214" cy="84" r="8" fill="#9b3a24" />
            <text x="143" y="114" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">2° Ab sticks directly to empty plastic → FALSE +!</text>
          </>
        )}
        <g transform="translate(278,18)" fontSize="10.5">
          <text y="12" fill="#126d5f" fontWeight="700">• Indirect ELISA (2025 Q16):</text>
          <text y="30" fill="#16333a">Enzyme linked to <tspan fontWeight="700" fill="#b85828">SECONDARY Ab</tspan> (amplifies signal!)</text>
          <text y="52" fill="#2d5986" fontWeight="700">• Sandwich ELISA (2022 Q47):</text>
          <text y="70" fill="#16333a">Coats <tspan fontWeight="700" fill="#2d5986">unconjugated capture Ab</tspan> on plate</text>
          <text y="92" fill="#4a6b39" fontWeight="700">• Color comes from: Chromogen (TMB · 2022 Q49)</text>
        </g>
      </svg>
    </div>
  );
}

export function renderM8M9M10Visual(loId: string) {
  switch (loId) {
    case 'm8-lo1': return <M8LO1 />;
    case 'm8-lo2': return <M8LO2 />;
    case 'm8-lo3': return <M8LO3 />;
    case 'm9-lo1': return <M9LO1 />;
    case 'm9-lo2': return <M9LO2 />;
    case 'm9-lo3': return <M9LO3 />;
    case 'm9-lo4': return <M9LO4 />;
    case 'm10-lo1': return <M10LO1 />;
    case 'm10-lo2': return <M10LO2 />;
    case 'm10-lo3': return <M10LO3 />;
    case 'm10-lo4': return <M10LO4 />;
    default: return null;
  }
}
