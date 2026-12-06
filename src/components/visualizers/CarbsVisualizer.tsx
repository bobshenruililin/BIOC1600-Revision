'use client';

import { useState } from 'react';

type SugarKey = 'glucose' | 'mannose' | 'galactose' | 'fructose';
type DisacKey = 'maltose' | 'lactose' | 'sucrose' | 'trehalose';

const SUGARS: Record<
  SugarKey,
  {
    name: string;
    type: 'Aldohexose (6-ring Pyranose)' | 'Ketohexose (5-ring Furanose)';
    fischerOH: ('L' | 'R')[]; // C2,C3,C4,C5 for aldose; C3,C4,C5 for ketose
    openChiral: number;
    cyclicChiral: number;
    epimerOfGlucose: string;
    examNote: string;
  }
> = {
  glucose: {
    name: 'D-Glucose',
    type: 'Aldohexose (6-ring Pyranose)',
    fischerOH: ['R', 'L', 'R', 'R'], // C2=R, C3=L, C4=R, C5=R
    openChiral: 4,
    cyclicChiral: 5,
    epimerOfGlucose: 'Reference sugar (C2=Right, C3=Left, C4=Right, C5=Right)',
    examNote: 'Mnemonic for D-Glucose OH sides (C2→C5): Right-Left-Right-Right (like flipping someone off on C3!).',
  },
  mannose: {
    name: 'D-Mannose',
    type: 'Aldohexose (6-ring Pyranose)',
    fischerOH: ['L', 'L', 'R', 'R'], // C2 flipped!
    openChiral: 4,
    cyclicChiral: 5,
    epimerOfGlucose: 'C2 epimer of D-Glucose (only C2 OH flips Left)',
    examNote: '2025 Q33: Cyclic D-mannose has 5 chiral centers (the 4 original C2–C5 PLUS the brand-new anomeric C1!).',
  },
  galactose: {
    name: 'D-Galactose',
    type: 'Aldohexose (6-ring Pyranose)',
    fischerOH: ['R', 'L', 'L', 'R'], // C4 flipped!
    openChiral: 4,
    cyclicChiral: 5,
    epimerOfGlucose: 'C4 epimer of D-Glucose (only C4 OH flips Left)',
    examNote: 'Part of Lactose (Gal β1→4 Glc). Differs from Glucose only at C4.',
  },
  fructose: {
    name: 'D-Fructose',
    type: 'Ketohexose (5-ring Furanose)',
    fischerOH: ['L', 'R', 'R'], // C3=L, C4=R, C5=R
    openChiral: 3,
    cyclicChiral: 4,
    epimerOfGlucose: 'Constitutional isomer (ketone at C2 instead of aldehyde at C1!)',
    examNote: '2024 Q21: Cyclic α-D-fructose has ONLY 4 chiral centers (C2, C3, C4, C5)! 2025 Q34 & 2024 Q22: Its enantiomer L-fructose flips ALL three chiral carbons (C3=R, C4=L, C5=L)!',
  },
};

const DISACCHARIDES: Record<
  DisacKey,
  {
    name: string;
    units: string;
    linkage: string;
    anomericFree: boolean;
    reducing: boolean;
    plainWhy: string;
    examRef: string;
  }
