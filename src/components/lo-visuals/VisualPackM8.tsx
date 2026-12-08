'use client';

import { useState } from 'react';

// ============================================================================
// LO 8.1: Interactive Fatty Acid Packing (Sat / Cis / Trans) + 4 Lipid Backbones
// ============================================================================
function M8LO1() {
  const [tab, setTab] = useState<'packing' | 'backbones'>('packing');
  const [fat, setFat] = useState<'sat' | 'cis' | 'trans'>('cis');
  const [lipid, setLipid] = useState<'tag' | 'gpl' | 'sph' | 'chol'>('gpl');

  const fatMeta = {
    sat: {
      lbl: 'Saturated (0 C=C)',
      tm: '+63°C (Solid Butter)',
      why: 'Completely straight hydrocarbon chains stack like Lego bricks → maximum van der Waals attraction → HIGH melting point.',
      ref: 'Palmitic 16:0 · Stearic 18:0 · Carboxyl group (–COOH · 2025 Q38)',
      col: '#2d5986',
    },
    cis: {
      lbl: 'Cis-Unsaturated (Natural Oil)',
      tm: '+13°C (Liquid Oil!)',
      why: 'Hydrogens on the SAME side force a rigid ~30° kink → pushes neighboring chains apart → breaks tight packing → LOWERS melting point!',
      ref: '2020 Q24: Adding cis-unsaturated fats into saturated fats LOWERS melting point!',
      col: '#126d5f',
    },
    trans: {
      lbl: 'Trans Fat (2025 Q41!)',
      tm: '+45°C (Solid Margarine)',
      why: 'Hydrogens sit on OPPOSITE sides → chain stays STRAIGHT like saturated fat → packs tightly despite having a C=C double bond!',
      ref: '2025 Q41: Raises LDL (“bad”), lowers HDL (“good”) → Cardiovascular disease!',
      col: '#9b3a24',
    },
  }[fat];

  const backbones = {
    tag: {
      title: 'Triacylglycerol (TAG · Energy Storage)',
      backbone: 'Glycerol + 3 Fatty Acids (3 Ester bonds)',
      polarity: 'Completely NONPOLAR (neutral) — packs anhydrously in adipocyte droplets!',
      exam: '2024 Q20: Lipase splits TAG → Glycerol (enters Glycolysis!) + 3 Fatty Acids (β-oxidation).',
      col: '#b85828',
    },
    gpl: {
      title: 'Glycerophospholipid (Main Bilayer Lipid)',
      backbone: 'Glycerol + 2 Fatty Acids + Phosphate + Polar Head (e.g., Choline)',
      polarity: 'AMPHIPATHIC: hydrophilic charged head + 2 hydrophobic tails → spontaneous bilayer!',
      exam: '2024 Q26: PAF is a special ETHER-linked phospholipid (not ester) at C1!',
      col: '#126d5f',
    },
    sph: {
      title: 'Sphingolipid (NO Glycerol! · Myelin)',
      backbone: 'Sphingosine (18-C amino alcohol) + 1 Fatty Acid + PO₄-Choline or Sugar',
      polarity: 'AMPHIPATHIC: Sphingomyelin & Galactocerebroside insulate nerve myelin sheaths!',
      exam: 'Exam favorite trap: Sphingolipids contain NO glycerol backbone!',
      col: '#6b3fa0',
    },
    chol: {
      title: 'Cholesterol (Steroid · 4 Fused Rings)',
      backbone: '3 six-membered rings + 1 five-membered ring + 1 tiny polar –OH head',
      polarity: 'Mostly rigid hydrophobic rings; inserts between phospholipids to buffer membrane fluidity.',
      exam: '2023 Q30: Precursor for Bile Salts, Steroid Hormones & Vitamin D₃ (7-dehydrocholesterol)!',
      col: '#2d5986',
    },
  }[lipid];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        <button
          type="button"
          onClick={() => setTab('packing')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'packing' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Sat vs. Cis vs. Trans Packing (2025 Q41, 2020 Q24)
        </button>
        <button
          type="button"
          onClick={() => setTab('backbones')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'backbones' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. The 4 Lipid Backbones (TAG · GPL · Sphingolipid · Steroid)
        </button>
      </div>

      {tab === 'packing' ? (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#50686d] font-semibold">Switch fatty acid geometry to watch packing &amp; melting point:</span>
            <div className="flex flex-wrap gap-1.5">
              {(['sat', 'cis', 'trans'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFat(k)}
                  className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${
                    fat === k
                      ? k === 'trans'
                        ? 'bg-[#9b3a24] text-white border-[#9b3a24]'
                        : k === 'cis'
                          ? 'bg-[#126d5f] text-white border-[#126d5f]'
                          : 'bg-[#2d5986] text-white border-[#2d5986]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5]'
                  }`}
                >
                  {k === 'sat' ? 'Saturated (0 C=C)' : k === 'cis' ? 'Cis (Kinked Oil)' : 'Trans (2025 Q41!)'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <svg viewBox="0 0 360 156" className="sm:col-span-7 w-full h-auto" role="img" aria-label={`Fatty acid packing diagram for ${fatMeta.lbl}`}>
              {fat === 'cis' ? (
                <>
                  <text x="180" y="18" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">
                    Cis C=C Kinks Push Chains Apart → Liquid Oil!
                  </text>
                  {[38, 86].map((y, idx) => (
                    <g key={y} transform={`translate(${10 + idx * 14},${y})`}>
                      <circle cx="14" cy="16" r="10" fill="#2d5986" />
                      <text x="14" y="19" textAnchor="middle" fill="white" fontSize="7.5" fontWeight="800">COOH</text>
                      <polyline points="24,16 58,4 92,16 126,4 160,16" fill="none" stroke="#16333a" strokeWidth="3.2" strokeLinejoin="round" />
                      <line x1="160" y1="16" x2="196" y2="16" stroke="#126d5f" strokeWidth="3.8" />
                      <line x1="162" y1="22" x2="194" y2="22" stroke="#126d5f" strokeWidth="2.4" />
                      <text x="178" y="8" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="800">H · H same side</text>
                      <polyline points="196,16 226,42 260,34 290,56" fill="none" stroke="#16333a" strokeWidth="3.2" strokeLinejoin="round" />
                    </g>
                  ))}
                </>
              ) : fat === 'trans' ? (
                <>
                  <text x="180" y="18" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="800">
                    Trans C=C Stays Straight → Packs Tight (CVD Risk!)
                  </text>
                  {[42, 78, 114].map((y) => (
                    <g key={y} transform={`translate(10,${y})`}>
                      <circle cx="14" cy="16" r="10" fill="#2d5986" />
                      <text x="14" y="19" textAnchor="middle" fill="white" fontSize="7.5" fontWeight="800">COOH</text>
                      <polyline points="24,16 58,4 92,16 126,4 160,16" fill="none" stroke="#16333a" strokeWidth="3.2" />
                      <line x1="160" y1="16" x2="196" y2="4" stroke="#9b3a24" strokeWidth="3.8" />
                      <line x1="163" y1="22" x2="199" y2="10" stroke="#9b3a24" strokeWidth="2.4" />
                      <polyline points="196,4 230,16 264,4 298,16" fill="none" stroke="#16333a" strokeWidth="3.2" />
                    </g>
                  ))}
                  <text x="190" y="36" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="800">
                    H atoms opposite → NO kink!
                  </text>
                </>
              ) : (
                <>
                  <text x="180" y="18" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">
                    Saturated Chains Stack Tightly → Solid Butter!
                  </text>
                  {[40, 76, 112].map((y) => (
                    <g key={y} transform={`translate(10,${y})`}>
                      <circle cx="14" cy="16" r="10" fill="#2d5986" />
                      <text x="14" y="19" textAnchor="middle" fill="white" fontSize="7.5" fontWeight="800">COOH</text>
                      <polyline
                        points="24,16 58,4 92,16 126,4 160,16 194,4 228,16 262,4 296,16"
                        fill="none"
                        stroke="#16333a"
                        strokeWidth="3.2"
                      />
                    </g>
                  ))}
                </>
              )}
            </svg>

            <div className="sm:col-span-5 space-y-1.5 text-xs bg-white rounded-lg border border-[#e5dfd0] p-3">
              <div className="font-code font-extrabold text-sm" style={{ color: fatMeta.col }}>
                {fatMeta.tm}
              </div>
              <div className="text-[#16333a] leading-relaxed">{fatMeta.why}</div>
              <div className="text-[11px] font-semibold text-[#b85828]">{fatMeta.ref}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {[
              ['tag', 'TAG (3 FAs)'],
              ['gpl', 'Phospholipid (2 FAs + PO₄)'],
              ['sph', 'Sphingolipid (NO Glycerol!)'],
              ['chol', 'Cholesterol (4 Rings)'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLipid(id as typeof lipid)}
                className={`px-2.5 py-1 rounded-md font-bold border cursor-pointer ${
                  lipid === id ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <svg viewBox="0 0 320 132" className="sm:col-span-6 w-full h-auto" role="img" aria-label={`Molecular architecture of ${backbones.title}`}>
              {lipid === 'tag' ? (
                <g>
                  <rect x="24" y="22" width="54" height="88" rx="8" fill="#fbf0e1" stroke="#b85828" strokeWidth="2.2" />
                  <text x="51" y="62" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">Glycerol</text>
                  <text x="51" y="77" textAnchor="middle" fill="#50686d" fontSize="9.5">(3-C)</text>
                  {[36, 66, 96].map((y, i) => (
                    <g key={y}>
                      <rect x="86" y={y - 10} width="200" height="20" rx="6" fill="#16333a" />
                      <text x="186" y={y + 4} textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">
                        Fatty Acid Tail {i + 1} (Ester)
                      </text>
                    </g>
                  ))}
                </g>
              ) : lipid === 'gpl' ? (
                <g>
                  <rect x="24" y="20" width="54" height="92" rx="8" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.2" />
                  <text x="51" y="64" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">Glycerol</text>
                  <rect x="86" y="24" width="196" height="22" rx="6" fill="#16333a" />
                  <text x="184" y="39" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">Fatty Acid 1 (Hydrophobic)</text>
                  <rect x="86" y="54" width="196" height="22" rx="6" fill="#16333a" />
                  <text x="184" y="69" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">Fatty Acid 2 (Often Cis Kink)</text>
                  <rect x="86" y="84" width="64" height="24" rx="6" fill="#2d5986" />
                  <text x="118" y="100" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">PO₄⁻</text>
                  <rect x="156" y="84" width="126" height="24" rx="6" fill="#126d5f" />
                  <text x="219" y="100" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">Polar Head (Choline)</text>
                </g>
              ) : lipid === 'sph' ? (
                <g>
                  <rect x="24" y="20" width="66" height="92" rx="8" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2.2" />
                  <text x="57" y="58" textAnchor="middle" fill="#6b3fa0" fontSize="10.5" fontWeight="800">Sphingosine</text>
                  <text x="57" y="74" textAnchor="middle" fill="#9b3a24" fontSize="9.5" fontWeight="800">NO Glycerol!</text>
                  <rect x="98" y="24" width="192" height="22" rx="6" fill="#50686d" />
                  <text x="194" y="39" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">Built-in 18-C Tail (Part of Sphingosine)</text>
                  <rect x="98" y="54" width="192" height="22" rx="6" fill="#16333a" />
                  <text x="194" y="69" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">1 Fatty Acid (Amide Link)</text>
                  <rect x="98" y="84" width="192" height="24" rx="6" fill="#6b3fa0" />
                  <text x="194" y="100" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">PO₄-Choline OR Sugar (Myelin!)</text>
                </g>
              ) : (
                <g>
                  <circle cx="38" cy="86" r="16" fill="#126d5f" />
                  <text x="38" y="90" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="800">–OH</text>
                  <polygon points="58,72 86,58 114,72 114,100 86,114 58,100" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
                  <text x="86" y="90" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">A</text>
                  <polygon points="114,72 142,58 170,72 170,100 142,114 114,100" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
                  <text x="142" y="90" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">B</text>
                  <polygon points="142,40 170,26 198,40 198,68 170,72 142,58" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
                  <text x="170" y="54" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">C</text>
                  <polygon points="198,40 230,44 236,68 214,80 198,68" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
                  <text x="216" y="63" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">D</text>
                  <polyline points="230,44 252,32 272,44 294,32" fill="none" stroke="#16333a" strokeWidth="3" />
                  <text x="172" y="126" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">
                    4 Rigid Fused Rings + Tiny Polar –OH + Tail
                  </text>
                </g>
              )}
            </svg>

            <div className="sm:col-span-6 space-y-1.5 bg-white rounded-lg border border-[#e5dfd0] p-3">
              <div className="font-bold text-sm" style={{ color: backbones.col }}>{backbones.title}</div>
              <div className="text-[#16333a]"><strong>Parts:</strong> {backbones.backbone}</div>
              <div className="text-[#50686d]">{backbones.polarity}</div>
              <div className="text-[11px] font-semibold text-[#b85828]">{backbones.exam}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LO 8.2: Interactive Δ vs ω Fatty Acid Carbon Chain Tracer (C9 Human Limit!)
// ============================================================================
const FA_TRACER = [
  {
    id: 'la',
    name: 'Linoleic (LA · Essential)',
    formula: '18:2 (Δ⁹,¹²)',
    omega: 'ω-6 (18 − 12 = 6)',
    carbons: 18,
    bonds: [9, 12],
    note: 'Double bond at Δ12 sits PAST the human C9 desaturase limit → MUST eat in diet! (2025 Q39, 2023 Q28)',
  },
  {
    id: 'ala',
    name: 'α-Linolenic (ALA · Essential)',
    formula: '18:3 (Δ⁹,¹²,¹⁵)',
    omega: 'ω-3 (18 − 15 = 3)',
    carbons: 18,
    bonds: [9, 12, 15],
    note: 'Three +3-spaced cis bonds (9, 12, 15); 18 − 15 = ω-3! Direct hit on 2025 Q39 & Q40!',
  },
  {
    id: 'aa',
    name: 'Arachidonic (20:4)',
    formula: '20:4 (Δ⁵,⁸,¹¹,¹⁴)',
    omega: 'ω-6 (20 − 14 = 6)',
    carbons: 20,
    bonds: [5, 8, 11, 14],
    note: 'Precursor to prostaglandins/eicosanoids (synthesized from dietary LA). Watch spelling vs. Arachidic! (2024 Q17, 2023 Q29)',
  },
  {
    id: 'arachidic',
    name: 'Arachidic (20:0 TRAP!)',
    formula: '20:0 (Saturated!)',
    omega: 'No C=C (NOT ω-6/ω-3)',
    carbons: 20,
    bonds: [],
    note: 'SPELLING TRAP (2024 Q17)! ZERO double bonds — completely saturated, NOT essential, NOT Arachidonic!',
  },
  {
    id: 'epa',
    name: 'EPA (20:5 · 2024 Q18)',
    formula: '20:5 (Δ⁵,⁸,¹¹,¹⁴,¹⁷)',
    omega: 'ω-3 (20 − 17 = 3)',
    carbons: 20,
    bonds: [5, 8, 11, 14, 17],
    note: 'Five +3-spaced cis bonds starting at Δ⁵ (5, 8, 11, 14, 17); 20 − 17 = 3 → ω-3 fatty acid! (2024 Q18)',
  },
];

function M8LO2() {
  const [idx, setIdx] = useState(1); // ALA default (2025 Q40)
  const fa = FA_TRACER[idx];
  const stepX = 28;
  const startX = 58;

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {FA_TRACER.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              idx === i
                ? item.id === 'arachidic'
                  ? 'bg-[#9b3a24] text-white border-[#9b3a24]'
                  : 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 656 128" className="w-full min-w-[520px] h-auto" role="img" aria-label={`Interactive carbon chain delta and omega numbering for ${fa.name}`}>
        {/* Human C9 desaturase limit vertical line */}
        <line x1={startX + 8.5 * stepX} y1="10" x2={startX + 8.5 * stepX} y2="96" stroke="#9b3a24" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x={startX + 8.5 * stepX + 8} y="20" fill="#9b3a24" fontSize="10.5" fontWeight="800">
          C9 Human Limit → (Humans CANNOT add C=C past C9!)
        </text>

        {/* Carbon segments */}
        {Array.from({ length: fa.carbons - 1 }, (_, i) => {
          const cNum = i + 1;
          const x1 = startX + i * stepX;
          const y1 = i % 2 === 0 ? 56 : 76;
          const x2 = startX + (i + 1) * stepX;
          const y2 = (i + 1) % 2 === 0 ? 56 : 76;
          const isDouble = fa.bonds.includes(cNum);
          return (
            <g key={cNum}>
              {isDouble ? (
                <>
                  <line x1={x1} y1={y1 - 3} x2={x2} y2={y2 - 3} stroke="#b85828" strokeWidth="2.8" />
                  <line x1={x1} y1={y1 + 3} x2={x2} y2={y2 + 3} stroke="#b85828" strokeWidth="2.8" />
                  <text x={(x1 + x2) / 2} y="43" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">
                    Δ{cNum}
                  </text>
                </>
              ) : (
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#16333a" strokeWidth="2.2" />
              )}
            </g>
          );
        })}

        {/* Carbon nodes */}
        {Array.from({ length: fa.carbons }, (_, i) => {
          const cNum = i + 1;
          const cx = startX + i * stepX;
          const cy = i % 2 === 0 ? 56 : 76;
          const highlight = cNum === 1 || cNum === fa.carbons || fa.bonds.includes(cNum);
          return (
            <g key={cNum}>
              <circle cx={cx} cy={cy} r={cNum === 1 ? 8 : 5} fill={cNum === 1 ? '#2d5986' : highlight ? '#b85828' : '#16333a'} />
              {cNum === 1 || cNum === 9 || cNum === fa.carbons || fa.bonds.includes(cNum) ? (
                <text x={cx} y="97" textAnchor="middle" fill={cNum === 1 ? '#2d5986' : '#50686d'} fontSize="10" fontWeight="700">
                  {cNum === 1 ? 'C1' : cNum === fa.carbons ? `C${cNum}` : cNum}
                </text>
              ) : null}
            </g>
          );
        })}

        <text x="27" y="60" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">COOH</text>
        <text x={startX + (fa.carbons - 1) * stepX + 26} y="80" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">
          ω1
        </text>
        <text x="328" y="119" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="800">
          {fa.formula}   ·   {fa.omega}
        </text>
      </svg>

      <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-[#16333a]">
        <strong className={fa.id === 'arachidic' ? 'text-[#9b3a24]' : 'text-[#126d5f]'}>{fa.name}:</strong> {fa.note}
      </div>
    </div>
  );
}

// ============================================================================
// LO 8.3: Cholesterol Fluidity Thermostat + Lipid Biological Pathways
// ============================================================================
function M8LO3() {
  const [tab, setTab] = useState<'chol' | 'roles'>('chol');
  const [temp, setTemp] = useState<'cold' | 'hot'>('cold');
  const [hasChol, setHasChol] = useState(true);
  const [role, setRole] = useState<'tag' | 'paf' | 'vitd'>('vitd');

  const cholVerdict =
    temp === 'cold'
      ? hasChol
        ? 'COLD + Cholesterol ON → Bulky steroid rings wedge tails apart → PREVENTS freezing (↑ fluidity ✓)'
        : 'COLD + NO Cholesterol → Phospholipid tails lock rigidly together → Membrane FREEZES! ✗'
      : hasChol
        ? 'HOT + Cholesterol ON → Rigid steroid rings restrain nearby tails → PREVENTS melting/leaking (↓ excess fluidity ✓)'
        : 'HOT + NO Cholesterol → Tails whip apart wildly → Membrane becomes TOO LEAKY! ✗';

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setTab('chol')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'chol' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          1. Cholesterol Membrane Thermostat (Cold vs Hot!)
        </button>
        <button
          type="button"
          onClick={() => setTab('roles')}
          className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
            tab === 'roles' ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
          }`}
        >
          2. TAG Lipolysis · PAF Ether · Vit D₃ → Calcitriol (2024 Q20/Q26, 2023 Q30)
        </button>
      </div>

      {tab === 'chol' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setTemp('cold')}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  temp === 'cold' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Low Temp (Cold 4°C)
              </button>
              <button
                type="button"
                onClick={() => setTemp('hot')}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  temp === 'hot' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                High Temp (Warm 40°C)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setHasChol((v) => !v)}
              className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
                hasChol ? 'bg-[#126d5f] text-white' : 'bg-[#9b3a24] text-white'
              }`}
            >
              {hasChol ? 'Cholesterol Buffer: ON ✓' : 'Cholesterol Buffer: OFF ✗'}
            </button>
          </div>

          <svg viewBox="0 0 560 118" className="w-full min-w-[440px] h-auto" role="img" aria-label="Cholesterol dual-direction membrane fluidity buffer">
            <rect x="8" y="8" width="544" height="102" rx="10" fill={temp === 'cold' ? '#eaf0f7' : '#fbf0e1'} stroke="#dcd5c5" />
            {(hasChol ? [74, 154, 234, 314, 394, 474] : temp === 'cold' ? [124, 174, 224, 274, 324, 374] : [54, 144, 234, 324, 414, 504]).map(
              (x, idx) => (
                <g key={idx}>
                  <circle cx={x} cy="30" r="11" fill="#2d5986" />
                  {temp === 'hot' && !hasChol ? (
                    <>
                      <path d={`M ${x - 4},41 Q ${x - 16},64 ${x - 2},92`} fill="none" stroke="#b85828" strokeWidth="2.8" />
                      <path d={`M ${x + 4},41 Q ${x + 18},64 ${x + 4},92`} fill="none" stroke="#b85828" strokeWidth="2.8" />
                    </>
                  ) : (
                    <>
                      <line x1={x - 4} y1="41" x2={x - 4} y2="92" stroke="#16333a" strokeWidth="2.8" />
                      <line x1={x + 4} y1="41" x2={x + 4} y2="92" stroke="#16333a" strokeWidth="2.8" />
                    </>
                  )}
                </g>
              ),
            )}
            {hasChol
              ? [114, 274, 434].map((cx) => (
                  <g key={cx}>
                    <rect x={cx - 10} y="38" width="20" height="44" rx="4" fill="#f6cf59" stroke="#b85828" strokeWidth="2" />
                    <text x={cx} y="64" textAnchor="middle" fill="#8c5300" fontSize="9.5" fontWeight="800">CH</text>
                  </g>
                ))
              : null}
            <text x="280" y="106" textAnchor="middle" fill={hasChol ? '#126d5f' : '#9b3a24'} fontSize="11" fontWeight="800">
              {cholVerdict}
            </text>
          </svg>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              ['tag', '1. TAG Lipolysis → Glycolysis (2024 Q20)'],
              ['paf', '2. PAF Ether Phospholipid (2024 Q26)'],
              ['vitd', '3. Vit D₃ → Calcitriol (2023 Q30)'],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setRole(id as typeof role)}
                className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${
                  role === id ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 560 104" className="w-full min-w-[440px] h-auto" role="img" aria-label={`Lipid biological pathway for ${role}`}>
            {role === 'tag' ? (
              <g>
                <rect x="14" y="20" width="132" height="62" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
                <text x="80" y="48" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="800">TAG Droplet</text>
                <text x="80" y="66" textAnchor="middle" fill="#50686d" fontSize="10">(Adipose Storage)</text>
                <line x1="150" y1="51" x2="218" y2="51" stroke="#16333a" strokeWidth="2.6" className="bioc-flow" />
                <text x="184" y="42" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="800">Lipase</text>
                <rect x="224" y="12" width="320" height="36" rx="8" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
                <text x="384" y="34" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">
                  Glycerol → DHAP → GLYCOLYSIS! (2024 Q20 ✓)
                </text>
                <rect x="224" y="56" width="320" height="36" rx="8" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
                <text x="384" y="78" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="800">
                  3 Fatty Acids → Mitochondrial β-Oxidation → Acetyl-CoA
                </text>
              </g>
            ) : role === 'paf' ? (
              <g>
                <rect x="14" y="14" width="246" height="76" rx="10" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="2" />
                <text x="137" y="36" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="800">Platelet-Activating Factor (PAF)</text>
                <text x="137" y="56" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">C1 = ALKYL ETHER (–O–R, NOT ester!)</text>
                <text x="137" y="74" textAnchor="middle" fill="#50686d" fontSize="10">C2 = Acetyl · C3 = Phosphocholine</text>
                <line x1="264" y1="52" x2="312" y2="52" stroke="#9b3a24" strokeWidth="2.8" className="bioc-flow" />
                <rect x="316" y="14" width="230" height="76" rx="10" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.8" />
                <text x="431" y="38" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="800">Potent Lipid Signal (2024 Q26!)</text>
                <text x="431" y="58" textAnchor="middle" fill="#16333a" fontSize="10.5">Triggers platelet aggregation,</text>
                <text x="431" y="74" textAnchor="middle" fill="#16333a" fontSize="10.5">inflammation &amp; allergic response</text>
              </g>
            ) : (
              <g>
                {[
                  { x: 10, w: 128, top: '7-Dehydrochol.', sub: 'Skin + UVB Sun', col: '#b85828', bg: '#fbf0e1' },
                  { x: 152, w: 118, top: 'Vit D₃ (Chole-)', sub: 'Inactive Prohormone', col: '#50686d', bg: '#fffefa' },
                  { x: 284, w: 112, top: 'Liver → Kidney', sub: '2 Hydroxylations!', col: '#2d5986', bg: '#eaf0f7' },
                  { x: 410, w: 140, top: 'CALCITRIOL ★', sub: '↑ Gut Ca²⁺ Uptake!', col: '#126d5f', bg: '#ecf4f0' },
                ].map((s, i) => (
                  <g key={s.top}>
                    <rect x={s.x} y="18" width={s.w} height="66" rx="10" fill={s.bg} stroke={s.col} strokeWidth="2" />
                    <text x={s.x + s.w / 2} y="46" textAnchor="middle" fill={s.col} fontSize="11" fontWeight="800">{s.top}</text>
                    <text x={s.x + s.w / 2} y="66" textAnchor="middle" fill="#16333a" fontSize="10">{s.sub}</text>
                    {i < 3 ? <text x={s.x + s.w + 7} y="56" textAnchor="middle" fill="#50686d" fontSize="13" fontWeight="800">→</text> : null}
                  </g>
                ))}
              </g>
            )}
          </svg>
        </div>
      )}
    </div>
  );
}

export function renderM8Visual(loId: string) {
  switch (loId) {
    case 'm8-lo1': return <M8LO1 />;
    case 'm8-lo2': return <M8LO2 />;
    case 'm8-lo3': return <M8LO3 />;
    default: return null;
  }
}
