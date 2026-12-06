'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { LatexMath } from './LatexMath';

export interface EquationPart {
  symbolLatex: string;
  label: string;
  meaning: string;
  unitOrTrap?: string;
  color: string;
}

export interface VisualFormulaBlueprint {
  id: string;
  matchKey: string;
  title: string;
  latex: string;
  plainReadAloud: string;
  parts: EquationPart[];
  visualAid?:
    | 'gibbs-quadrants'
    | 'keq-ruler'
    | 'hh-seesaw'
    | 'unit-domino'
    | 'sphere-pipeline'
    | 'osmosis-i'
    | 'pi-sandwich'
    | 'coupling-bars'
    | 'backbone-angles'
    | 'helix-hbonds'
    | 'supercoiling'
    | 'energy-tally-glyco'
    | 'energy-tally-tca'
    | 'energy-tally-gng';
}

export const FORMULA_BLUEPRINTS: VisualFormulaBlueprint[] = [
  {
    id: 'avogadro-count',
    matchKey: '6.022 × 10²³',
    title: 'Counting Molecules Inside a Cell or Solution',
    latex:
      '\\color{#126d5f}{N} = \\color{#2d5986}{C} \\times \\color{#b85828}{V_{\\text{L}}} \\times \\color{#4a6b39}{6.022 \\times 10^{23}}',
    plainReadAloud: 'Number of molecules = Molarity (mol/L) × Volume in Liters × Avogadro’s number.',
    parts: [
      { symbolLatex: 'N', label: 'Molecule count', meaning: 'Exact number of individual molecules.', unitOrTrap: 'Dimensionless count', color: '#126d5f' },
      { symbolLatex: 'C', label: 'Molarity', meaning: 'Concentration in moles per liter (M).', unitOrTrap: 'Convert µM (10⁻⁶), nM (10⁻⁹), pM (10⁻¹²) to M first!', color: '#2d5986' },
      { symbolLatex: 'V_{\\text{L}}', label: 'Volume in Liters', meaning: 'Total volume of the cell, vesicle, or drink.', unitOrTrap: '1 fL = 10⁻¹⁵ L · 1 m³ = 1000 L!', color: '#b85828' },
      { symbolLatex: 'N_A', label: 'Avogadro’s number', meaning: '6.022 × 10²³ molecules per mole.', color: '#4a6b39' },
    ],
  },
  {
    id: 'cell-volumes',
    matchKey: 'Sphere: V =',
    title: 'Cell & Vesicle Volume Formulas (Convert to Liters!)',
    latex:
      '1\\,\\text{fL} = 10^{-15}\\,\\text{L} \\qquad V_{\\text{sphere}} = \\color{#126d5f}{\\frac{4}{3}\\pi r^3} \\qquad V_{\\text{cylinder}} = \\color{#2d5986}{\\pi r^2 h}',
    plainReadAloud: 'Always halve the diameter to get radius r, compute volume in m³, then multiply by 1,000 to convert m³ → Liters.',
    parts: [
      { symbolLatex: 'r', label: 'Radius (NOT diameter!)', meaning: 'Half of the given cell/vesicle diameter.', unitOrTrap: '200 nm diameter → r = 100 nm = 1×10⁻⁷ m!', color: '#b85828' },
      { symbolLatex: '1\\,\\text{m}^3 = 1000\\,\\text{L}', label: 'Volume conversion', meaning: 'Multiply cubic meters by 10³ to get Liters.', unitOrTrap: 'Forgetting ×1000 makes your answer 1000× too small!', color: '#126d5f' },
      { symbolLatex: '1\\,\\text{fL}', label: 'Femtoliter', meaning: 'Approximate volume of one E. coli bacterium (10⁻¹⁵ L).', color: '#2d5986' },
    ],
    visualAid: 'sphere-pipeline',
  },
  {
    id: 'protein-molarity',
    matchKey: 'Molarity (M) =',
    title: 'Protein Mass Concentration → Molarity',
    latex:
      '\\color{#126d5f}{M} = \\frac{\\color{#2d5986}{\\text{mass conc. (g/L)}}}{\\color{#b85828}{\\text{MW (g/mol)}}} \\quad\\Longleftrightarrow\\quad \\frac{\\mu\\text{g/mL}}{\\text{kDa}} = \\color{#126d5f}{\\mu\\text{M}}',
    plainReadAloud: 'Divide mass concentration (g/L) by molecular weight (Da = g/mol). Exam shortcut: µg/mL divided by kDa gives µM directly!',
    parts: [
      { symbolLatex: '\\mu\\text{g/mL}', label: 'Protein label', meaning: 'Micrograms per milliliter (= mg/L = 10⁻³ g/L).', unitOrTrap: 'If label says ng/mL, dividing by kDa gives nM!', color: '#2d5986' },
      { symbolLatex: '\\text{kDa}', label: 'Kilodaltons', meaning: '1 kDa = 1,000 Da = 1,000 g/mol.', color: '#b85828' },
      { symbolLatex: '\\mu\\text{M}', label: 'Micromolar', meaning: '10⁻⁶ mol/L — the usual protein concentration range.', color: '#126d5f' },
    ],
    visualAid: 'unit-domino',
  },
  {
    id: 'stock-mass',
    matchKey: 'Mass (g) = C',
    title: 'Weighing Out a Solid for a Molar Stock Solution',
    latex:
      '\\color{#126d5f}{\\text{Mass (g)}} = \\color{#2d5986}{C\\,(\\text{mol/L})} \\times \\color{#b85828}{V\\,(\\text{L})} \\times \\color{#4a6b39}{\\text{MW}\\,(\\text{g/mol})}',
    plainReadAloud: 'Multiply target molarity (in M) × final volume (in L) to get moles needed, then multiply by molar mass (g/mol) to get grams.',
    parts: [
      { symbolLatex: 'C', label: 'Target Molarity', meaning: 'Convert mM → M by dividing by 1,000.', color: '#2d5986' },
      { symbolLatex: 'V', label: 'Volume in Liters', meaning: 'Convert mL → L by dividing by 1,000.', color: '#b85828' },
      { symbolLatex: '\\text{MW}', label: 'Formula Weight', meaning: 'Check subscripts carefully! MnCl₂ has TWO Cl atoms!', color: '#4a6b39' },
    ],
  },
  {
    id: 'gibbs-master',
    matchKey: 'ΔG = ΔH − TΔS',
    title: 'Gibbs Free Energy & Equilibrium Crossover Temperature',
    latex:
      '\\color{#126d5f}{\\Delta G} = \\color{#b85828}{\\Delta H} - \\color{#2d5986}{T}\\color{#4a6b39}{\\Delta S} \\qquad\\Longrightarrow\\qquad T_{\\text{eq}} = \\frac{\\color{#b85828}{\\Delta H}}{\\color{#4a6b39}{\\Delta S}}',
    plainReadAloud: 'Free energy change equals heat change (ΔH) minus temperature (in Kelvin!) times disorder change (ΔS).',
    parts: [
      { symbolLatex: '\\Delta G', label: 'Spontaneity Verdict', meaning: '< 0 = Exergonic (spontaneous); > 0 = Endergonic (uphill); = 0 = Equilibrium.', color: '#126d5f' },
      { symbolLatex: '\\Delta H', label: 'Enthalpy (Heat)', meaning: '< 0 = Exothermic (releases heat); > 0 = Endothermic (absorbs heat).', unitOrTrap: 'Usually given in kJ/mol — multiply by 1000 to match J!', color: '#b85828' },
      { symbolLatex: 'T', label: 'Absolute Temp', meaning: 'Always in Kelvin: T(K) = °C + 273.15.', unitOrTrap: '25°C = 298 K · 37°C = 310 K!', color: '#2d5986' },
      { symbolLatex: '\\Delta S', label: 'Entropy (Disorder)', meaning: '> 0 = More disorder; < 0 = More ordered.', unitOrTrap: 'Usually given in J/(mol·K) — divide by 1000 to match kJ!', color: '#4a6b39' },
    ],
    visualAid: 'gibbs-quadrants',
  },
  {
    id: 'atp-coupling',
    matchKey: 'ΔG°′_coupled',
    title: 'Thermodynamic Coupling (Additive Free Energies)',
    latex:
      '\\color{#126d5f}{\\Delta G^{\\circ\\prime}_{\\text{coupled}}} = \\color{#b85828}{\\Delta G^{\\circ\\prime}_{\\text{uphill}}} + \\color{#2d5986}{\\Delta G^{\\circ\\prime}_{\\text{ATP}}}',
    plainReadAloud: 'Because ΔG is a state function, coupled reactions simply ADD their ΔG values — ATP’s big −30.5 or −32.2 kJ/mol pulls an uphill step downhill!',
    parts: [
      { symbolLatex: '\\Delta G^{\\circ\\prime}_{\\text{uphill}}', label: 'Biosynthesis step', meaning: 'Unfavorable (+ΔG) reaction you want to drive forward.', color: '#b85828' },
      { symbolLatex: '\\Delta G^{\\circ\\prime}_{\\text{ATP}}', label: 'ATP hydrolysis', meaning: 'ATP → ADP + Pi (−30.5 kJ/mol) or ATP → AMP + PPi (−32.2 kJ/mol).', color: '#2d5986' },
      { symbolLatex: '\\Delta G^{\\circ\\prime}_{\\text{coupled}}', label: 'Net result', meaning: 'As long as the sum is negative (< 0), the coupled reaction runs spontaneously!', color: '#126d5f' },
    ],
    visualAid: 'coupling-bars',
  },
  {
    id: 'dg-keq',
    matchKey: 'ΔG°′ = −RT ln(K′_eq)',
    title: 'Linking Standard Free Energy to Equilibrium Ratio',
    latex:
      '\\color{#126d5f}{\\Delta G^{\\circ\\prime}} = -\\color{#2d5986}{R T}\\,\\ln\\!\\left(\\color{#b85828}{K^{\\prime}_{\\text{eq}}}\\right) \\qquad\\Longleftrightarrow\\qquad \\color{#b85828}{K^{\\prime}_{\\text{eq}}} = e^{-\\Delta G^{\\circ\\prime}/(RT)}',
    plainReadAloud: 'At 25°C (298 K), RT = 2.478 kJ/mol. Every −5.7 kJ/mol makes products 10× more abundant than reactants at equilibrium!',
    parts: [
      { symbolLatex: '\\Delta G^{\\circ\\prime}', label: 'Standard Free Energy', meaning: 'Negative when products dominate (K′eq > 1); positive when reactants dominate (K′eq < 1).', unitOrTrap: 'Watch the minus sign!', color: '#126d5f' },
      { symbolLatex: 'RT', label: 'Thermal Energy', meaning: 'R = 8.315 J/(mol·K) × 298 K = 2,478 J/mol = 2.478 kJ/mol.', unitOrTrap: 'NEVER plug in 25°C — always 298 K!', color: '#2d5986' },
      { symbolLatex: 'K^{\\prime}_{\\text{eq}}', label: 'Equilibrium Ratio', meaning: '[Products] / [Reactants] once the reaction settles.', color: '#b85828' },
    ],
    visualAid: 'keq-ruler',
  },
  {
    id: 'actual-dg',
    matchKey: 'ΔG = ΔG°′ + RT ln',
    title: 'Actual Cellular Free Energy (Non-Standard Conditions)',
    latex:
      '\\color{#126d5f}{\\Delta G} = \\color{#2d5986}{\\Delta G^{\\circ\\prime}} + RT\\ln\\!\\left(\\frac{\\color{#b85828}{[\\text{C}]^c[\\text{D}]^d}}{\\color{#4a6b39}{[\\text{A}]^a[\\text{B}]^b}}\\right)',
    plainReadAloud: 'Even if ΔG°′ is slightly positive, keeping products low inside a living cell makes the ln(Q) term negative — pulling actual ΔG negative!',
    parts: [
      { symbolLatex: '\\Delta G', label: 'Actual ΔG in cell', meaning: 'The true direction a reaction runs right now.', color: '#126d5f' },
      { symbolLatex: '\\Delta G^{\\circ\\prime}', label: 'Fixed constant', meaning: 'Standard baseline at 1 M concentrations & pH 7.', color: '#2d5986' },
      { symbolLatex: 'Q = [\\text{Prod}]/[\\text{React}]', label: 'Mass-action ratio', meaning: 'Removing products shrinks Q → makes ln(Q) strongly negative!', color: '#b85828' },
    ],
  },
  {
    id: 'ph-kw',
    matchKey: 'pH = −log₁₀[H⁺]',
    title: 'The pH Scale & Water Auto-Ionization',
    latex:
      '\\color{#126d5f}{\\text{pH}} = -\\log_{10}[\\text{H}^+] \\qquad K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14} \\qquad \\text{pH} + \\text{pOH} = 14',
    plainReadAloud: 'Each 1-unit drop in pH means 10× MORE H⁺ ions! Lower pH = more acidic; higher pH = more basic.',
    parts: [
      { symbolLatex: '[\\text{H}^+]', label: 'Proton molarity', meaning: 'At pH 7, [H⁺] = 10⁻⁷ M; at pH 3, [H⁺] = 10⁻³ M (10,000× more!).', color: '#b85828' },
      { symbolLatex: 'K_w', label: 'Ion product of water', meaning: 'Always 10⁻¹⁴ M² at 25°C, locking [H⁺] and [OH⁻] in inverse balance.', color: '#2d5986' },
    ],
  },
  {
    id: 'henderson-hasselbalch',
    matchKey: 'pH = pKa + log',
    title: 'Henderson–Hasselbalch Buffer Equation',
    latex:
      '\\color{#126d5f}{\\text{pH}} = \\color{#2d5986}{\\text{p}K_a} + \\log_{10}\\!\\left(\\frac{\\color{#4a6b39}{[\\text{A}^-]}}{\\color{#b85828}{[\\text{HA}]}}\\right)',
    plainReadAloud: 'Buffer pH starts at pKa and shifts up if you have more Base [A⁻], or shifts down if you have more Acid [HA].',
    parts: [
      { symbolLatex: '\\text{pH}', label: 'Resulting pH', meaning: 'Equals pKa whenever [A⁻] = [HA] (50/50 mix).', color: '#126d5f' },
      { symbolLatex: '\\text{p}K_a', label: 'Tipping Point', meaning: 'Pick the buffer whose pKa is closest to your target pH (within ±1).', color: '#2d5986' },
      { symbolLatex: '[\\text{A}^-]', label: 'Conjugate Base (TOP)', meaning: 'Deprotonated form. Adding NaOH INCREASES [A⁻]; adding HCl DECREASES [A⁻].', color: '#4a6b39' },
      { symbolLatex: '[\\text{HA}]', label: 'Weak Acid (BOTTOM)', meaning: 'Protonated form. Adding HCl INCREASES [HA]; adding NaOH DECREASES [HA].', color: '#b85828' },
    ],
    visualAid: 'hh-seesaw',
  },
  {
    id: 'osmosis-vanthoff',
    matchKey: 'Π = i',
    title: 'Van’t Hoff Osmotic Pressure & Total Osmolarity',
    latex:
      '\\color{#126d5f}{\\Pi} = \\color{#b85828}{i}\\,\\color{#2d5986}{c}\\,R\\,T \\qquad\\qquad \\text{Osmolarity} = \\sum (\\color{#b85828}{i} \\cdot \\color{#2d5986}{c})',
    plainReadAloud: 'Osmosis counts TOTAL dissolved particles — ionic salts split into multiple ions (NaCl → i = 2), pulling water twice as hard as sucrose (i = 1)!',
    parts: [
      { symbolLatex: 'i', label: 'Van’t Hoff factor', meaning: 'Number of particles each dissolved molecule splits into (Sucrose = 1, NaCl = 2, CaCl₂ = 3).', unitOrTrap: '2025 Q7 trap: 0.1 M NaCl = 0.2 Osm > 0.1 M Sucrose!', color: '#b85828' },
      { symbolLatex: 'c', label: 'Molarity', meaning: 'Molar concentration of solute (mol/L).', color: '#2d5986' },
      { symbolLatex: '\\Pi', label: 'Osmotic Pressure', meaning: 'Water always flows from LOW osmolarity → HIGH osmolarity!', color: '#126d5f' },
    ],
    visualAid: 'osmosis-i',
  },
  {
    id: 'amino-pi',
    matchKey: 'Acidic pI =',
    title: 'Isoelectric Point (pI) — Sandwiching the Neutral Form',
    latex:
      '\\text{Acidic AA: }\\color{#b85828}{\\text{p}I} = \\frac{\\text{p}K_1 + \\text{p}K_R}{2} \\qquad\\qquad \\text{Basic AA: }\\color{#2d5986}{\\text{p}I} = \\frac{\\text{p}K_R + \\text{p}K_2}{2}',
    plainReadAloud: 'NEVER average all three pKa values! Find the pH zone where net charge = 0 and average ONLY the two pKa values right on its left and right.',
    parts: [
      { symbolLatex: '\\text{p}K_1 + \\text{p}K_R', label: 'Acidic (Asp, Glu)', meaning: 'Average the two LOW acidic pKa values (e.g. Glu: (2.19 + 4.25)/2 = 3.22).', color: '#b85828' },
      { symbolLatex: '\\text{p}K_R + \\text{p}K_2', label: 'Basic (His, Lys, Arg)', meaning: 'Average the two HIGH basic pKa values (e.g. Lys: (8.95 + 10.53)/2 = 9.74).', color: '#2d5986' },
    ],
    visualAid: 'pi-sandwich',
  },
  {
    id: 'backbone-torsion',
    matchKey: 'Backbone:',
    title: 'Polypeptide Backbone Rotatable Bonds (φ, ψ) vs. Locked Peptide Plane (ω)',
    latex:
      '\\cdots - \\text{C}^{\\prime} - \\Big[\\text{N} \\xrightarrow{\\color{#126d5f}{\\phi}} \\text{C}_{\\alpha} \\xrightarrow{\\color{#2d5986}{\\psi}} \\text{C}^{\\prime}\\Big] \\xleftrightarrow{\\color{#b85828}{\\omega\\text{ (locked }180^\\circ\\text{)}}} \\text{N} - \\cdots',
    plainReadAloud: 'Proteins only fold by spinning around φ (N–Cα) and ψ (Cα–C′); the C′–N peptide bond (ω) stays flat and rigid due to resonance.',
    parts: [
      { symbolLatex: '\\phi', label: 'Phi angle', meaning: 'Rotation around N → Cα (2025 Q21!).', color: '#126d5f' },
      { symbolLatex: '\\psi', label: 'Psi angle', meaning: 'Rotation around Cα → C′ (2024 Q4!).', color: '#2d5986' },
      { symbolLatex: '\\omega', label: 'Omega peptide bond', meaning: 'Partial double bond locked flat at 180° (trans), except ~10% cis before Proline!', color: '#b85828' },
    ],
    visualAid: 'backbone-angles',
  },
  {
    id: 'helix-counts',
    matchKey: 'Turns = n / 3.6',
    title: 'Helix Geometry & Intra-Chain Hydrogen Bonds',
    latex:
      '\\text{Turns}_{\\alpha} = \\frac{n}{3.6} \\qquad \\text{H-bonds}_{\\alpha} = \\color{#126d5f}{n - 4} \\qquad \\text{H-bonds}_{3_{10}} = \\color{#b85828}{n - 3}',
    plainReadAloud: 'An α-helix pairs residue i with i+4 (leaving 4 unpaired ends → n − 4 H-bonds); a tighter 3₁₀-helix pairs i with i+3 (n − 3 H-bonds).',
    parts: [
      { symbolLatex: '3.6\\text{ aa/turn}', label: 'α-Helix pitch', meaning: 'Rise = 1.5 Å/aa × 3.6 aa/turn = 5.4 Å per full turn.', color: '#2d5986' },
      { symbolLatex: 'n - 4', label: 'α-Helix H-bonds', meaning: 'C=O of residue i bonds to N–H of residue i+4 (2024 Q3, 2022 Q6).', color: '#126d5f' },
      { symbolLatex: 'n - 3', label: '3₁₀-Helix H-bonds', meaning: 'C=O of residue i bonds to N–H of residue i+3 (2025 Q29: 9 − 3 = 6!).', color: '#b85828' },
    ],
    visualAid: 'helix-hbonds',
  },
  {
    id: 'chargaff-rule',
    matchKey: 'dsDNA: %A = %T',
    title: 'Chargaff’s Complementary Base-Pairing Shortcut',
    latex:
      '\\%\\text{A} = \\%\\text{T},\\quad \\%\\text{G} = \\%\\text{C} \\qquad\\Longrightarrow\\qquad \\color{#126d5f}{\\%\\text{A} + \\%\\text{G} = 50\\%}',
    plainReadAloud: 'Because every A pairs with a T and every G pairs with a C, one purine + one pyrimidine from different pairs ALWAYS sums to 50%!',
    parts: [
      { symbolLatex: '\\text{A}=\\text{T}', label: '2 H-bonds', meaning: 'Lower melting point (Tₘ).', color: '#126d5f' },
      { symbolLatex: '\\text{G}\\equiv\\text{C}', label: '3 H-bonds', meaning: 'Higher GC% → stronger stacking + 3 H-bonds → higher Tₘ!', color: '#2d5986' },
    ],
  },
  {
    id: 'supercoiling-lk',
    matchKey: 'Lk = Tw + Wr',
    title: 'Closed Circular DNA Topology (Supercoiling)',
    latex:
      '\\color{#2d5986}{Lk} = \\color{#126d5f}{Tw} + \\color{#b85828}{Wr} \\qquad\\text{where}\\qquad Tw = \\frac{\\text{bp}}{10.5\\text{ (or }10\\text{)}}',
    plainReadAloud: 'Linking number (Lk) stays strictly CONSTANT unless a topoisomerase cuts a strand! If Twist drops, Writhe compensates.',
    parts: [
      { symbolLatex: 'Lk', label: 'Linking Number', meaning: 'Total times strands cross — CANNOT change without cutting DNA (2023 Q13!).', color: '#2d5986' },
      { symbolLatex: 'Tw', label: 'Twist', meaning: 'Number of right-handed helical turns (bp ÷ bp/turn).', color: '#126d5f' },
      { symbolLatex: 'Wr', label: 'Writhe (Supercoils)', meaning: 'Negative (< 0) = underwound (normal cell DNA, easier to unzip!).', color: '#b85828' },
    ],
    visualAid: 'supercoiling',
  },
  {
    id: 'codon-anticodon',
    matchKey: 'mRNA 5′-AUG-3′',
    title: 'Antiparallel mRNA Codon ↔ tRNA Anticodon Rule',
    latex:
      '\\text{mRNA: } \\color{#126d5f}{5^{\\prime}\\text{-AUG-}3^{\\prime}} \\;\\Longleftrightarrow\\; \\text{tRNA: } \\color{#b85828}{3^{\\prime}\\text{-UAC-}5^{\\prime}} \\;=\\; \\color{#2d5986}{5^{\\prime}\\text{-CAU-}3^{\\prime}}',
    plainReadAloud: 'Always align strands antiparallel first, then flip the tRNA sequence backwards so it reads 5′ → 3′!',
    parts: [
      { symbolLatex: '5^{\\prime}\\text{-AUG-}3^{\\prime}', label: 'mRNA Codon', meaning: 'Genetic code tables ALWAYS look up 5′→3′ mRNA codons (AUG = Met)!', color: '#126d5f' },
      { symbolLatex: '5^{\\prime}\\text{-CAU-}3^{\\prime}', label: 'tRNA Anticodon', meaning: 'Same bases as 3′-UAC-5′, written in standard 5′→3′ order (2023 Q14, 2022 Q13!).', color: '#2d5986' },
    ],
  },
  {
    id: 'omega-delta',
    matchKey: 'ω = (Total Carbons)',
    title: 'Converting Δ (Carboxyl End) to ω (Methyl Tail End)',
    latex:
      '\\color{#b85828}{\\omega\\text{-family}} = \\color{#16333a}{\\text{Total Carbons}} - \\color{#126d5f}{\\text{Last }\\Delta\\text{ Position}}',
    plainReadAloud: 'Subtract the highest Δ double-bond number from the total carbon length: e.g. EPA 20:5(Δ5,8,11,14,17) → 20 − 17 = ω-3!',
    parts: [
      { symbolLatex: '\\Delta', label: 'Delta system', meaning: 'Starts at –COOH = C1 (used in IUPAC & 20:5 Δ5,8,11,14,17).', color: '#126d5f' },
      { symbolLatex: '\\omega', label: 'Omega system', meaning: 'Starts at tail –CH₃ = ω1 (LA = ω-6; ALA & EPA = ω-3).', color: '#b85828' },
    ],
  },
  {
    id: 'glycolysis-net',
    matchKey: 'Glucose + 2 NAD⁺',
    title: 'Net Stoichiometry of Glycolysis (Cytoplasm)',
    latex:
      '\\text{Glucose} + 2\\,\\text{NAD}^+ + 2\\,\\text{ADP} + 2\\,\\text{P}_i \\;\\longrightarrow\\; \\color{#126d5f}{2\\,\\text{Pyruvate}} + \\color{#2d5986}{2\\,\\text{NADH}} + 2\\,\\text{H}^+ + \\color{#b85828}{2\\,\\text{ATP}}',
    plainReadAloud: 'Invests 2 ATP in Steps 1 & 3, makes 4 gross ATP in Steps 7 & 10 → NET gain of 2 Pyruvate, 2 ATP, and 2 NADH (2025 Q45)!',
    parts: [
      { symbolLatex: '2\\,\\text{Pyruvate}', label: '3C outputs', meaning: 'Goes to PDH/TCA (with O₂) or Lactate fermentation (without O₂).', color: '#126d5f' },
      { symbolLatex: '2\\,\\text{ATP}', label: 'Net ATP', meaning: '4 gross − 2 invested = 2 net ATP via substrate-level phosphorylation.', color: '#b85828' },
      { symbolLatex: '2\\,\\text{NADH}', label: 'Electron taxis', meaning: 'Made at Step 6 (GAPDH) — needs NAD⁺ recycled under hypoxia!', color: '#2d5986' },
    ],
    visualAid: 'energy-tally-glyco',
  },
  {
    id: 'tca-net',
    matchKey: '1 Acetyl-CoA →',
    title: 'One Round of the Citric Acid (TCA) Cycle (Mitochondrial Matrix)',
    latex:
      '1\\,\\text{Acetyl-CoA} \\;\\longrightarrow\\; \\color{#2d5986}{3\\,\\text{NADH}} + \\color{#4a6b39}{1\\,\\text{FADH}_2} + \\color{#b85828}{1\\,\\text{GTP}} + \\color{#50686d}{2\\,\\text{CO}_2}',
    plainReadAloud: 'Memorize “3–1–1–2” for ONE turn (1 Acetyl-CoA, 2024 Q32); double everything (6–2–2–4) per 1 Glucose!',
    parts: [
      { symbolLatex: '3\\,\\text{NADH} + 1\\,\\text{FADH}_2', label: 'ETC fuel', meaning: 'Carries stripped electrons straight to the inner mitochondrial membrane.', color: '#2d5986' },
      { symbolLatex: '1\\,\\text{GTP}', label: 'Direct energy', meaning: 'Energetically equivalent to 1 ATP (substrate-level phosphorylation).', color: '#b85828' },
      { symbolLatex: '2\\,\\text{CO}_2', label: 'Exhaled carbons', meaning: 'Both carbons of Acetyl-CoA are fully oxidized to CO₂.', color: '#50686d' },
    ],
    visualAid: 'energy-tally-tca',
  },
  {
    id: 'gng-net',
    matchKey: '2 Pyruvate + 4 ATP',
    title: 'Net Equation of Gluconeogenesis (Liver / Kidneys — Fasting)',
    latex:
      '2\\,\\text{Pyruvate} + 4\\,\\text{ATP} + 2\\,\\text{GTP} + 2\\,\\text{NADH} \\;\\longrightarrow\\; \\color{#126d5f}{1\\,\\text{Glucose}} + \\color{#b85828}{4\\,\\text{ADP} + 2\\,\\text{GDP} + 6\\,\\text{P}_i} + \\color{#2d5986}{2\\,\\text{NAD}^+}',
    plainReadAloud: 'Building glucose backwards is EXPENSIVE — it consumes 4 ATP + 2 GTP + 2 NADH, so its NET PRODUCTS are 1 Glucose, 4 ADP, 2 GDP, and 2 NAD⁺ (2024 Q29)!',
    parts: [
      { symbolLatex: '4\\,\\text{ATP} + 2\\,\\text{GTP}', label: 'Inputs spent', meaning: '6 high-energy phosphates consumed to push uphill past irreversible steps.', color: '#b85828' },
      { symbolLatex: '4\\,\\text{ADP} + 2\\,\\text{GDP} + 2\\,\\text{NAD}^+', label: 'Exam Trap: PRODUCTS!', meaning: '2024 Q29 asks for NET PRODUCTS — pick ADP, GDP, NAD⁺ (NOT ATP/GTP/NADH)!', color: '#126d5f' },
    ],
    visualAid: 'energy-tally-gng',
  },
];