> = {
  maltose: {
    name: 'Maltose (Malt sugar)',
    units: 'Glucose + Glucose',
    linkage: 'α1 → 4',
    anomericFree: true,
    reducing: true,
    plainWhy: 'C1 of the left glucose links to C4 of the right glucose. The right glucose still has a FREE anomeric C1–OH that can pop open into an aldehyde and reduce Cu²⁺!',
    examRef: 'Starch breakdown product · Reducing sugar',
  },
  lactose: {
    name: 'Lactose (Milk sugar)',
    units: 'Galactose + Glucose',
    linkage: 'β1 → 4',
    anomericFree: true,
    reducing: true,
    plainWhy: 'C1 of galactose links to C4 of glucose. The glucose’s anomeric C1–OH is STILL FREE — so Lactose is a reducing sugar!',
    examRef: 'Digested by lactase · Reducing sugar',
  },
  sucrose: {
    name: 'Sucrose (Table sugar)',
    units: 'Glucose + Fructose',
    linkage: 'α1 ↔ 2β',
    anomericFree: false,
    reducing: false,
    plainWhy: 'Glucose’s anomeric C1 is locked head-to-head with Fructose’s anomeric C2! Neither ring can open → NON-REDUCING!',
    examRef: 'Classic non-reducing sugar (1↔2 lock)',
  },
  trehalose: {
    name: 'Trehalose (2025 Q36 & 2024 Q24!)',
    units: 'Glucose + Glucose',
    linkage: 'α1 ↔ 1α',
    anomericFree: false,
    reducing: false,
    plainWhy: 'BOTH anomeric C1 carbons are welded together head-to-head (C1–O–C1)! Neither ring can open into a free aldehyde → NON-REDUCING!',
    examRef: '2025 Q36 & 2024 Q24 exact answer: Option C (Trehalose)!',
  },
};

