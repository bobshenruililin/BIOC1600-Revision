'use client';

import { useState } from 'react';

type RespMode = 'aerobic' | 'hypoxic' | 'fasting';

interface GlycoStep {
  step: number;
  substrate: string;
  product: string;
  enzyme: string;
  irreversible: boolean;
  deltaG: string;
  atpEffect: string;
  gluconeogenesisBypass?: string;
  plainNote: string;
}

const GLYCO_STEPS: GlycoStep[] = [
  {
    step: 1,
    substrate: 'Glucose',
    product: 'Glucose 6-phosphate (G6P)',
    enzyme: 'Hexokinase',
    irreversible: true,
    deltaG: '−16.7 kJ/mol',
    atpEffect: '−1 ATP (spent)',
    gluconeogenesisBypass: 'Glucose 6-phosphatase (chops Pi off in liver)',
    plainNote: 'Traps glucose inside the cell by slapping a negatively charged phosphate onto it (2025 Q47!).',
  },
  {
    step: 2,
    substrate: 'Glucose 6-phosphate',
    product: 'Fructose 6-phosphate (F6P)',
    enzyme: 'Phosphohexose isomerase',
    irreversible: false,
    deltaG: '+1.7 kJ/mol',
    atpEffect: '0',
    plainNote: 'Rearranges 6-membered aldose ring into 5-membered ketose ring (2020 Q18!).',
  },
  {
    step: 3,
    substrate: 'Fructose 6-phosphate',
    product: 'Fructose 1,6-bisphosphate',
    enzyme: 'Phosphofructokinase-1 (PFK-1)',
    irreversible: true,
    deltaG: '−14.2 kJ/mol',
    atpEffect: '−1 ATP (spent)',
    gluconeogenesisBypass: 'Fructose 1,6-bisphosphatase',
    plainNote: 'THE COMMITTED STEP (point of no return) and major control gate of glycolysis! (2025 Q47, 2023 Q38!)',
  },
  {
    step: 4,
    substrate: 'Fructose 1,6-bisphosphate (6C)',
    product: 'DHAP (3C) + G3P (3C)',
    enzyme: 'Aldolase',
    irreversible: false,
    deltaG: '+23.8 kJ/mol',
    atpEffect: '0',
    plainNote: 'Cleaves the 6-carbon sugar straight down the middle into two 3-carbon pieces.',
  },
  {
    step: 5,
    substrate: 'DHAP',
    product: 'Glyceraldehyde 3-phosphate (G3P)',
    enzyme: 'Triose phosphate isomerase',
    irreversible: false,
    deltaG: '+7.5 kJ/mol',
    atpEffect: '0',
    plainNote: 'Converts DHAP into a second G3P — so Steps 6–10 run TWICE per glucose!',
  },
  {
    step: 6,
    substrate: '2 × G3P + 2 NAD⁺ + 2 Pi',
    product: '2 × 1,3-BPG + 2 NADH',
    enzyme: 'GAPDH',
    irreversible: false,
    deltaG: '+6.3 kJ/mol',
    atpEffect: '+2 NADH (needs NAD⁺!)',
    plainNote: 'First energy-harvesting oxidation step! Stops dead if NAD⁺ runs out under hypoxia → why lactate fermentation exists!',
  },
  {
    step: 7,
    substrate: '2 × 1,3-BPG + 2 ADP',
    product: '2 × 3-PG + 2 ATP',
    enzyme: 'Phosphoglycerate kinase',
    irreversible: false,
    deltaG: '−18.5 kJ/mol',
    atpEffect: '+2 ATP (pays back investment!)',
    plainNote: 'First substrate-level phosphorylation — breaks even on the 2 ATP spent in Steps 1 & 3.',
  },
  {
    step: 8,
    substrate: '2 × 3-PG',
    product: '2 × 2-PG',
    enzyme: 'Phosphoglycerate mutase',
    irreversible: false,
    deltaG: '+4.4 kJ/mol',
    atpEffect: '0',
    plainNote: 'Shifts the phosphate group from carbon 3 to carbon 2.',
  },
  {
    step: 9,
    substrate: '2 × 2-PG',
    product: '2 × PEP + 2 H₂O',
    enzyme: 'Enolase',
    irreversible: false,
    deltaG: '+7.5 kJ/mol',
    atpEffect: '0',
    plainNote: 'Dehydration creates phosphoenolpyruvate (PEP), a super-high-energy phosphate donor (−61.9 kJ/mol)!',
  },
  {
    step: 10,
    substrate: '2 × PEP + 2 ADP',
    product: '2 × Pyruvate + 2 ATP',
    enzyme: 'Pyruvate kinase',
    irreversible: true,
    deltaG: '−31.4 kJ/mol',
    atpEffect: '+2 net ATP!',
    gluconeogenesisBypass: 'Pyruvate carboxylase + PEP carboxykinase (2 enzymes!)',
    plainNote: 'Huge downhill finish! Transfers phosphate from PEP onto ADP (2020 Q20, 2025 Q47!).',
  },
];