function renderVisualAid(aid: VisualFormulaBlueprint['visualAid']) {
  switch (aid) {
    case 'gibbs-quadrants':
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
          <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2 text-center">
            <div className="font-code font-bold text-[#126d5f]">−ΔH, +ΔS</div>
            <div className="font-semibold text-[#16333a]">Always Spontaneous ✓</div>
          </div>
          <div className="rounded-lg bg-[#fbe9e4] border border-[#e4b6a7] p-2 text-center">
            <div className="font-code font-bold text-[#9b3a24]">+ΔH, −ΔS</div>
            <div className="font-semibold text-[#16333a]">Never Spontaneous ✗</div>
          </div>
          <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] p-2 text-center">
            <div className="font-code font-bold text-[#b85828]">+ΔH, +ΔS</div>
            <div className="font-semibold text-[#16333a]">High T Only ↑</div>
          </div>
          <div className="rounded-lg bg-[#eaf0f7] border border-[#c4d5e8] p-2 text-center">
            <div className="font-code font-bold text-[#2d5986]">−ΔH, −ΔS</div>
            <div className="font-semibold text-[#16333a]">Low T Only ↓</div>
          </div>
        </div>
      );

    case 'keq-ruler':
      return (
        <div className="rounded-lg bg-white border border-[#e5dfd0] p-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#50686d] mb-2">
            Visual Log-Scale Ruler at 25°C (Every 10× Ratio = 5.7 kJ/mol!)
          </div>
          <div className="grid grid-cols-5 gap-1 text-center text-[11px]">
            {[
              ['K′eq = 0.01', '+11.4 kJ', 'Reactants win', '#fbe9e4', '#9b3a24'],
              ['K′eq = 0.1', '+5.7 kJ', 'Uphill', '#fbf0e1', '#b85828'],
              ['K′eq = 1', '0 kJ', 'Balanced', '#f5f2ea', '#50686d'],
              ['K′eq = 10', '−5.7 kJ', 'Products 10×', '#ecf4f0', '#126d5f'],
              ['K′eq = 100', '−11.4 kJ', 'Products 100×', '#d9eee6', '#0d5247'],
            ].map(([k, dg, sub, bg, fg]) => (
              <div key={k} className="rounded-md p-1.5" style={{ backgroundColor: bg }}>
                <div className="font-code font-bold" style={{ color: fg }}>{k}</div>
                <div className="font-code font-bold text-[#16333a]">{dg}</div>
                <div className="text-[9.5px] text-[#50686d]">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'hh-seesaw':
      return (
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-lg bg-[#fbe9e4] border border-[#e4b6a7] p-2">
            <div className="font-bold text-[#9b3a24]">More Acid [HA]</div>
            <div className="font-code text-[#16333a]">pH &lt; pKa</div>
            <div className="text-[10px] text-[#50686d]">(Adding HCl tips left)</div>
          </div>
          <div className="rounded-lg bg-[#eaf0f7] border border-[#c4d5e8] p-2">
            <div className="font-bold text-[#2d5986]">50 / 50 Balance</div>
            <div className="font-code text-[#16333a]">pH = pKa</div>
            <div className="text-[10px] text-[#50686d]">Peak buffering power!</div>
          </div>
          <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2">
            <div className="font-bold text-[#126d5f]">More Base [A⁻]</div>
            <div className="font-code text-[#16333a]">pH &gt; pKa</div>
            <div className="text-[10px] text-[#50686d]">(Adding NaOH tips right)</div>
          </div>
        </div>
      );

    case 'unit-domino':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs bg-white rounded-lg border border-[#e5dfd0] p-2.5">
          <span className="px-2.5 py-1 rounded bg-[#eaf0f7] text-[#2d5986] font-code font-bold">200 µg/mL = 0.200 g/L</span>
          <span className="font-bold text-[#50686d]">÷</span>
          <span className="px-2.5 py-1 rounded bg-[#fbf0e1] text-[#b85828] font-code font-bold">16.32 kDa = 16,320 g/mol</span>
          <span className="font-bold text-[#50686d]">=</span>
          <span className="px-2.5 py-1 rounded bg-[#ecf4f0] text-[#126d5f] font-code font-bold">12.25 µM (200 ÷ 16.32!)</span>
        </div>
      );

    case 'sphere-pipeline':
      return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] bg-white rounded-lg border border-[#e5dfd0] p-2.5">
          <span className="px-2 py-1 rounded bg-[#fbf0e1] font-semibold text-[#b85828]">1. Diameter ÷ 2 → r (m)</span>
          <span>→</span>
          <span className="px-2 py-1 rounded bg-[#ecf4f0] font-semibold text-[#126d5f]">2. (4/3)πr³ × 1000 → Liters</span>
          <span>→</span>
          <span className="px-2 py-1 rounded bg-[#eaf0f7] font-semibold text-[#2d5986]">3. × Molarity × 6.022×10²³</span>
        </div>
      );

    case 'osmosis-i':
      return (
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-lg bg-white border border-[#e5dfd0] p-2">
            <div className="font-bold text-[#16333a]">Sucrose / Glucose</div>
            <div className="font-code font-bold text-[#2d5986]">i = 1 particle</div>
          </div>
          <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] p-2">
            <div className="font-bold text-[#16333a]">NaCl → Na⁺ + Cl⁻</div>
            <div className="font-code font-bold text-[#b85828]">i = 2 particles!</div>
          </div>
          <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2">
            <div className="font-bold text-[#16333a]">CaCl₂ → Ca²⁺ + 2Cl⁻</div>
            <div className="font-code font-bold text-[#126d5f]">i = 3 particles!</div>
          </div>
        </div>
      );

    case 'pi-sandwich':
      return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] bg-white rounded-lg border border-[#e5dfd0] p-2.5">
          <span className="px-2 py-0.5 rounded bg-[#fbe9e4] font-code font-bold text-[#9b3a24]">+1</span>
          <span className="text-[#50686d]">— pK₁ —</span>
          <span className="px-2.5 py-0.5 rounded bg-[#ecf4f0] border border-[#126d5f] font-code font-bold text-[#126d5f]">0 (pI = avg flanks!)</span>
          <span className="text-[#50686d]">— pK_R —</span>
          <span className="px-2 py-0.5 rounded bg-[#eaf0f7] font-code font-bold text-[#2d5986]">−1</span>
          <span className="text-[#50686d]">— pK₂ —</span>
          <span className="px-2 py-0.5 rounded bg-[#f5f2ea] font-code font-bold text-[#50686d]">−2</span>
        </div>
      );

    case 'coupling-bars':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs bg-white rounded-lg border border-[#e5dfd0] p-2.5">
          <span className="px-2.5 py-1 rounded bg-[#fbe9e4] text-[#9b3a24] font-code font-bold">Uphill (+10.3 kJ)</span>
          <span className="font-bold">+</span>
          <span className="px-2.5 py-1 rounded bg-[#eaf0f7] text-[#2d5986] font-code font-bold">ATP (−32.2 kJ)</span>
          <span className="font-bold">=</span>
          <span className="px-2.5 py-1 rounded bg-[#ecf4f0] text-[#126d5f] font-code font-bold">Spontaneous (−22.0 kJ ✓)</span>
        </div>
      );

    case 'energy-tally-glyco':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] font-bold">2 Pyruvate</span>
          <span className="px-2.5 py-1 rounded-full bg-[#fbf0e1] text-[#b85828] font-bold">2 Net ATP (4 gross − 2 used)</span>
          <span className="px-2.5 py-1 rounded-full bg-[#eaf0f7] text-[#2d5986] font-bold">2 NADH (Step 6 GAPDH)</span>
        </div>
      );

    case 'energy-tally-tca':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#eaf0f7] text-[#2d5986] font-bold">3 NADH</span>
          <span className="px-2.5 py-1 rounded-full bg-[#edf3e9] text-[#4a6b39] font-bold">1 FADH₂</span>
          <span className="px-2.5 py-1 rounded-full bg-[#fbf0e1] text-[#b85828] font-bold">1 GTP (≈ ATP)</span>
          <span className="px-2.5 py-1 rounded-full bg-[#f5f2ea] text-[#50686d] font-bold">2 CO₂</span>
        </div>
      );

    case 'energy-tally-gng':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-[#fbe9e4] text-[#9b3a24] font-bold">Costs: 4 ATP + 2 GTP + 2 NADH</span>
          <span className="px-2.5 py-1 rounded-full bg-[#ecf4f0] text-[#126d5f] font-bold">Products: 1 Glc + 4 ADP + 2 GDP + 2 NAD⁺</span>
        </div>
      );

    default:
      return null;
  }
}

