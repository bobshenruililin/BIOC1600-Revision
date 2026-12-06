'use client';

import { useState } from 'react';
import { Printer, FileSpreadsheet, AlertTriangle, Sparkles } from 'lucide-react';
import { LatexMath } from '@/components/LatexMath';
import { VisualFormulaCard, FORMULA_BLUEPRINTS } from '@/components/VisualFormulaCard';

const FORMULAS: { topic: string; latex: string; note: string; ref: string; matchKey?: string }[] = [
  {
    topic: 'Protein Molarity Shortcut',
    latex: '\\frac{\\mu\\text{g/mL}}{\\text{kDa}} = \\mu\\text{M} \\qquad \\Big| \\qquad \\frac{\\text{ng/mL}}{\\text{kDa}} = \\text{nM}',
    note: 'Instant shortcut: µg/mL ÷ kDa = µM directly!',
    ref: '2025 Q2 · 2024 Q42 · 2022 Q40',
    matchKey: 'Molarity (M) =',
  },
  {
    topic: 'Stock Solution Mass',
    latex: '\\text{Mass (g)} = C\\,(\\text{mol/L}) \\times V\\,(\\text{L}) \\times \\text{MW}\\,(\\text{g/mol})',
    note: 'Check salt subscripts (MnCl₂ has 2 Cl)!',
    ref: '2023 Q21 · 2022 Q33',
    matchKey: 'Mass (g) = C',
  },
  {
    topic: 'Cell / Vesicle Molecules',
    latex: 'N = C \\times V_{\\text{L}} \\times 6.022 \\times 10^{23}, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3, \\quad 1\\,\\text{m}^3 = 1000\\,\\text{L}',
    note: 'Always halve diameter → radius r!',
    ref: '2025 Q4 · 2024 Q43 · 2023 Q25',
    matchKey: 'Sphere: V =',
  },
  {
    topic: 'Gibbs Free Energy',
    latex: '\\Delta G = \\Delta H - T\\Delta S \\qquad \\Longrightarrow \\qquad T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}',
    note: 'Match kJ & J (×1000) and always use Kelvin (T = °C + 273)!',
    ref: '2025 Q3, Q8 · 2024 Q47, Q50',
    matchKey: 'ΔG = ΔH − TΔS',
  },
  {
    topic: 'Equilibrium Constant',
    latex: '\\Delta G^{\\circ\\prime} = -RT\\ln K^{\\prime}_{\\text{eq}} \\qquad (RT_{298\\,\\text{K}} = 2.478\\,\\text{kJ/mol})',
    note: 'Every −5.7 kJ/mol at 25°C multiplies K′eq by 10×!',
    ref: '2025 Q6 · 2024 Q48',
    matchKey: 'ΔG°′ = −RT ln(K′_eq)',
  },
  {
    topic: 'ATP Reaction Coupling',
    latex: '\\Delta G^{\\circ\\prime}_{\\text{net}} = \\Delta G^{\\circ\\prime}_{\\text{uphill}} + \\Delta G^{\\circ\\prime}_{\\text{ATP}}',
    note: 'ATP→ADP+Pi = −30.5 kJ/mol · ATP→AMP+PPi = −32.2 kJ/mol',
    ref: '2023 Q24 · 2021 Q26',
    matchKey: 'ΔG°′_coupled',
  },
  {
    topic: 'Henderson–Hasselbalch',
    latex: '\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)',
    note: 'Best buffer: pKa within target pH ± 1. NaOH ↑[A⁻], HCl ↑[HA].',
    ref: '2025 Q5, Q9, Q10 · 2024 Q46',
    matchKey: 'pH = pKa + log',
  },
  {
    topic: 'Van’t Hoff Osmosis',
    latex: '\\Pi = i\\,c\\,R\\,T \\qquad\\quad \\text{Osmolarity} = \\sum (i \\cdot c)',
    note: 'Sucrose i = 1 · NaCl i = 2 · Water moves low Osm → high Osm!',
    ref: '2025 Q7',
    matchKey: 'Π = i',
  },
  {
    topic: 'Isoelectric Point (pI)',
    latex: '\\text{p}I = \\frac{\\text{p}K_{\\text{left}} + \\text{p}K_{\\text{right}}}{2}',
    note: 'Average ONLY the 2 pKa values sandwiching net charge 0!',
    ref: '2025 Q22 · 2024 Q11',
    matchKey: 'Acidic pI =',
  },
  {
    topic: 'Helix Geometry & H-Bonds',
    latex: '\\text{Turns}_{\\alpha} = \\frac{n}{3.6}, \\quad \\text{H-bonds}_{\\alpha} = n - 4, \\quad \\text{H-bonds}_{3_{10}} = n - 3',
    note: 'α-helix: i→i+4 (pitch 5.4 Å) · 3₁₀-helix: i→i+3!',
    ref: '2025 Q29 · 2024 Q3 · 2022 Q6',
    matchKey: 'Turns = n / 3.6',
  },
  {
    topic: 'Chargaff’s Rule',
    latex: '\\%\\text{A} = \\%\\text{T}, \\quad \\%\\text{G} = \\%\\text{C}, \\quad \\%\\text{A} + \\%\\text{G} = 50\\%',
    note: 'G≡C (3 H-bonds) + stacking drives higher melting temp Tₘ.',
    ref: '2025 Q27 · 2024 Q12',
    matchKey: 'dsDNA: %A = %T',
  },
  {
    topic: 'DNA Supercoiling',
    latex: 'Lk = Tw + Wr \\qquad \\left(Tw = \\frac{\\text{bp}}{10.5\\text{ or }10}\\right)',
    note: 'Lk CANNOT change unless topoisomerase cuts a DNA strand!',
    ref: '2023 Q13, Q15 · 2022 Q16',
    matchKey: 'Lk = Tw + Wr',
  },
  {
    topic: 'PCR Exponential Copies',
    latex: '\\text{Duplexes} = 2^n \\qquad\\quad \\text{Single Strands} = 2 \\times 2^n',
    note: 'Check carefully whether the question asks duplexes or strands!',
    ref: '2021 Q45 · 2020 Q30',
  },
  {
    topic: 'Glycolysis & Gluconeogenesis',
    latex: '\\text{Glycolysis: } \\text{Glc} \\longrightarrow 2\\,\\text{Pyr} + 2\\,\\text{ATP} + 2\\,\\text{NADH} \\quad | \\quad \\text{TCA (}\\times 1\\text{): } 3\\,\\text{NADH} + 1\\,\\text{FADH}_2 + 1\\,\\text{GTP} + 2\\,\\text{CO}_2',
    note: 'Gluconeogenesis net products = 1 Glc + 4 ADP + 2 GDP + 2 NAD⁺!',
    ref: '2025 Q45 · 2024 Q29, Q32',
    matchKey: 'Glucose + 2 NAD⁺',
  },
];

