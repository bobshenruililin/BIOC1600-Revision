'use client';

import { useState, useCallback } from 'react';
import { Calculator, RefreshCw, Lightbulb, CheckCircle2, XCircle, Flame } from 'lucide-react';
import { useStudyProgress } from '@/hooks/useStudyProgress';
import { VisualFormulaCard } from '@/components/VisualFormulaCard';

const CATEGORY_FORMULA_KEY: Record<Exclude<DrillCategory, 'all'>, string> = {
  'protein-conc': 'Molarity (M) =',
  'stock-salt': 'Mass (g) = C',
  'cell-molecules': 'Sphere: V =',
  'gibbs-teq': 'ΔG = ΔH − TΔS',
  'keq-coupling': 'ΔG°′ = −RT ln(K′_eq)',
  'buffer-perturb': 'pH = pKa + log',
  'aa-pi': 'Acidic pI =',
  'helix-dna': 'Turns = n / 3.6',
};

type DrillCategory =
  | 'all'
  | 'protein-conc'
  | 'stock-salt'
  | 'cell-molecules'
  | 'gibbs-teq'
  | 'keq-coupling'
  | 'buffer-perturb'
  | 'aa-pi'
  | 'helix-dna';

interface DrillProblem {
  category: Exclude<DrillCategory, 'all'>;
  badge: string;
  examRef: string;
  prompt: string;
  unitLabel: string;
  answer: number;
  tolerance: number; // relative or absolute tolerance
  displayAnswer: string;
  hint: string;
  steps: string[];
}

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateDrill(cat: DrillCategory): DrillProblem {
  const cats: Exclude<DrillCategory, 'all'>[] = [
    'protein-conc',
    'stock-salt',
    'cell-molecules',
    'gibbs-teq',
    'keq-coupling',
    'buffer-perturb',
    'aa-pi',
    'helix-dna',
  ];
  const picked = cat === 'all' ? randChoice(cats) : cat;

  switch (picked) {
    case 'protein-conc': {
      const ugPerMl = randChoice([100, 150, 200, 250, 300, 400, 500]);
      const kDa = randChoice([16.32, 24.5, 34.93, 43.57, 50.0, 66.5]);
      const ans = Number((ugPerMl / kDa).toFixed(2));
      return {
        category: 'protein-conc',
        badge: 'Protein Concentration',
        examRef: '2025 Q2 · 2024 Q42 · 2023 Q23',
        prompt: `A purified enzyme sample is labelled ${ugPerMl} µg/mL and has a molecular weight of ${kDa} kDa. What is its molar concentration in µM?`,
        unitLabel: 'µM',
        answer: ans,
        tolerance: Math.max(0.15, ans * 0.03),
        displayAnswer: `${ans} µM`,
        hint: 'Fast exam shortcut: (µg/mL) ÷ kDa = µM directly! Or convert to g/L and divide by g/mol.',
        steps: [
          `Convert mass concentration to g/L: ${ugPerMl} µg/mL = ${(ugPerMl / 1000).toFixed(3)} g/L.`,
          `Molecular weight = ${kDa} kDa = ${(kDa * 1000).toFixed(0)} g/mol.`,
          `Molarity = ${(ugPerMl / 1000).toFixed(3)} / ${(kDa * 1000).toFixed(0)} = ${(ans * 1e-6).toExponential(3)} M = ${ans} µM!`,
        ],
      };
    }

    case 'stock-salt': {
      const salts = [
        { name: 'MnCl₂', mw: 125.8 },
        { name: 'MgCl₂', mw: 95.2 },
        { name: 'NaCl', mw: 58.44 },
        { name: 'Melamine (C₃H₆N₆)', mw: 126.0 },
      ];
      const salt = randChoice(salts);
      const volMl = randChoice([100, 250, 500, 1000]);
      const concMm = randChoice([20, 50, 100, 200]);
      const moles = (volMl / 1000) * (concMm / 1000);
      const ans = Number((moles * salt.mw).toFixed(2));
      return {
        category: 'stock-salt',
        badge: 'Stock Solution Prep',
        examRef: '2023 Q21 · 2022 Q33 · 2019 Q36',
        prompt: `You need to prepare ${volMl} mL of a ${concMm} mM stock solution of ${salt.name} (MW = ${salt.mw} g/mol). How many GRAMS must you weigh out?`,
        unitLabel: 'g',
        answer: ans,
        tolerance: Math.max(0.08, ans * 0.03),
        displayAnswer: `${ans} g`,
        hint: 'Mass (g) = Volume (L) × Molarity (mol/L) × MW (g/mol). Watch mL → L and mM → M!',
        steps: [
          `Convert volume & molarity: ${volMl} mL = ${(volMl / 1000).toFixed(2)} L; ${concMm} mM = ${(concMm / 1000).toFixed(3)} mol/L.`,
          `Moles needed = ${(volMl / 1000).toFixed(2)} × ${(concMm / 1000).toFixed(3)} = ${moles.toFixed(4)} mol.`,
          `Mass = ${moles.toFixed(4)} mol × ${salt.mw} g/mol = ${ans} g!`,
        ],
      };
    }

    case 'cell-molecules': {
      const diamNm = randChoice([100, 200, 300, 400]);
      const concUm = randChoice([2, 5, 10, 20, 40]);
      const rM = (diamNm / 2) * 1e-9;
      const volL = (4 / 3) * Math.PI * Math.pow(rM, 3) * 1000;
      const ans = Number((concUm * 1e-6 * volL * 6.022e23).toFixed(1));
      return {
        category: 'cell-molecules',
        badge: 'Cell / Vesicle Molecules',
        examRef: '2025 Q4 · 2024 Q43 · 2023 Q25',
        prompt: `A spherical vesicle has a DIAMETER of ${diamNm} nm and contains a protein at ${concUm} µM. Approximately how many molecules of this protein are inside ONE vesicle? (N_A = 6.022 × 10²³)`,
        unitLabel: 'molecules',
        answer: ans,
        tolerance: Math.max(0.8, ans * 0.06),
        displayAnswer: `${ans} molecules`,
        hint: 'Divide diameter by 2 to get radius r! Compute V = (4/3)πr³ in m³, then multiply by 1000 to get Liters!',
        steps: [
          `Radius r = ${diamNm / 2} nm = ${rM.toExponential(1)} m.`,
          `Sphere volume V = (4/3)πr³ × 1000 L/m³ = ${volL.toExponential(3)} L.`,
          `Moles = (${concUm} × 10⁻⁶ mol/L) × ${volL.toExponential(3)} L = ${(concUm * 1e-6 * volL).toExponential(3)} mol.`,
          `Molecules = moles × 6.022 × 10²³ = ${ans} molecules!`,
        ],
      };
    }

    case 'gibbs-teq': {
      const dHKj = randChoice([-30, -45, -60, 24, 34, 48]);
      const dSJ = dHKj < 0 ? randChoice([-100, -150, -200]) : randChoice([80, 90, 120, 160]);
      const tempK = (dHKj * 1000) / dSJ;
      const tempC = Number((tempK - 273).toFixed(1));
      return {
        category: 'gibbs-teq',
        badge: 'Gibbs Equilibrium T',
        examRef: '2025 Q3 · 2024 Q47 · 2023 Q18',
        prompt: `A biochemical process has ΔH = ${dHKj > 0 ? `+${dHKj}` : dHKj} kJ/mol and ΔS = ${dSJ > 0 ? `+${dSJ}` : dSJ} J/(mol·K). At what temperature in °C is this process at equilibrium (ΔG = 0)? (Use 0°C = 273 K)`,
        unitLabel: '°C',
        answer: tempC,
        tolerance: 1.5,
        displayAnswer: `${tempC} °C (${tempK.toFixed(1)} K)`,
        hint: 'Set ΔG = 0 → T(K) = ΔH / ΔS. Convert kJ → J FIRST (×1000), then subtract 273 to get °C!',
        steps: [
          `Match units first: ΔH = ${dHKj * 1000} J/mol; ΔS = ${dSJ} J/(mol·K).`,
          `Equilibrium Kelvin temperature T = (${dHKj * 1000}) / (${dSJ}) = ${tempK.toFixed(1)} K.`,
          `Convert to Celsius: ${tempK.toFixed(1)} − 273 = ${tempC} °C!`,
        ],
      };
    }

    case 'keq-coupling': {
      const ratio = randChoice([0.01, 0.05, 0.2, 5, 10, 19, 50]);
      const dg = Number(((-8.315 * 298 * Math.log(ratio)) / 1000).toFixed(2));
      return {
        category: 'keq-coupling',
        badge: 'ΔG°′ & Equilibrium K′eq',
        examRef: '2025 Q6 · 2024 Q48 · 2023 Q24',
        prompt: `At 25°C (298 K), an isomerization S ⇌ P reaches equilibrium with K′eq = [P]/[S] = ${ratio}. Calculate ΔG°′ in kJ/mol (R = 8.315 J mol⁻¹ K⁻¹). Include the + or − sign!`,
        unitLabel: 'kJ/mol',
        answer: dg,
        tolerance: 0.25,
        displayAnswer: `${dg > 0 ? '+' : ''}${dg} kJ/mol`,
        hint: 'Use ΔG°′ = −RT ln(K′eq) with T = 298 K (NEVER 25!), then divide by 1000 for kJ/mol.',
        steps: [
          `RT at 298 K = (8.315 × 298) / 1000 = 2.478 kJ/mol.`,
          `ln(${ratio}) = ${Math.log(ratio).toFixed(3)}.`,
          `ΔG°′ = −2.478 × (${Math.log(ratio).toFixed(3)}) = ${dg > 0 ? '+' : ''}${dg} kJ/mol!`,
        ],
      };
    }

    case 'buffer-perturb': {
      const pKa = randChoice([4.76, 6.0, 7.21]);
      const name = pKa === 4.76 ? 'acetate' : pKa === 6.0 ? 'histidine' : 'phosphate';
      const addBase = Math.random() > 0.5;
      const deltaM = randChoice([0.01, 0.02, 0.03, 0.04]);
      const baseAfter = addBase ? 0.1 + deltaM : 0.1 - deltaM;
      const acidAfter = addBase ? 0.1 - deltaM : 0.1 + deltaM;
      const ans = Number((pKa + Math.log10(baseAfter / acidAfter)).toFixed(2));
      return {
        category: 'buffer-perturb',
        badge: 'Buffer Perturbation',
        examRef: '2025 Q5 & Q9 · 2024 Q46',
        prompt: `You start with a ${name} buffer (pKa = ${pKa.toFixed(2)}) containing 0.10 M HA and 0.10 M A⁻. You add ${(deltaM * 1000).toFixed(0)} mM of strong ${addBase ? 'base (NaOH)' : 'acid (HCl)'}. What is the new pH?`,
        unitLabel: 'pH',
        answer: ans,
        tolerance: 0.04,
        displayAnswer: `pH ${ans}`,
        hint: addBase
          ? 'Adding strong base (OH⁻) converts HA into A⁻: [A⁻] goes UP and [HA] goes DOWN!'
          : 'Adding strong acid (H⁺) converts A⁻ into HA: [A⁻] goes DOWN and [HA] goes UP!',
        steps: [
          `Convert ${(deltaM * 1000).toFixed(0)} mM = ${deltaM.toFixed(2)} M perturbation.`,
          `New [A⁻] = ${baseAfter.toFixed(2)} M; New [HA] = ${acidAfter.toFixed(2)} M.`,
          `pH = ${pKa.toFixed(2)} + log(${baseAfter.toFixed(2)} / ${acidAfter.toFixed(2)}) = ${pKa.toFixed(2)} + (${Math.log10(baseAfter / acidAfter).toFixed(3)}) = ${ans}!`,
        ],
      };
    }

    case 'aa-pi': {
      const aas = [
        { name: 'Aspartic acid (acidic)', pk1: 1.88, pkR: 3.65, pk2: 9.6, pi: 2.77, pair: 'pK₁ and pK_R' },
        { name: 'Glutamic acid (acidic)', pk1: 2.19, pkR: 4.25, pk2: 9.67, pi: 3.22, pair: 'pK₁ and pK_R' },
        { name: 'Histidine (basic)', pk1: 1.82, pkR: 6.0, pk2: 9.17, pi: 7.59, pair: 'pK_R and pK₂' },
        { name: 'Lysine (basic)', pk1: 2.18, pkR: 10.53, pk2: 8.95, pi: 9.74, pair: 'pK₂ and pK_R' },
        { name: 'Alanine (neutral)', pk1: 2.34, pkR: null, pk2: 9.69, pi: 6.02, pair: 'pK₁ and pK₂' },
      ];
      const aa = randChoice(aas);
      return {
        category: 'aa-pi',
        badge: 'Amino Acid pI',
        examRef: '2025 Q22 · 2024 Q11 · 2023 Q10',
        prompt: `Calculate the isoelectric point (pI) of ${aa.name} given pK₁ = ${aa.pk1}, pK₂ = ${aa.pk2}${aa.pkR ? `, and pK_R = ${aa.pkR}` : ''}.`,
        unitLabel: 'pI',
        answer: aa.pi,
        tolerance: 0.05,
        displayAnswer: `pI = ${aa.pi}`,
        hint: 'NEVER average all 3 pKa values! Average ONLY the two pKa values that sandwich the neutral (net charge = 0) species.',
        steps: [
          `Identify the two pKa values straddling the neutral zwitterion: ${aa.pair}.`,
          `Average them: pI = ${aa.pi}!`,
        ],
      };
    }

    case 'helix-dna': {
      const mode = randChoice(['alpha', '310', 'chargaff', 'lk'] as const);
      if (mode === 'alpha') {
        const n = randChoice([8, 12, 15, 18, 22]);
        return {
          category: 'helix-dna',
          badge: 'α-Helix H-Bonds',
          examRef: '2022 Q6 · 2025 Q29',
          prompt: `How many intra-chain backbone hydrogen bonds can form inside a classic α-helix of ${n} amino acids?`,
          unitLabel: 'H-bonds',
          answer: n - 4,
          tolerance: 0.01,
          displayAnswer: `${n - 4} H-bonds`,
          hint: 'An α-helix pairs residue i with i + 4 → total H-bonds = n − 4!',
          steps: [`Formula for α-helix: n − 4 = ${n} − 4 = ${n - 4} hydrogen bonds.`],
        };
      }
      if (mode === '310') {
        const n = randChoice([7, 9, 11, 14]);
        return {
          category: 'helix-dna',
          badge: '3₁₀-Helix H-Bonds',
          examRef: '2025 Q29',
          prompt: `How many intra-chain backbone hydrogen bonds can form inside a 3₁₀-helix of ${n} amino acids?`,
          unitLabel: 'H-bonds',
          answer: n - 3,
          tolerance: 0.01,
          displayAnswer: `${n - 3} H-bonds`,
          hint: 'A 3₁₀-helix pairs residue i with i + 3 → total H-bonds = n − 3!',
          steps: [`Formula for 3₁₀-helix: n − 3 = ${n} − 3 = ${n - 3} hydrogen bonds.`],
        };
      }
      if (mode === 'chargaff') {
        const pctT = randChoice([14, 18, 22, 27, 30, 34]);
        const pctG = 50 - pctT;
        return {
          category: 'helix-dna',
          badge: 'Chargaff’s Rule',
          examRef: '2025 Q27 · 2024 Q12',
          prompt: `A double-stranded DNA genome contains ${pctT}% thymine. What percentage of the genome is guanine (%G)?`,
          unitLabel: '%',
          answer: pctG,
          tolerance: 0.1,
          displayAnswer: `${pctG}%`,
          hint: 'Fast rule: %T + %G = 50% always in dsDNA!',
          steps: [
            `%A = %T = ${pctT}% → %A + %T = ${2 * pctT}%.`,
            `%G = (100% − ${2 * pctT}%) / 2 = ${pctG}%!`,
          ],
        };
      }
      const turns = randChoice([200, 300, 400, 500]);
      const wr = randChoice([-25, -20, -15, -10]);
      const lk = turns + wr;
      return {
        category: 'helix-dna',
        badge: 'DNA Supercoiling',
        examRef: '2023 Q15 · 2022 Q16',
        prompt: `A closed circular B-DNA of ${turns * 10} bp (10 bp/turn) has a linking number Lk = ${lk}. What is its writhe (Wr, include the − sign)?`,
        unitLabel: 'turns',
        answer: wr,
        tolerance: 0.01,
        displayAnswer: `${wr} superhelical turns`,
        hint: 'Use Lk = Tw + Wr, where Tw = bp / (bp per turn)!',
        steps: [
          `Relaxed Twist Tw = ${turns * 10} / 10 = ${turns}.`,
          `Wr = Lk − Tw = ${lk} − ${turns} = ${wr} (negative supercoils)!`,
        ],
      };
    }
  }
}