export function VisualFormulaCard({ rawFormula }: { rawFormula: string }) {
  const blueprint = FORMULA_BLUEPRINTS.find((bp) => rawFormula.includes(bp.matchKey));
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  if (!blueprint) {
    return (
      <div className="mt-2 rounded-xl bg-[#faf7f0] border border-[#dcd5c5] px-4 py-3 text-center">
        <LatexMath latex={rawFormula} displayMode />
      </div>
    );
  }

  const activePart = blueprint.parts[selectedIdx] ?? blueprint.parts[0];

  return (
    <div className="mt-3 rounded-xl border border-[#c8d8d2] bg-gradient-to-b from-[#faf7f0] to-[#f4f8f6] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#126d5f]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Visual Equation Breakdown · {blueprint.title}</span>
        </div>
        <span className="text-[11px] text-[#50686d]">Click any symbol below to inspect</span>
      </div>

      {/* Razor-sharp KaTeX display math */}
      <div className="rounded-xl bg-white border border-[#e5dfd0] px-4 py-3 text-center text-[#16333a] shadow-2xs">
        <LatexMath latex={blueprint.latex} displayMode className="text-base sm:text-lg" />
        <p className="text-xs text-[#50686d] mt-1.5 leading-relaxed">
          <strong className="text-[#16333a]">In plain English:</strong> {blueprint.plainReadAloud}
        </p>
      </div>

      {/* Interactive clickable symbol anatomy pills */}
      <div className="flex flex-wrap gap-1.5">
        {blueprint.parts.map((part, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={part.label}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                isSelected
                  ? 'bg-white shadow-xs ring-2'
                  : 'bg-white/70 border-[#dcd5c5] hover:bg-white'
              }`}
              style={
                isSelected
                  ? { borderColor: part.color, boxShadow: `0 0 0 1px ${part.color}` }
                  : undefined
              }
            >
              <span className="font-bold" style={{ color: part.color }}>
                <LatexMath latex={part.symbolLatex} />
              </span>
              <span className="text-[#16333a]">{part.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active symbol detail bar */}
      {activePart ? (
        <div
          className="rounded-lg bg-white border-l-4 px-3.5 py-2.5 text-xs text-[#16333a] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          style={{ borderLeftColor: activePart.color }}
        >
          <div>
            <strong style={{ color: activePart.color }}>{activePart.label}:</strong> {activePart.meaning}
          </div>
          {activePart.unitOrTrap ? (
            <span className="shrink-0 px-2.5 py-0.5 rounded-md bg-[#fbf0e1] text-[#b85828] font-semibold text-[11px]">
              Watch out: {activePart.unitOrTrap}
            </span>
          ) : null}
        </div>
      ) : null}

      {/* Custom visual intuition aid if available */}
      {blueprint.visualAid ? renderVisualAid(blueprint.visualAid) : null}
    </div>
  );
}