const TOP_TRAPS = [
  'Skeletal drug molar mass: Benzene unsubstituted corner = CH (1 H); cyclohexane corner = CH₂ (2 H). Nitrogen Rule: odd # of Ns → odd integer molar mass!',
  'ALWAYS convert °C → Kelvin (+273) and match kJ with J (×1000) before plugging into ΔG = ΔH − TΔS or ΔG°′ = −RT ln K′eq!',
  'Diameter vs. Radius: 200 nm diameter → r = 100 nm = 1×10⁻⁷ m! And 1 m³ = 1000 L (NOT 1 L)!',
  'Osmosis: 0.10 M NaCl = 0.20 Osm (2 ions) vs. 0.10 M sucrose = 0.10 Osm → water moves toward NaCl!',
  'Buffer ratio direction: Read whether the question asks for [A⁻]/[HA] OR [HA]/[A⁻] (2022 Q36 asked [H₂PO₄⁻]/[HPO₄²⁻]!).',
  'pI of 3-pKa amino acids: NEVER average all 3 pKa values! Acidic (Asp/Glu) → average low two; Basic (His/Lys/Arg) → average high two.',
  'Newman torsion angles: N–Cα = φ (2025 Q21); Cα–C′ = ψ (2024 Q4). Counterclockwise front→back = NEGATIVE (−)!',
  'Ramachandran plot: Glycine = MOST allowed area (fits left-handed helices); Proline = LEAST allowed area & α-helix breaker (loves Type I β-turn pos 2!).',
  'DNA/RNA polarity: tRNA anticodon 5′-CAU-3′ pairs antiparallel with mRNA codon 5′-AUG-3′ (Met) — NEVER read the anticodon straight in the codon table!',
  'DNA forms: B-DNA = C2′-endo (all anti); A-DNA & dsRNA = C3′-endo (all anti); Z-DNA = LEFT-handed with SYN purines hovering over the sugar!',
  'Cyclic sugar chiral centers: Cyclic ALDOhexose (glucose, mannose, galactose) = 5; Cyclic KETOhexose (fructose) = 4!',
  'Enantiomer vs. Epimer vs. Diastereomer: Enantiomer flips ALL chiral Cs (D-Fructose ↔ L-Fructose); Epimer flips ONLY ONE; Mannose vs. Galactose differ at TWO (C2 & C4) → Diastereomers!',
  'Reducing vs. Non-reducing: Maltose, Lactose, Cellobiose have a free C1–OH (REDUCING); Sucrose (1↔2) and Trehalose (1↔1) lock BOTH anomeric carbons (NON-REDUCING)!',
  'Fatty acid spelling trap: ARACHIDONIC acid (20:4 ω-6) = essential; ARACHIDIC acid (20:0 saturated) = NOT essential!',
  'Δ vs. ω numbering: Δ counts from –COOH (C1); ω counts from tail –CH₃. Remember: ω-number = total carbons − last Δ double bond (EPA 20:5 Δ5,8,11,14,17 → 20−17 = ω-3)!',
  'Glycolysis (3 unique: HK, PFK-1, PK) vs. Gluconeogenesis (4 unique: G6Pase, F1,6-BPase, Pyruvate carboxylase, PEPCK). Pyruvate kinase phosphorylates ADP (NOT pyruvate)!',
  'PDH Regulation: Phosphorylated = OFF (Glucagon/fasting indirectly inhibits); Dephosphorylated = ON (Insulin activates)!',
  'Gluconeogenesis NET PRODUCTS = 1 Glucose + 4 ADP + 2 GDP + 2 NAD⁺ (do NOT pick ATP/GTP/NADH — those are inputs!).',
  'Hypoxic lactate fermentation in human muscle & RBCs exists solely to regenerate cytosolic NAD⁺ for Step 6 (GAPDH) of glycolysis!',
  'Vitamins & Labs: Fat-soluble (A, D, E, K) → chylomicrons → lymph → stored → Vit A hypervitaminosis! Water-soluble (B, C) → portal vein → urine; Folate (B9) prevents NTDs! Indirect ELISA enzyme is on the SECONDARY antibody; Blocking prevents non-specific binding to wells!',
];