export function MetabolismVisualizer() {
  const [tab, setTab] = useState<'respiration' | 'pdh' | 'vitamins'>('respiration');
  const [mode, setMode] = useState<RespMode>('aerobic');
  const [selectedStep, setSelectedStep] = useState<number>(3);
  const [hormone, setHormone] = useState<'insulin' | 'glucagon'>('insulin');

  const activeStep = GLYCO_STEPS[selectedStep - 1];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['respiration', '1. Glycolysis, Hypoxia & Gluconeogenesis Map'],
          ['pdh', '2. PDH Hormonal Switch (Insulin vs. Glucagon)'],
          ['vitamins', '3. Fat-Soluble (ADEK) vs. Water-Soluble (B & C) Vitamins'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as 'respiration' | 'pdh' | 'vitamins')}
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

      {tab === 'respiration' ? (
        <div className="space-y-4">
          {/* Condition selector */}
          <div className="flex flex-wrap gap-2">
            {[
              ['aerobic', 'Aerobic Cell (With O₂ & Mitochondria)'],
              ['hypoxic', 'Hypoxic Muscle / Red Blood Cell (No O₂)'],
              ['fasting', 'Fasting Liver (Gluconeogenesis ON)'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id as RespMode)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold border transition-colors ${
                  mode === id
                    ? 'bg-[#16333a] text-white border-[#16333a]'
                    : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Live Mode Banner */}
          <div
            className={`rounded-xl border p-4 text-sm leading-relaxed ${
              mode === 'aerobic'
                ? 'bg-[#ecf4f0] border-[#b8d8cc] text-[#16333a]'
                : mode === 'hypoxic'
                ? 'bg-[#fbe9e4] border-[#e4b6a7] text-[#16333a]'
                : 'bg-[#eaf0f7] border-[#c4d5e8] text-[#16333a]'
            }`}
          >
            {mode === 'aerobic' ? (
              <>
                <strong>Full Aerobic Respiration (~30–36 ATP / glucose):</strong> Glycolysis (cytoplasm) yields <strong>2 Pyruvate + 2 net ATP + 2 NADH</strong> (2025 Q45) → PDH link (matrix) makes <strong>2 Acetyl-CoA + 2 CO₂ + 2 NADH</strong> → 2 rounds of TCA (matrix) make <strong>6 NADH + 2 FADH₂ + 2 GTP + 4 CO₂</strong> (1 round = 3-1-1-2, 2024 Q32) → ETC + <strong>H⁺ Chemiosmosis</strong> (inner membrane, O₂ final acceptor) spins out ~26–32 ATP (2025 Q50)!
              </>
            ) : mode === 'hypoxic' ? (
              <>
                <strong>Hypoxic Muscle &amp; Red Blood Cells (ONLY 2 net ATP / glucose!):</strong> Without O₂ (or without mitochondria in RBCs), the ETC halts and NADH piles up. Pyruvate is reduced to <strong>Lactate</strong> by lactate dehydrogenase purely to <strong>regenerate cytosolic NAD⁺</strong> (2025 Q49, 2024 Q34!) so Step 6 (GAPDH) can keep glycolysis alive!
              </>
            ) : (
              <>
                <strong>Fasting Liver Gluconeogenesis (Spends 4 ATP + 2 GTP + 2 NADH → 1 Glucose + 4 ADP + 2 GDP + 2 NAD⁺, 2024 Q29!):</strong> Runs the 7 reversible glycolysis steps backwards, but MUST use <strong>4 unique bypass enzymes</strong> (highlighted in terracotta below!) to jump around the 3 irreversible glycolysis gates (Hexokinase, PFK-1, Pyruvate kinase — 2024 Q31, 2025 Q47!).
              </>
            )}
          </div>

          {/* 10-Step Interactive Strip + Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#50686d] mb-3">
                Click Any of the 10 Glycolysis Steps (Terracotta = Irreversible / Bypassed!)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {GLYCO_STEPS.map((s) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setSelectedStep(s.step)}
                    className={`p-2.5 rounded-lg border text-left transition-all ${
                      selectedStep === s.step
                        ? 'ring-2 ring-[#16333a] bg-[#16333a] text-white border-[#16333a]'
                        : s.irreversible
                        ? 'bg-[#fbf0e1] border-[#d99b66] text-[#16333a] hover:bg-[#f7e2c6]'
                        : 'bg-[#fffefa] border-[#dcd5c5] text-[#16333a] hover:bg-[#ecf4f0]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span>Step {s.step}</span>
                      {s.irreversible ? (
                        <span className={selectedStep === s.step ? 'text-[#ffd4a8]' : 'text-[#b85828]'}>LOCKED</span>
                      ) : null}
                    </div>
                    <div className="text-xs font-bold mt-1 leading-tight truncate">{s.enzyme}</div>
                    <div className={`font-code text-[10px] mt-1 ${selectedStep === s.step ? 'text-[#c9ede3]' : 'text-[#50686d]'}`}>
                      {s.atpEffect}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">
                  Step {activeStep.step} · {activeStep.irreversible ? 'Irreversible Gate' : 'Reversible Step'}
                </span>
                <span className="font-code text-xs font-bold text-[#b85828]">ΔG°′ = {activeStep.deltaG}</span>
              </div>
              <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{activeStep.enzyme}</h4>
              <div className="font-code text-xs bg-[#faf7f0] border border-[#e5dfd0] rounded-lg p-2.5 text-[#16333a]">
                {activeStep.substrate} → {activeStep.product}
              </div>
              <p className="text-sm text-[#16333a] leading-relaxed">{activeStep.plainNote}</p>
              {activeStep.gluconeogenesisBypass ? (
                <div className="rounded-lg bg-[#eaf0f7] border border-[#b9cde2] p-3 text-xs text-[#16333a]">
                  <strong className="text-[#2d5986]">Gluconeogenesis Bypass (2024 Q31):</strong>{' '}
                  {activeStep.gluconeogenesisBypass}
                </div>
              ) : (
                <div className="rounded-lg bg-[#ecf4f0] p-2.5 text-xs text-[#126d5f]">
                  Reversible: Gluconeogenesis simply runs this same enzyme in reverse!
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'pdh' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setHormone('insulin')}
                className={`px-4 py-2 rounded-lg text-xs font-bold border ${
                  hormone === 'insulin'
                    ? 'bg-[#126d5f] text-white border-[#126d5f]'
                    : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Fed State: INSULIN High (2024 Q28)
              </button>
              <button
                type="button"
                onClick={() => setHormone('glucagon')}
                className={`px-4 py-2 rounded-lg text-xs font-bold border ${
                  hormone === 'glucagon'
                    ? 'bg-[#b85828] text-white border-[#b85828]'
                    : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
              >
                Fasting State: GLUCAGON High (2025 Q44)
              </button>
            </div>

            <svg viewBox="0 0 460 185" className="w-full h-auto" role="img" aria-label="PDH activation and inhibition switch">
              {/* Hormone box */}
              <rect x="16" y="56" width="106" height="66" rx="10" fill={hormone === 'insulin' ? '#ecf4f0' : '#fbe9e4'} stroke={hormone === 'insulin' ? '#126d5f' : '#b85828'} strokeWidth="2.2" />
              <text x="69" y="83" textAnchor="middle" fill={hormone === 'insulin' ? '#126d5f' : '#b85828'} fontSize="13" fontWeight="700">
                {hormone === 'insulin' ? 'INSULIN' : 'GLUCAGON'}
              </text>
              <text x="69" y="102" textAnchor="middle" fill="#50686d" fontSize="10">
                {hormone === 'insulin' ? '(After a meal)' : '(Fasting / low glucose)'}
              </text>

              {/* Arrow */}
              <line x1="124" y1="89" x2="176" y2="89" stroke="#16333a" strokeWidth="2.5" />
              <polygon points="176,83 188,89 176,95" fill="#16333a" />

              {/* PDH state */}
              <rect x="192" y="42" width="136" height="94" rx="12" fill={hormone === 'insulin' ? '#126d5f' : '#9b3a24'} />
              <text x="260" y="72" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
                {hormone === 'insulin' ? 'PDH (Active!)' : 'PDH–P (OFF!)'}
              </text>
              <text x="260" y="92" textAnchor="middle" fill="#ecf4f0" fontSize="10.5" fontWeight="600">
                {hormone === 'insulin' ? 'Dephosphorylated' : 'Phosphorylated'}
              </text>
              <text x="260" y="114" textAnchor="middle" fill="#ffd4a8" fontSize="9.5" fontWeight="700">
                {hormone === 'insulin' ? 'via PD Phosphatase' : 'via PD Kinase'}
              </text>

              {/* Output */}
              <line x1="330" y1="89" x2="358" y2="89" stroke={hormone === 'insulin' ? '#126d5f' : '#9b3a24'} strokeWidth="2.5" strokeDasharray={hormone === 'insulin' ? undefined : '4 4'} />
              <rect x="362" y="52" width="86" height="74" rx="10" fill="#fffefa" stroke="#dcd5c5" strokeWidth="2" />
              <text x="405" y="78" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
                {hormone === 'insulin' ? 'Pyruvate →' : 'Pyruvate'}
              </text>
              <text x="405" y="95" textAnchor="middle" fill={hormone === 'insulin' ? '#126d5f' : '#b85828'} fontSize="11" fontWeight="700">
                {hormone === 'insulin' ? 'Acetyl-CoA ↑' : 'SAVED for'}
              </text>
              <text x="405" y="111" textAnchor="middle" fill="#50686d" fontSize="9.5">
                {hormone === 'insulin' ? 'Feeds TCA!' : 'Gluconeogenesis'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#b85828]">Tested in BOTH 2024 Q28 &amp; 2025 Q44!</div>
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">
              {hormone === 'insulin' ? 'Insulin Turns PDH ON (Dephosphorylated)' : 'Glucagon Indirectly Turns PDH OFF (Phosphorylated)'}
            </h4>
            <p className="text-sm text-[#16333a] leading-relaxed">
              {hormone === 'insulin'
                ? 'After you eat, blood glucose is high so Insulin stimulates PD phosphatase to strip the phosphate off PDH. Active PDH burns pyruvate into Acetyl-CoA to enter the TCA cycle or make fat!'
                : 'When you are fasting, blood sugar is low. Glucagon raises fatty acid breakdown → high Acetyl-CoA & NADH activate PD kinase → PDH gets PHOSPHORYLATED and shuts OFF so precious pyruvate is saved to make new glucose for your brain!'}
            </p>
            <div className="rounded-lg bg-[#fbf0e1] p-3 text-xs text-[#16333a]">
              <strong>One-line rule:</strong> <strong>P</strong>hosphorylated PDH = <strong>P</strong>aused (OFF)!
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'vitamins' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#fffefa] rounded-xl border-2 border-[#b85828] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#b85828]">Fat-Soluble Vitamins</span>
              <span className="font-code text-sm font-bold px-2.5 py-0.5 rounded bg-[#fbf0e1] text-[#b85828]">A · D · E · K</span>
            </div>
            <ul className="text-sm text-[#16333a] space-y-1.5 list-disc list-inside">
              <li>Need <strong>bile salts &amp; micelles</strong> → packaged into <strong>chylomicrons</strong> → absorbed into the <strong>lymphatic system</strong> (2020 Q25).</li>
              <li><strong>Stored in liver &amp; fat tissue</strong> → deficiency develops slowly, but excess builds up!</li>
              <li><strong>HIGH Hypervitaminosis / Toxicity risk</strong> — especially <strong>Vitamin A</strong> (2024 Q19!).</li>
              <li><strong>Vitamin D₃ activation path:</strong> Skin (7-dehydrocholesterol + UVB) → Liver (25-OH) → Kidney (1,25-(OH)₂ calcitriol) for Ca²⁺ absorption &amp; bones.</li>
            </ul>
          </div>

          <div className="bg-[#fffefa] rounded-xl border-2 border-[#126d5f] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Water-Soluble Vitamins</span>
              <span className="font-code text-sm font-bold px-2.5 py-0.5 rounded bg-[#ecf4f0] text-[#126d5f]">B-Complex · C</span>
            </div>
            <ul className="text-sm text-[#16333a] space-y-1.5 list-disc list-inside">
              <li>Absorbed <strong>directly into the portal vein / blood</strong> from the small intestine (2023 Q32; exception: B12 in ileum).</li>
              <li><strong>Not stored</strong> (except Vitamin B12 in liver) → excess flushes out in <strong>urine</strong>!</li>
              <li>Toxicity is rare, so you must replenish them every few days; most B vitamins act as <strong>coenzymes</strong>.</li>
              <li><strong>Folate (Vitamin B9) spotlight (2025 Q42!):</strong> Essential for DNA synthesis — deficiency during pregnancy causes <strong>Neural Tube Defects (NTDs)</strong>!</li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