const CAT_LABELS: { id: DrillCategory; label: string }[] = [
  { id: 'all', label: 'All 8 Exam Math Types (Mixed)' },
  { id: 'protein-conc', label: 'µg/mL & kDa → µM' },
  { id: 'stock-salt', label: 'Stock Salt Mass (g)' },
  { id: 'cell-molecules', label: 'Vesicle Molecule Count' },
  { id: 'gibbs-teq', label: 'ΔG = 0 Equilibrium T' },
  { id: 'keq-coupling', label: 'ΔG°′ = −RT ln K′eq' },
  { id: 'buffer-perturb', label: 'Buffer + HCl / NaOH' },
  { id: 'aa-pi', label: 'Amino Acid pI' },
  { id: 'helix-dna', label: 'Helix H-Bonds / Chargaff / Lk' },
];

const INITIAL_DRILL: DrillProblem = {
  category: 'protein-conc',
  badge: 'Protein Concentration',
  examRef: '2025 Q2 · 2024 Q42 · 2023 Q23',
  prompt:
    'A purified enzyme sample is labelled 200 µg/mL and has a molecular weight of 16.32 kDa. What is its molar concentration in µM?',
  unitLabel: 'µM',
  answer: 12.25,
  tolerance: 0.2,
  displayAnswer: '12.25 µM',
  hint: 'Fast exam shortcut: (µg/mL) ÷ kDa = µM directly! Or convert to g/L and divide by g/mol.',
  steps: [
    'Convert mass concentration to g/L: 200 µg/mL = 0.200 g/L.',
    'Molecular weight = 16.32 kDa = 16,320 g/mol.',
    'Molarity = 0.200 / 16,320 = 1.225 × 10⁻⁵ M = 12.25 µM!',
  ],
};