export function CarbsVisualizer() {
  const [tab, setTab] = useState<'stereo' | 'reducing' | 'poly'>('stereo');
  const [sugar, setSugar] = useState<SugarKey>('fructose');
  const [mirrorL, setMirrorL] = useState(false);
  const [anomer, setAnomer] = useState<'alpha' | 'beta'>('alpha');
  const [disac, setDisac] = useState<DisacKey>('trehalose');

  const sInfo = SUGARS[sugar];
  const isKetose = sugar === 'fructose';
  const displayedOH = sInfo.fischerOH.map((side) => (mirrorL ? (side === 'R' ? 'L' : 'R') : side));
  const dInfo = DISACCHARIDES[disac];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['stereo', '1. Fischer Mirror (D/L), Epimers & Cyclic Chiral Counter'],
          ['reducing', '2. Reducing vs. Non-Reducing Sugar Tester'],
          ['poly', '3. Starch vs. Glycogen vs. Cellulose Linkages'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as 'stereo' | 'reducing' | 'poly')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
              tab === id
                ? 'bg-[#b85828] text-white border-[#b85828]'
                : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'stereo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(SUGARS) as SugarKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setSugar(k);
                      setMirrorL(false);
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                      sugar === k
                        ? 'bg-[#16333a] text-white border-[#16333a]'
                        : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
                    }`}
                  >
                    {SUGARS[k].name}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMirrorL((v) => !v)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors ${
                    mirrorL
                      ? 'bg-[#b85828] text-white border-[#b85828]'
                      : 'bg-white text-[#b85828] border-[#b85828]'
                  }`}
                >
                  {mirrorL ? 'Showing L-Enantiomer (Mirror!)' : 'Flip to L-Enantiomer (Mirror)'}
                </button>
              </div>
            </div>

            <svg viewBox="0 0 495 250" className="w-full h-auto" role="img" aria-label="Fischer projection and Haworth cyclic sugar visualization">
              {/* Left: Fischer chain */}
              <g transform="translate(18,14)">
                <text x="90" y="14" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
                  OPEN CHAIN ({mirrorL ? sInfo.name.replace('D-', 'L-') : sInfo.name})
                </text>
                <line x1="90" y1="36" x2="90" y2="194" stroke="#16333a" strokeWidth="2.4" />
                {isKetose ? (
                  <>
                    <text x="90" y="32" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">CH₂OH (C1)</text>
                    {/* C2=O */}
                    <line x1="90" y1="58" x2="120" y2="58" stroke="#b85828" strokeWidth="2" />
                    <line x1="90" y1="63" x2="120" y2="63" stroke="#b85828" strokeWidth="2" />
                    <text x="132" y="65" fill="#b85828" fontSize="12" fontWeight="700">O (C2)</text>
                  </>
                ) : (
                  <text x="90" y="32" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">CHO (C1 aldehyde)</text>
                )}

                {displayedOH.map((side, idx) => {
                  const y = isKetose ? 95 + idx * 34 : 66 + idx * 34;
                  const cNum = isKetose ? idx + 3 : idx + 2;
                  return (
                    <g key={idx}>
                      <line x1="56" y1={y} x2="124" y2={y} stroke="#16333a" strokeWidth="2" />
                      <circle cx="90" cy={y} r="6.5" fill="#126d5f" />
                      <text x="90" y={y + 3} textAnchor="middle" fill="white" fontSize="8" fontWeight="700">*</text>
                      <text
                        x={side === 'L' ? 30 : 140}
                        y={y + 4}
                        textAnchor="middle"
                        fill={cNum === 5 ? '#b85828' : '#126d5f'}
                        fontSize="12"
                        fontWeight="700"
                      >
                        OH
                      </text>
                      <text
                        x={side === 'L' ? 136 : 42}
                        y={y + 4}
                        textAnchor="middle"
                        fill="#50686d"
                        fontSize="11"
                        fontWeight="600"
                      >
                        H
                      </text>
                      <text x="166" y={y + 4} fill="#50686d" fontSize="9.5" fontWeight="600">
                        C{cNum}{cNum === 5 ? (side === 'R' ? ' (D!)' : ' (L!)') : ''}
                      </text>
                    </g>
                  );
                })}
                <text x="90" y="210" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">CH₂OH (C6)</text>
                <text x="90" y="226" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">
                  {sInfo.openChiral} open chiral centers (*)
                </text>
              </g>

              <line x1="216" y1="16" x2="216" y2="230" stroke="#dcd5c5" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Right: Haworth ring */}
              <g transform="translate(232,14)">
                <text x="122" y="14" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
                  CYCLIC HAWORTH ({anomer === 'alpha' ? 'α' : 'β'}-{isKetose ? 'Furanose' : 'Pyranose'})
                </text>

                {isKetose ? (
                  <g transform="translate(18,55)">
                    <polygon points="80,20 135,58 114,108 46,108 25,58" fill="#fbf0e1" stroke="#16333a" strokeWidth="2.5" />
                    <circle cx="80" cy="20" r="11" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
                    <text x="80" y="24" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
                    {/* Anomeric C2 at right */}
                    <circle cx="135" cy="58" r="7" fill="#b85828" />
                    <line x1="135" y1="58" x2="135" y2={anomer === 'alpha' ? 92 : 24} stroke="#b85828" strokeWidth="2.5" />
                    <text x="146" y={anomer === 'alpha' ? 96 : 26} fill="#b85828" fontSize="10.5" fontWeight="700">
                      OH ({anomer === 'alpha' ? 'α down' : 'β up'})
                    </text>
                    {/* C5 CH2OH up */}
                    <line x1="25" y1="58" x2="25" y2="26" stroke="#16333a" strokeWidth="2.2" />
                    <text x="24" y="18" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">CH₂OH (C6)</text>
                    {/* Chiral stars on C2, C3, C4, C5 */}
                    {[
                      [135, 58, 'C2*'],
                      [114, 108, 'C3*'],
                      [46, 108, 'C4*'],
                      [25, 58, 'C5*'],
                    ].map(([cx, cy, lbl]) => (
                      <g key={lbl as string}>
                        <circle cx={cx as number} cy={cy as number} r="5.5" fill="#126d5f" />
                        <text x={cx as number} y={(cy as number) + 18} textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">
                          {lbl}
                        </text>
                      </g>
                    ))}
                  </g>
                ) : (
                  <g transform="translate(14,52)">
                    <polygon points="30,68 62,36 122,36 152,68 122,102 62,102" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.5" />
                    <circle cx="122" cy="36" r="11" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
                    <text x="122" y="40" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
                    {/* C6 CH2OH up at C5 (62,36) */}
                    <line x1="62" y1="36" x2="62" y2="8" stroke="#16333a" strokeWidth="2.2" />
                    <text x="58" y="4" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">CH₂OH (C6)</text>
                    {/* Anomeric C1 at right (152,68) */}
                    <line x1="152" y1="68" x2="152" y2={anomer === 'alpha' ? 104 : 30} stroke="#b85828" strokeWidth="2.8" />
                    <text x="160" y={anomer === 'alpha' ? 108 : 30} fill="#b85828" fontSize="10.5" fontWeight="700">
                      OH ({anomer === 'alpha' ? 'α DOWN' : 'β UP'})
                    </text>
                    {[
                      [152, 68, 'C1*'],
                      [122, 102, 'C2*'],
                      [62, 102, 'C3*'],
                      [30, 68, 'C4*'],
                      [62, 36, 'C5*'],
                    ].map(([cx, cy, lbl]) => (
                      <g key={lbl as string}>
                        <circle cx={cx as number} cy={cy as number} r="5.5" fill="#126d5f" />
                        <text x={cx as number} y={(cy as number) + 17} textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">
                          {lbl}
                        </text>
                      </g>
                    ))}
                  </g>
                )}

                <text x="108" y="226" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">
                  {sInfo.cyclicChiral} cyclic chiral centers (+1 new anomeric carbon!)
                </text>
              </g>
            </svg>

            <div className="flex items-center justify-center gap-3 pt-2 border-t border-[#dcd5c5]">
              <span className="text-xs font-semibold text-[#50686d]">Flip Anomeric Carbon (2025 Q37):</span>
              <button
                type="button"
                onClick={() => setAnomer('alpha')}
                className={`px-3 py-1 rounded text-xs font-bold border ${
                  anomer === 'alpha' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                α-anomer (OH DOWN, trans to C6)
              </button>
              <button
                type="button"
                onClick={() => setAnomer('beta')}
                className={`px-3 py-1 rounded text-xs font-bold border ${
                  anomer === 'beta' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                β-anomer (OH UP, cis to C6)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">{sInfo.type}</div>
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">
              {mirrorL ? sInfo.name.replace('D-', 'L-') : sInfo.name}
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#ecf4f0] p-3">
                <div className="text-[11px] font-semibold text-[#50686d]">Open-Chain Chiral Cs</div>
                <div className="font-code text-2xl font-bold text-[#126d5f]">{sInfo.openChiral}</div>
              </div>
              <div className="rounded-lg bg-[#fbf0e1] p-3">
                <div className="text-[11px] font-semibold text-[#50686d]">Cyclic Chiral Cs</div>
                <div className="font-code text-2xl font-bold text-[#b85828]">{sInfo.cyclicChiral}</div>
              </div>
            </div>
            <p className="text-sm text-[#16333a] leading-relaxed">
              <strong>Relationship:</strong> {sInfo.epimerOfGlucose}.
            </p>
            <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-3.5 text-xs text-[#16333a] leading-relaxed">
              <strong className="text-[#b85828]">Exam Shortcut:</strong> {sInfo.examNote}
            </div>
            <p className="text-xs text-[#50686d] leading-relaxed">
              <strong className="text-[#16333a]">Enantiomer vs. Epimer rule:</strong> An <strong>enantiomer</strong> (D vs. L) flips <em>EVERY</em> chiral carbon like a mirror. An <strong>epimer</strong> (e.g. Glucose vs. Mannose) flips <em>ONLY ONE</em> chiral carbon!
            </p>
          </div>
        </div>
      ) : null}

      {tab === 'reducing' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(DISACCHARIDES) as DisacKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDisac(k)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    disac === k
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#fbf0e1]'
                  }`}
                >
                  {DISACCHARIDES[k].name.split(' ')[0]} ({DISACCHARIDES[k].linkage})
                </button>
              ))}
            </div>

            <svg viewBox="0 0 480 215" className="w-full h-auto" role="img" aria-label={`Reducing end test for ${dInfo.name}`}>
              {/* Left ring */}
              <g transform="translate(24,28)">
                <polygon points="18,44 46,16 100,16 128,44 100,76 46,76" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.4" />
                <circle cx="100" cy="16" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
                <text x="100" y="20" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
                <text x="72" y="50" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
                  {dInfo.units.split(' + ')[0]}
                </text>
                <circle cx="128" cy="44" r="6" fill="#b85828" />
                <text x="72" y="98" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Left C1 (locked)</text>
              </g>

              {/* Glycosidic bridge */}
              <path d="M 152,72 Q 214,112 276,72" fill="none" stroke="#b85828" strokeWidth="3" />
              <circle cx="214" cy="92" r="13" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
              <text x="214" y="96" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
              <text x="214" y="156" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">
                Glycosidic bond ({dInfo.linkage})
              </text>

              {/* Right ring */}
              <g transform="translate(258,28)">
                <polygon points="18,44 46,16 100,16 128,44 100,76 46,76" fill={dInfo.reducing ? '#ecf4f0' : '#fbe9e4'} stroke="#16333a" strokeWidth="2.4" />
                <circle cx={dInfo.reducing ? 100 : 46} cy="16" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
                <text x={dInfo.reducing ? 100 : 46} y="20" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
                <text x="72" y="50" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
                  {dInfo.units.split(' + ')[1]}
                </text>
                {dInfo.reducing ? (
                  <>
                    <circle cx="128" cy="44" r="7" fill="#126d5f" />
                    <line x1="128" y1="44" x2="152" y2="44" stroke="#126d5f" strokeWidth="2.5" />
                    <text x="158" y="48" fill="#126d5f" fontSize="10.5" fontWeight="700">FREE OH!</text>
                  </>
                ) : (
                  <>
                    <circle cx="18" cy="44" r="7" fill="#b85828" />
                    <text x="72" y="98" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Right C1/C2 (locked!)</text>
                  </>
                )}
              </g>
              {!dInfo.reducing ? (
                <text x="240" y="186" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">
                  Both anomeric carbons LOCKED head-to-head → NON-REDUCING!
                </text>
              ) : (
                <text x="240" y="186" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">
                  Right ring has a FREE anomeric –OH → Can open → REDUCING!
                </text>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3.5">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                dInfo.reducing ? 'bg-[#ecf4f0] text-[#126d5f]' : 'bg-[#fbe9e4] text-[#9b3a24]'
              }`}
            >
              {dInfo.reducing ? 'REDUCING SUGAR (Free Anomeric Carbon)' : 'NON-REDUCING SUGAR (Locked Head-to-Head)'}
            </span>
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{dInfo.name}</h4>
            <p className="text-sm text-[#16333a] leading-relaxed">{dInfo.plainWhy}</p>
            <div className="rounded-lg bg-[#fbf0e1] border border-[#e8cfa8] p-3 text-xs text-[#16333a]">
              <strong className="text-[#b85828]">Exam Note:</strong> {dInfo.examRef}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'poly' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Amylose & Amylopectin (Plant Starch)',
              bond: 'α1→4 (chains) + α1→6 (branches every 24–30 in amylopectin)',
              shape: 'Helical coils (digestible by human α-amylase!)',
              role: 'Plant energy storage. (2024 Q23!)',
              accent: '#126d5f',
            },
            {
              name: 'Glycogen (Animal Starch)',
              bond: 'α1→4 (chains) + α1→6 (HEAVY branching every 8–12!)',
              shape: 'Compact tree with dozens of non-reducing ends for rapid glucose release',
              role: 'Animal energy storage in liver & skeletal muscle. (2024 Q23!)',
              accent: '#2d5986',
            },
            {
              name: 'Cellulose (Plant Cell Walls)',
              bond: 'β1→4 ONLY (unbranched!)',
              shape: 'Straight flat ribbons locked by inter-chain H-bonds',
              role: 'Structural fiber — humans lack cellulase! (2025 Q35!)',
              accent: '#b85828',
            },
          ].map((p) => (
            <div key={p.name} className="bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-2.5">
              <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: p.accent }} />
              <h4 className="font-editorial text-lg font-semibold text-[#16333a]">{p.name}</h4>
              <div className="font-code text-xs font-bold" style={{ color: p.accent }}>{p.bond}</div>
              <p className="text-sm text-[#16333a] leading-relaxed">{p.shape}</p>
              <p className="text-xs text-[#50686d] leading-relaxed">{p.role}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
