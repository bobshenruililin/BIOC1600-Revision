'use client';

import { useState } from 'react';

// ============================================================================
// LO 7.1: 3-Mode Sugar Stereochemistry Studio (Ring Closure +1, Fischer Mirror, Epimers)
// ============================================================================
function M7LO1() {
  const [tab, setTab] = useState<'ring' | 'mirror' | 'epimer'>('ring');
  const [sugar, setSugar] = useState<'glc' | 'fru'>('glc');
  const [anomer, setAnomer] = useState<'alpha' | 'beta'>('alpha');
  const [fischerL, setFischerL] = useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['ring', '1. Ring +1 Chiral & α/β (2025 Q33, Q37)'],
            ['mirror', '2. D↔L Mirror Flip (2025 Q34, 2024 Q22)'],
            ['epimer', '3. Epimer vs Diastereomer (2020 Q16)'],
          ].map(([id, lbl]) => (
            <button key={id} type="button" onClick={() => setTab(id as typeof tab)} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${tab === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {tab === 'ring' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setSugar('glc')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'glc' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                Aldohexose Pyranose (Glc/Man: 4 → 5 Chiral!)
              </button>
              <button type="button" onClick={() => setSugar('fru')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'fru' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                Ketohexose Furanose (Fru: 3 → 4 Chiral!)
              </button>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => setAnomer('alpha')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${anomer === 'alpha' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                α (OH DOWN)
              </button>
              <button type="button" onClick={() => setAnomer('beta')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${anomer === 'beta' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                β (OH UP)
              </button>
            </div>
          </div>

          <svg viewBox="0 0 600 144" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive pyranose and furanose anomer and chiral center visualizer">
            {sugar === 'glc' ? (
              <g>
                {/* 6-membered pyranose hexagon */}
                <polygon points="104,44 204,44 246,76 204,108 104,108 62,76" fill="#edf5ef" stroke="#126d5f" strokeWidth="2.6" />
                <circle cx="204" cy="44" r="13" fill="#fffefa" stroke="#126d5f" strokeWidth="2" />
                <text x="204" y="49" textAnchor="middle" fill="#126d5f" fontSize="13" fontWeight="800">O</text>
                {/* C6 CH2OH UP */}
                <line x1="104" y1="44" x2="104" y2="20" stroke="#16333a" strokeWidth="2.2" />
                <text x="104" y="15" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">C6 CH₂OH (Achiral!)</text>
                {/* Anomeric OH bond drawn BEFORE chiral carbon circles so C1* stays crisp */}
                <line x1="246" y1="76" x2="294" y2={anomer === 'alpha' ? 112 : 40} stroke={anomer === 'alpha' ? '#b85828' : '#2d5986'} strokeWidth="3.2" />
                <text x="302" y={anomer === 'alpha' ? 118 : 44} fill={anomer === 'alpha' ? '#b85828' : '#2d5986'} fontSize="12.5" fontWeight="800">
                  OH ({anomer === 'alpha' ? 'α = DOWN!' : 'β = UP!'})
                </text>
                {/* 5 Chiral stars: C1, C2, C3, C4, C5 */}
                {[
                  { x: 104, y: 44, l: 'C5*' },
                  { x: 62, y: 76, l: 'C4*' },
                  { x: 104, y: 108, l: 'C3*' },
                  { x: 204, y: 108, l: 'C2*' },
                  { x: 246, y: 76, l: 'C1*' },
                ].map((c) => (
                  <g key={c.l}>
                    <circle cx={c.x} cy={c.y} r="13" fill={c.l === 'C1*' ? (anomer === 'alpha' ? '#b85828' : '#2d5986') : '#126d5f'} />
                    <text x={c.x} y={c.y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="800">{c.l}</text>
                  </g>
                ))}
              </g>
            ) : (
              <g>
                {/* 5-membered furanose pentagon */}
                <polygon points="154,36 232,72 204,114 104,114 76,72" fill="#fbf0e1" stroke="#b85828" strokeWidth="2.6" />
                <circle cx="154" cy="36" r="13" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
                <text x="154" y="41" textAnchor="middle" fill="#b85828" fontSize="13" fontWeight="800">O</text>
                {/* C6 CH2OH on left + C1 CH2OH opposite the anomeric OH on C2 (chemically exact & zero overlap!) */}
                <line x1="76" y1="72" x2="76" y2="38" stroke="#16333a" strokeWidth="2.2" />
                <text x="68" y="28" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">C6 CH₂OH (Achiral)</text>
                <line x1="232" y1="72" x2="278" y2={anomer === 'alpha' ? 40 : 108} stroke="#50686d" strokeWidth="2.4" />
                <text x="284" y={anomer === 'alpha' ? 44 : 114} fill="#50686d" fontSize="10.5" fontWeight="700">C1 CH₂OH (Achiral)</text>
                {/* Anomeric OH bond drawn BEFORE chiral carbon circles so C2* stays crisp */}
                <line x1="232" y1="72" x2="278" y2={anomer === 'alpha' ? 108 : 40} stroke={anomer === 'alpha' ? '#b85828' : '#2d5986'} strokeWidth="3.2" />
                <text x="284" y={anomer === 'alpha' ? 114 : 44} fill={anomer === 'alpha' ? '#b85828' : '#2d5986'} fontSize="12" fontWeight="800">
                  OH ({anomer === 'alpha' ? 'α DOWN' : 'β UP'})
                </text>
                {/* 4 Chiral centers: C2*, C3*, C4*, C5* */}
                {[
                  { x: 76, y: 72, l: 'C5*' },
                  { x: 104, y: 114, l: 'C4*' },
                  { x: 204, y: 114, l: 'C3*' },
                  { x: 232, y: 72, l: 'C2*' },
                ].map((c) => (
                  <g key={c.l}>
                    <circle cx={c.x} cy={c.y} r="13" fill={c.l === 'C2*' ? (anomer === 'alpha' ? '#b85828' : '#2d5986') : '#126d5f'} />
                    <text x={c.x} y={c.y + 4} textAnchor="middle" fill="white" fontSize="10" fontWeight="800">{c.l}</text>
                  </g>
                ))}
              </g>
            )}

            <rect x="394" y="16" width="196" height="112" rx="10" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.6" />
            <text x="492" y="38" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">
              {sugar === 'glc' ? '5 Chiral Centers (2025 Q33)' : '4 Chiral Centers (2024 Q21)'}
            </text>
            <text x="492" y="60" textAnchor="middle" fill="#16333a" fontSize="11">
              {sugar === 'glc' ? '6-ring = Pyranose (5C + 1O)' : '5-ring = Furanose (4C + 1O)'}
            </text>
            <text x="492" y="80" textAnchor="middle" fill="#50686d" fontSize="11">
              {sugar === 'glc' ? 'Only C6 is CH₂OH → 6−1 = 5!' : 'BOTH C1 & C6 are CH₂OH → 6−2 = 4!'}
            </text>
            <text x="492" y="106" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">
              2025 Q37: α-Pyranose = 6-ring + DOWN!
            </text>
          </svg>
        </div>
      ) : tab === 'mirror' ? (
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#50686d]">2025 Q34 &amp; 2024 Q22: Enantiomer flips EVERY chiral carbon (never just C5!):</span>
            <button type="button" onClick={() => setFischerL((v) => !v)} className="px-3 py-1 rounded-md font-bold bg-[#126d5f] text-white cursor-pointer">
              {fischerL ? 'Showing L-Fructose [R, L, L] ✓' : 'Flip Mirror → L-Fructose'}
            </button>
          </div>
          <svg viewBox="0 0 560 128" className="w-full min-w-[440px] h-auto" role="img" aria-label="Fischer projection mirror flip of D-Fructose to L-Fructose">
            {/* D-Fructose */}
            <g transform="translate(135,10)">
              <text x="0" y="12" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">D-Fructose (Ketose: C2=O)</text>
              <line x1="0" y1="24" x2="0" y2="104" stroke="#16333a" strokeWidth="2.4" />
              {[
                { y: 46, ohLeft: true, c: 'C3' },
                { y: 68, ohLeft: false, c: 'C4' },
                { y: 90, ohLeft: false, c: 'C5 (D!)' },
              ].map((r) => (
                <g key={r.c}>
                  <line x1="-26" y1={r.y} x2="26" y2={r.y} stroke="#16333a" strokeWidth="2" />
                  <text x={r.ohLeft ? -44 : 44} y={r.y + 4} textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">OH</text>
                  <text x={r.ohLeft ? 40 : -40} y={r.y + 4} textAnchor="middle" fill="#50686d" fontSize="10.5">H</text>
                </g>
              ))}
              <text x="0" y="114" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">[Left, Right, Right]</text>
            </g>

            <line x1="280" y1="12" x2="280" y2="120" stroke="#b85828" strokeWidth="2" strokeDasharray="5 4" />
            <text x="280" y="68" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="800">MIRROR</text>

            {/* L-Fructose */}
            <g transform="translate(425,10)" opacity={fischerL ? 1 : 0.35}>
              <text x="0" y="12" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">L-Fructose (Exact Mirror!)</text>
              <line x1="0" y1="24" x2="0" y2="104" stroke="#16333a" strokeWidth="2.4" />
              {[
                { y: 46, ohLeft: false, c: 'C3' },
                { y: 68, ohLeft: true, c: 'C4' },
                { y: 90, ohLeft: true, c: 'C5 (L!)' },
              ].map((r) => (
                <g key={r.c}>
                  <line x1="-26" y1={r.y} x2="26" y2={r.y} stroke="#16333a" strokeWidth="2" />
                  <text x={r.ohLeft ? -44 : 44} y={r.y + 4} textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">OH</text>
                  <text x={r.ohLeft ? 40 : -40} y={r.y + 4} textAnchor="middle" fill="#50686d" fontSize="10.5">H</text>
                </g>
              ))}
              <text x="0" y="114" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">[Right, Left, Left] ✓</text>
            </g>
          </svg>
        </div>
      ) : (
        <svg viewBox="0 0 560 116" className="w-full min-w-[440px] h-auto" role="img" aria-label="Epimer vs diastereomer triangle for glucose, mannose, and galactose">
          <rect x="206" y="8" width="148" height="34" rx="8" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="280" y="30" textAnchor="middle" fill="#126d5f" fontSize="12.5" fontWeight="800">D-Glucose</text>
          <rect x="24" y="72" width="148" height="34" rx="8" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
          <text x="98" y="94" textAnchor="middle" fill="#2d5986" fontSize="12.5" fontWeight="800">D-Mannose</text>
          <rect x="388" y="72" width="148" height="34" rx="8" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
          <text x="462" y="94" textAnchor="middle" fill="#b85828" fontSize="12.5" fontWeight="800">D-Galactose</text>
          <line x1="206" y1="30" x2="132" y2="72" stroke="#2d5986" strokeWidth="2.2" />
          <text x="130" y="48" fill="#2d5986" fontSize="11" fontWeight="700">C2 Epimer (1 flip)</text>
          <line x1="354" y1="30" x2="428" y2="72" stroke="#b85828" strokeWidth="2.2" />
          <text x="424" y="48" fill="#b85828" fontSize="11" fontWeight="700">C4 Epimer (1 flip)</text>
          <line x1="176" y1="90" x2="384" y2="90" stroke="#9b3a24" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="280" y="84" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="800">DIASTEREOMERS (2 flips · NOT Epimers! 2020 Q16)</text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 7.2: Interactive Disaccharide Reducing Lock + α vs β Polysaccharide Viewer
// ============================================================================
function M7LO2() {
  const [sugar, setSugar] = useState<'maltose' | 'lactose' | 'sucrose' | 'trehalose' | 'poly'>('trehalose');

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {[
          ['maltose', 'Maltose α(1→4)'],
          ['lactose', 'Lactose β(1→4)'],
          ['sucrose', 'Sucrose α1↔2β'],
          ['trehalose', 'Trehalose α1↔1α ★'],
          ['poly', 'Starch vs Cellulose'],
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSugar(id as typeof sugar)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              sugar === id
                ? id === 'sucrose' || id === 'trehalose'
                  ? 'bg-[#9b3a24] text-white border-[#9b3a24]'
                  : 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {sugar === 'poly' ? (
        <svg viewBox="0 0 600 122" className="w-full min-w-[460px] h-auto" role="img" aria-label="Starch and glycogen alpha linkages vs cellulose beta linkages">
          <rect x="8" y="10" width="284" height="102" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.6" />
          <text x="150" y="29" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">STORAGE: Starch &amp; Glycogen (α)</text>
          <path d="M 38,66 Q 74,40 110,66 Q 146,92 182,66 Q 218,40 254,66" fill="none" stroke="#b85828" strokeWidth="3.2" />
          <line x1="146" y1="78" x2="174" y2="52" stroke="#126d5f" strokeWidth="3" />
          <text x="150" y="100" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">α(1→4) chains + α(1→6) branches (2024 Q23)</text>

          <rect x="308" y="10" width="284" height="102" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
          <text x="450" y="29" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">STRUCTURAL: Cellulose &amp; Chitin (β)</text>
          <line x1="338" y1="54" x2="562" y2="54" stroke="#126d5f" strokeWidth="4" />
          <line x1="338" y1="76" x2="562" y2="76" stroke="#126d5f" strokeWidth="4" />
          {[374, 424, 474, 524].map((x) => (
            <line key={x} x1={x} y1="56" x2={x} y2="74" stroke="#b85828" strokeWidth="2.2" strokeDasharray="3 2" />
          ))}
          <text x="450" y="100" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">β(1→4) straight rods + inter-chain H-bonds!</text>
        </svg>
      ) : (
        <svg viewBox="0 0 600 116" className="w-full min-w-[460px] h-auto" role="img" aria-label={`Reducing vs non-reducing lock check for ${sugar}`}>
          <polygon points="62,28 124,28 148,58 124,88 62,88 38,58" fill="#edf5ef" stroke="#126d5f" strokeWidth="2.2" />
          <text x="93" y="62" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">{sugar === 'lactose' ? 'Gal' : 'Glc'}</text>
          <circle cx="148" cy="58" r="13" fill="#9b3a24" />
          <text x="148" y="62" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">C1</text>

          <line x1="162" y1="58" x2="254" y2="58" stroke="#16333a" strokeWidth="2.8" />
          <rect x="180" y="43" width="56" height="30" rx="15" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
          <text x="208" y="62" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="800">–O–</text>

          <polygon points="284,28 346,28 370,58 346,88 284,88 260,58" fill="#edf5ef" stroke="#126d5f" strokeWidth="2.2" />
          <text x="315" y="62" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">{sugar === 'sucrose' ? 'Fru' : 'Glc'}</text>

          {sugar === 'maltose' || sugar === 'lactose' ? (
            <>
              <circle cx="260" cy="58" r="12" fill="#50686d" />
              <text x="260" y="62" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">C4</text>
              <circle cx="370" cy="58" r="14" fill="#126d5f" className="bioc-pulse" />
              <text x="370" y="62" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">C1</text>
              <rect x="404" y="32" width="186" height="52" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
              <text x="497" y="54" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">REDUCING SUGAR ✓</text>
              <text x="497" y="72" textAnchor="middle" fill="#16333a" fontSize="10.5">Free anomeric C1 opens → –CHO</text>
            </>
          ) : (
            <>
              <circle cx="260" cy="58" r="13" fill="#9b3a24" />
              <text x="260" y="62" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">{sugar === 'sucrose' ? 'C2' : 'C1'}</text>
              <rect x="394" y="32" width="196" height="52" rx="10" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="2" />
              <text x="492" y="54" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="800">NON-REDUCING ✗ (LOCKED!)</text>
              <text x="492" y="72" textAnchor="middle" fill="#16333a" fontSize="10.5">
                {sugar === 'trehalose' ? '2025 Q36: BOTH C1s locked (1↔1)!' : 'BOTH C1 & C2 locked (1↔2)!'}
              </text>
            </>
          )}
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// LO 7.3: Interactive Glycoproteins (N-Asn vs O-Ser/Thr), GAGs & P-Selectin Rolling
// ============================================================================
function M7LO3() {
  const [tab, setTab] = useState<'glyco' | 'selectin'>('glyco');

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => setTab('glyco')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${tab === 'glyco' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          1. N-Linked (Asn) vs O-Linked (Ser/Thr) · 2025 Q46
        </button>
        <button type="button" onClick={() => setTab('selectin')} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${tab === 'selectin' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          2. P-Selectin Leukocyte Rolling &amp; ECM GAGs · 2024 Q25 &amp; Q27
        </button>
      </div>

      {tab === 'glyco' ? (
        <svg viewBox="0 0 600 112" className="w-full min-w-[460px] h-auto" role="img" aria-label="N-linked Asn vs O-linked Ser or Thr glycoproteins">
          <rect x="8" y="10" width="282" height="92" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
          <text x="149" y="30" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">O-LINKED GLYCOPROTEIN</text>
          <text x="149" y="56" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="800">Sugar — O — Ser / Thr</text>
          <text x="149" y="78" textAnchor="middle" fill="#50686d" fontSize="11">Attaches to hydroxyl –OH oxygen of Serine or Threonine!</text>

          <rect x="310" y="10" width="282" height="92" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
          <text x="451" y="30" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="800">N-LINKED GLYCOPROTEIN</text>
          <text x="451" y="56" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="800">Sugar — NH — Asparagine (Asn)</text>
          <text x="451" y="78" textAnchor="middle" fill="#50686d" fontSize="11">Trick: “N” is literally in AsN! (2025 Q46)</text>
        </svg>
      ) : (
        <svg viewBox="0 0 600 132" className="w-full min-w-[460px] h-auto" role="img" aria-label="P-selectin slowing rolling leukocytes and GAGs in ECM">
          {/* Capillary blood vessel */}
          <rect x="8" y="8" width="380" height="116" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
          <text x="20" y="25" fill="#2d5986" fontSize="11" fontWeight="800">Capillary Wall · Inflammation Site (2024 Q27)</text>
          {/* Rolling Leukocyte */}
          <circle cx="146" cy="52" r="21" fill="#fffefa" stroke="#b85828" strokeWidth="2.4" />
          <text x="146" y="56" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="800">WBC</text>
          <line x1="172" y1="52" x2="236" y2="52" stroke="#b85828" strokeWidth="2.4" className="bioc-flow" />
          <text x="246" y="56" fill="#b85828" fontSize="11" fontWeight="700">Rolls &amp; Slows!</text>
          {/* Endothelial wall floor + P-selectin hooks cleanly ABOVE caption */}
          <line x1="20" y1="96" x2="376" y2="96" stroke="#126d5f" strokeWidth="1.8" strokeDasharray="4 3" />
          {[118, 146, 174].map((x) => (
            <line key={x} x1={x} y1="96" x2={x} y2="74" stroke="#126d5f" strokeWidth="3.2" />
          ))}
          <text x="198" y="114" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="800">P-Selectin grabs WBC glycan!</text>

          {/* Right: ECM GAGs vs Bacterial Peptidoglycan */}
          <rect x="402" y="8" width="190" height="116" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.6" />
          <text x="497" y="34" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="800">GAGs = Animal ECM!</text>
          <text x="497" y="58" textAnchor="middle" fill="#16333a" fontSize="10.5">Negatively charged cushion</text>
          <text x="497" y="75" textAnchor="middle" fill="#16333a" fontSize="10.5">in joints &amp; ECM (2024 Q25)</text>
          <text x="497" y="104" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">(Bacteria = Peptidoglycan!)</text>
        </svg>
      )}
    </div>
  );
}

export function renderM7Visual(loId: string) {
  switch (loId) {
    case 'm7-lo1': return <M7LO1 />;
    case 'm7-lo2': return <M7LO2 />;
    case 'm7-lo3': return <M7LO3 />;
    default: return null;
  }
}