export default function DrillsPage() {
  const [category, setCategory] = useState<DrillCategory>('all');
  const [drill, setDrill] = useState<DrillProblem>(INITIAL_DRILL);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const { progress, hydrated, recordDrill } = useStudyProgress();

  const nextProblem = useCallback(
    (newCat?: DrillCategory) => {
      const target = newCat ?? category;
      setDrill(generateDrill(target));
      setInputVal('');
      setShowHint(false);
      setResult('idle');
    },
    [category]
  );

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (result !== 'idle') return;
    const parsed = parseFloat(inputVal.trim());
    if (Number.isNaN(parsed)) return;
    const isOk = Math.abs(parsed - drill.answer) <= drill.tolerance;
    setResult(isOk ? 'correct' : 'wrong');
    recordDrill(isOk);
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Infinite Randomized Exam Math Trainer
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
            BIOC1600 Calculation Drills
          </h1>
          <p className="text-sm text-[#50686d] max-w-xl leading-relaxed">
            Every year ~12–15 exam marks come from predictable calculations with unit traps (kJ vs J, °C vs K, diameter vs radius, µg/mL vs ng/mL). Drill fresh numbers until they feel automatic!
          </p>
        </div>

        <div className="flex gap-3 shrink-0">
          <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] px-4 py-3 text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#b85828] flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Streak
            </div>
            <div className="font-code text-2xl font-bold text-[#16333a]">
              {hydrated ? progress.drillStreak : 0}
            </div>
          </div>
          <div className="rounded-xl bg-[#ecf4f0] border border-[#b8d8cc] px-4 py-3 text-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">Solved</div>
            <div className="font-code text-2xl font-bold text-[#16333a]">
              {hydrated ? progress.drillsSolved : 0}
            </div>
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-1.5">
        {CAT_LABELS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCategory(c.id);
              nextProblem(c.id);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              category === c.id
                ? 'bg-[#16333a] text-white border-[#16333a]'
                : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#ecf4f0]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Active Drill Card */}
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#126d5f] text-white">
              {drill.badge}
            </span>
            <span className="font-code text-xs text-[#50686d]">Modeled on {drill.examRef}</span>
          </div>
          <button
            type="button"
            onClick={() => nextProblem()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#dcd5c5] bg-[#faf7f0] text-[#16333a] hover:bg-[#ecf4f0]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Numbers</span>
          </button>
        </div>

        <p className="text-lg font-medium text-[#16333a] leading-relaxed">{drill.prompt}</p>

        <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              inputMode="decimal"
              value={inputVal}
              disabled={result !== 'idle'}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={`Enter number (e.g. ${drill.answer < 0 ? '-7.30' : '12.25'})`}
              className="w-full px-4 py-3 pr-24 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] font-code text-base text-[#16333a] focus:outline-none focus:ring-2 focus:ring-[#126d5f]"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-code text-sm font-bold text-[#50686d]">
              {drill.unitLabel}
            </span>
          </div>
          {result === 'idle' ? (
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#126d5f] hover:bg-[#0f5b4f] text-white text-sm font-bold transition-colors"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={() => nextProblem()}
              className="px-6 py-3 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-bold transition-colors"
            >
              Next Problem →
            </button>
          )}
        </form>

        {result === 'idle' ? (
          <div>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b85828] hover:underline"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{showHint ? 'Hide Formula Hint' : 'Stuck? Show Formula Hint'}</span>
            </button>
            {showHint ? (
              <div className="mt-3 space-y-2">
                <div className="rounded-xl bg-[#fbf0e1] border border-[#e6c7a1] p-3.5 text-sm text-[#16333a]">
                  {drill.hint}
                </div>
                <VisualFormulaCard rawFormula={CATEGORY_FORMULA_KEY[drill.category]} />
              </div>
            ) : null}
          </div>
        ) : (
          <div
            className={`rounded-xl border p-5 space-y-3 ${
              result === 'correct'
                ? 'bg-[#ecf4f0]/80 border-[#126d5f]/50'
                : 'bg-[#fbe9e4]/80 border-[#b85828]/50'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {result === 'correct' ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#126d5f]" />
                  <span className="text-[#126d5f]">
                    Correct! Exact answer: {drill.displayAnswer}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-[#b85828]" />
                  <span className="text-[#9b3a24]">
                    Not quite (you entered {inputVal}). Verified answer: {drill.displayAnswer}
                  </span>
                </>
              )}
            </div>
            <ol className="space-y-1.5 text-sm text-[#16333a] list-decimal list-inside">
              {drill.steps.map((st, idx) => (
                <li key={idx} className="leading-relaxed">
                  {st}
                </li>
              ))}
            </ol>
            <VisualFormulaCard rawFormula={CATEGORY_FORMULA_KEY[drill.category]} />
          </div>
        )}
      </div>
    </div>
  );
}