export default function ReferencePage() {
  const [expandedKey, setExpandedKey] = useState<string | null>('ΔG = ΔH − TΔS');

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] text-xs font-bold uppercase tracking-wider">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Typeset LaTeX · Printable Exam-Eve Master Sheet
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#16333a]">
            BIOC1600 Master Formula &amp; Visual Equation Sheet
          </h1>
          <p className="text-sm text-[#50686d] max-w-2xl leading-relaxed">
            Every equation properly typeset in textbook LaTeX — click <strong className="text-[#126d5f]">“Inspect Visual Breakdown”</strong> on any formula to decode every symbol with color-coded intuition diagrams!
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16333a] hover:bg-[#126d5f] text-white text-sm font-semibold transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* 1. Master Formula Cards (Typeset LaTeX + Interactive Visual Breakdown) */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#faf7f0] border-b border-[#dcd5c5] flex items-center justify-between gap-2">
          <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
            1. Essential Equations &amp; Visual Symbol Breakdowns
          </h2>
          <span className="text-xs text-[#50686d] hidden sm:inline">
            {FORMULA_BLUEPRINTS.length} interactive visual breakdowns included
          </span>
        </div>

        <div className="divide-y divide-[#efeadd]">
          {FORMULAS.map((item) => {
            const canExpand = Boolean(item.matchKey);
            const isOpen = canExpand && expandedKey === item.matchKey;
            return (
              <div key={item.topic} className="p-5 space-y-3 hover:bg-[#faf7f0]/40 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-editorial font-semibold text-lg text-[#16333a]">
                        {item.topic}
                      </span>
                      <span className="font-code text-[11px] px-2 py-0.5 rounded bg-[#f5f2ea] text-[#50686d]">
                        {item.ref}
                      </span>
                    </div>
                    <p className="text-xs text-[#50686d]">{item.note}</p>
                  </div>

                  {canExpand ? (
                    <button
                      type="button"
                      onClick={() => setExpandedKey(isOpen ? null : item.matchKey!)}
                      className={`no-print shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        isOpen
                          ? 'bg-[#126d5f] text-white border-[#126d5f]'
                          : 'bg-[#ecf4f0] text-[#126d5f] border-[#b8d8cc] hover:bg-[#dceee6]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isOpen ? 'Hide Visual Breakdown' : 'Inspect Visual Breakdown'}</span>
                    </button>
                  ) : null}
                </div>

                {/* Clean LaTeX display block */}
                <div className="rounded-xl bg-[#faf7f0] border border-[#e5dfd0] px-4 py-2.5 text-[#16333a]">
                  <LatexMath latex={item.latex} displayMode className="text-sm sm:text-base" />
                </div>

                {isOpen && item.matchKey ? (
                  <VisualFormulaCard rawFormula={item.matchKey} />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Metric Ladder & High-Yield Matrices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#16333a]">2. Metric Unit Ladder (No More 10³ Slips!)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {[
              ['milli (m)', '10^{-3}'],
              ['micro (µ)', '10^{-6}'],
              ['nano (n)', '10^{-9}'],
              ['pico (p)', '10^{-12}'],
              ['femto (f)', '10^{-15}'],
              ['atto (a)', '10^{-18}'],
              ['1 m³', '1000\\,\\text{L}'],
              ['1 fL', '10^{-15}\\,\\text{L}'],
              ['Avogadro N_A', '6.022 \\times 10^{23}'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                <div className="text-[#50686d] font-semibold">{k}</div>
                <div className="font-bold text-[#126d5f] text-sm mt-0.5">
                  <LatexMath latex={v} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#50686d] leading-relaxed">
            <strong className="text-[#16333a]">Handy logs:</strong>{' '}
            <LatexMath latex="\log_{10}(2) = 0.30,\;\log_{10}(1.5) = 0.18,\;\log_{10}(2.5) = 0.40,\;\ln(10) = 2.303" />
          </p>
        </section>

        <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#16333a]">3. Quick Bio-Lab Cheat Table (Labs 1 &amp; 3)</h2>
          <div className="space-y-2 text-xs text-[#16333a]">
            <div className="p-2.5 rounded-lg bg-[#edf3e9] border border-[#c3d6b9]">
              <strong>DNA Extraction:</strong> 1% SDS = lyses lipid membranes · Na⁺ = shields negative DNA backbone · Cold Ethanol = reduces DNA solubility → precipitation!
            </div>
            <div className="p-2.5 rounded-lg bg-[#eaf0f7] border border-[#c4d5e8]">
              <strong>PCR (ssDNA primers):</strong> 95°C Denature (break H-bonds) → 50–65°C Anneal (bind primers) → 72°C Extend (Taq DNA pol). Electrophoresis: DNA runs (−) → (+ anode); STRs/VNTRs vary in repeat copy number!
            </div>
            <div className="p-2.5 rounded-lg bg-[#fbf0e1] border border-[#e6c7a1]">
              <strong>ELISA:</strong> Blocking prevents non-specific Ab sticking to plastic. Indirect ELISA = Antigen coated → 1° Ab → <strong>Enzyme-linked 2° Ab</strong> (amplifies signal!) → Chromogen (TMB) → color! Sandwich ELISA coats <strong>unconjugated capture Ab</strong>!
            </div>
          </div>
        </section>
      </div>

      {/* 4. Top 20 HKU Exam Traps */}
      <section className="bg-[#fffefa] border border-[#dcd5c5] rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#b85828]" />
          <h2 className="font-editorial text-2xl font-semibold text-[#16333a]">
            4. Top 20 Recurring HKU BIOC1600 Exam Traps (2019–2025)
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#16333a]">
          {TOP_TRAPS.map((trap, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#faf7f0] border border-[#e5dfd0] leading-relaxed"
            >
              <span className="font-code text-xs font-bold w-6 h-6 rounded-md bg-[#b85828] text-white flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="text-xs sm:text-[13px]">{trap}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
