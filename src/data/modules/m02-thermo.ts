import type { ModuleData } from '@/types/atlas';

export const module02Thermo: ModuleData = {
  slug: 'thermodynamics',
  number: 2,
  title: 'Thermodynamics, Units & ATP Bioenergetics',
  shortTitle: 'Thermodynamics & ATP',
  lecturer: 'Prof. Julian A. Tanner',
  track: 'tanner',
  examWeight: '~7–9 Qs / exam (heaviest calculation section!)',
  estimatedMinutes: 55,
  tagline: 'Master concentration conversions, Avogadro cell counts, ΔG = ΔH − TΔS, equilibrium Keq, and why ATP powers life.',
  bigPicture:
    'Thermodynamics answers ONE question: “If I mix these molecules, which direction do they naturally want to go?” It does NOT tell you how fast (that is kinetics/enzymes). In BIOC1600, this module is your biggest calculation goldmine—nearly one-fifth of the entire exam tests unit conversions, cell molecule counts, Gibbs free energy signs, and ATP reaction coupling.',
  prerequisiteReset: [
    {
      term: 'Mole (mol) & Avogadro’s Number',
      plainMeaning: 'A “chemist’s dozen.” Instead of 12 eggs, 1 mole is 6.022 × 10²³ molecules. 1 mole of Carbon-12 weighs exactly 12 grams.',
    },
    {
      term: 'Dalton (Da) & kDa',
      plainMeaning: 'The mass unit for single molecules. 1 Da = 1 g/mol, so a 20 kDa protein weighs 20,000 Da = 20,000 g/mol.',
    },
    {
      term: 'Enthalpy (ΔH)',
      plainMeaning: 'Heat energy change. Negative ΔH = exothermic (releases heat). Positive ΔH = endothermic (absorbs heat). Usually given in kJ/mol!',
    },
    {
      term: 'Entropy (ΔS)',
      plainMeaning: 'Change in disorder / spread-out-ness. Breaking 1 molecule into 2 pieces increases disorder (+ΔS). Folding a loose chain into a tidy shape decreases disorder (−ΔS). Usually given in J/(mol·K)—watch the 1,000× unit trap!',
    },
    {
      term: 'Gibbs Free Energy (ΔG)',
      plainMeaning: 'The ultimate “go / no-go” score combining heat and disorder: ΔG = ΔH − TΔS. Negative ΔG = spontaneous (exergonic, downhill). Positive ΔG = non-spontaneous (endergonic, uphill).',
    },
  ],
  visualizerTitle: 'ΔG Phase Explorer & ATP Coupling Workbench',
  visualizerSubtitle:
    'Drag ΔH, ΔS, and Temperature sliders to see all four spontaneity regimes, find the exact crossover temperature T = ΔH/ΔS, toggle an enzyme catalyst to see why ΔG never changes, and couple uphill reactions with ATP.',
  visualizerChallenges: [
    {
      prompt: 'Set ΔH = +23 kJ/mol and ΔS = +75 J/(mol·K) at T = 310 K (2025 Q8). Is the reaction endothermic, exergonic, or both?',
      reveal:
        'ΔH > 0 means it is endothermic (absorbs heat). Convert ΔS to 0.075 kJ/(mol·K), so TΔS = 310 × 0.075 = 23.25 kJ/mol. ΔG = 23 − 23.25 = −0.25 kJ/mol (< 0), so it is EXERGONIC too! Raising temperature makes an endothermic+exergonic reaction even MORE negative.',
    },
    {
      prompt: 'Toggle “Add Enzyme” on the reaction energy curve. What moves, and what stays completely locked?',
      reveal:
        'Only the activation barrier (transition-state hill ΔG‡) drops so the reaction runs faster. Reactant energy, product energy, ΔG, and Keq do NOT budge by a single joule!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm2-lo1',
      code: 'LO 2.1',
      officialText: 'Apply use of Avogadro’s number to determine relationships between numbers of molecules and molar concentrations',
      sourceSlide: 'Thermodynamics I · Slides 2–6',
      zeroPrereqIntuition:
        'A cell is unimaginably tiny (about 1 femtoliter = 10⁻¹⁵ L for E. coli), while a mole is unimaginably huge (6.022 × 10²³ molecules). Multiplying tiny volume × molarity × Avogadro’s number tells you the exact headcount of protein molecules sitting inside a single bacterium or vesicle!',
      keyIdeas: [
        {
          heading: 'The 3-Step Cell / Vesicle Molecule Formula',
          body: 'Always convert volume to LITERS first! Then: Moles = Concentration (mol/L) × Volume (L), and Molecules = Moles × 6.022 × 10²³. Going backwards (molecules → concentration): divide by 6.022 × 10²³ to get moles, then divide by Volume (L).',
          formula: 'N = C (mol/L) × V (L) × 6.022 × 10²³',
        },
        {
          heading: 'Volume Conversions You MUST Know Cold',
          body: '1 m³ = 1,000 L = 10³ L. 1 µm = 10⁻⁶ m, 1 nm = 10⁻⁹ m. Therefore: (1 µm)³ = 10⁻¹⁸ m³ = 10⁻¹⁵ L = 1 fL! And for spheres (vesicles, Mycoplasma), ALWAYS halve the diameter to get the radius r before computing V = (4/3)πr³. For cylinders (E. coli), V = πr²L.',
          formula: '1 fL = 10⁻¹⁵ L  |  Sphere: V = (4/3)πr³  |  Cylinder: V = πr²h',
        },
      ],
      workedExample: {
        title: 'From Diameter to Molecules per Cell (Mycoplasma, 2024 Q43)',
        problem:
          'Mycoplasma genitalium is a sphere of diameter 200 nm. A molecule is at 2 µM inside it. How many molecules per cell?',
        steps: [
          'Diameter = 200 nm → Radius r = 100 nm = 1.0 × 10⁻⁷ m.',
          'Volume in m³: V = (4/3) × π × (10⁻⁷)³ = 4.189 × 10⁻²¹ m³.',
          'Convert m³ to Liters (× 1,000): V = 4.189 × 10⁻¹⁸ L.',
          'Moles = (2 × 10⁻⁶ mol/L) × (4.189 × 10⁻¹⁸ L) = 8.38 × 10⁻²⁴ mol.',
          'Molecules = 8.38 × 10⁻²⁴ × 6.022 × 10²³ ≈ 5.04 → 5 molecules!',
        ],
        answer: '5 molecules (Option B)',
        takeaway: 'The #1 mistake on vesicle/cell questions is plugging DIAMETER instead of RADIUS into (4/3)πr³ (which inflates your answer by 8×!).',
      },
      examTraps: [
        'Diameter trap: if a vesicle has diameter 100 nm, r = 50 nm = 5 × 10⁻⁸ m (NOT 100 nm!).',
        '1 fL (femtoliter) = 10⁻¹⁵ L. Check the prefix ladder carefully: m (10⁻³), µ (10⁻⁶), n (10⁻⁹), p (10⁻¹²), f (10⁻¹⁵), a (10⁻¹⁸), z (10⁻²¹), y (10⁻²⁴).',
      ],
      memoryHook: 'Halve diameter → cube in meters → ×1,000 for Liters → ×M → ×6.022×10²³.',
      linkedQuestionIds: ['2025-q04', '2024-q43', '2023-q20', '2023-q25', '2022-q34'],
    },
    {
      id: 'm2-lo2',
      code: 'LO 2.2',
      officialText: 'Use and interrelate units of concentration commonly used in biochemistry',
      sourceSlide: 'Thermodynamics I · Slides 4–6',
      zeroPrereqIntuition:
        'Lab tubes almost always tell you how many micrograms of protein are in a milliliter (µg/mL), because balances measure mass. But biochemical equations care about molecule counts (Molarity, mol/L). Converting between them is just dividing mass-per-liter by molecular weight!',
      keyIdeas: [
        {
          heading: 'The Golden BIOC1600 Shortcut: µg/mL → g/L',
          body: 'Because both top and bottom scale by 1,000: 1 µg/mL = 1 mg/L = 10⁻³ g/L. Similarly, 1 ng/mL = 1 µg/L = 10⁻⁶ g/L. Once you have g/L, simply divide by MW in g/mol (= Da) to get Molarity (mol/L)!',
          formula: 'Molarity (M) = [g/L] ÷ [MW in Da]   |   1 µg/mL = 10⁻³ g/L',
        },
        {
          heading: 'Weighing Out a Stock Solution',
          body: 'Mass needed (g) = Volume (L) × Molarity (mol/L) × Formula Weight (g/mol). Watch the chemical formula of salts: magnesium chloride is MgCl₂ (one Mg + TWO Cl!), and manganese(II) chloride is MnCl₂ (one Mn + TWO Cl!).',
          formula: 'Mass (g) = C (mol/L) × V (L) × MW (g/mol)',
        },
      ],
      workedExample: {
        title: 'Protein Concentration µg/mL → µM (Asprosin, 2025 Q2)',
        problem: 'A sample is 200 µg/mL of human asprosin (MW = 16.32 kDa). Find its molar concentration.',
        steps: [
          'Convert µg/mL to g/L: 200 µg/mL = 200 mg/L = 0.200 g/L.',
          'Convert kDa to Da (g/mol): 16.32 kDa = 16,320 g/mol.',
          'Divide: 0.200 ÷ 16,320 = 1.2255 × 10⁻⁵ M.',
          'Convert M to µM (× 10⁶): 1.2255 × 10⁻⁵ × 10⁶ = 12.25 µM.',
        ],
        answer: '12.25 µM (Option C)',
        takeaway: 'Notice the distractors all have the digits “1225” with different prefixes (pM, nM, µM, 122.5 µM)—powers of 10 decide the mark!',
      },
      examTraps: [
        'Watch ng/mL vs µg/mL! 200 µg/mL with MW 34,930 Da = 5.73 µM (2024 Q42), whereas 200 ng/mL with the same MW = 5.73 nM (2021 Q23)!',
        'In salt weighing problems (MgCl₂, MnCl₂), divalent cations pair with TWO Cl⁻ ions: MW(MnCl₂) = 54.9 + 2(35.45) = 125.8 g/mol.',
      ],
      memoryHook: 'µg/mL ÷ 1,000 = g/L; divide by Da = Molarity (M); × 10⁶ = µM.',
      linkedQuestionIds: ['2025-q02', '2024-q42', '2023-q21', '2023-q23', '2022-q40'],
    },
    {
      id: 'm2-lo3',
      code: 'LO 2.3',
      officialText: 'Understand interrelationships of Gibbs free energy, enthalpy and entropy',
      sourceSlide: 'Thermodynamics I · Slides 8–18',
      zeroPrereqIntuition:
        'Nature favors two things: releasing heat (−ΔH) and getting messier (+ΔS). Temperature acts like a volume knob on the messiness term (−TΔS). When heat and messiness fight each other, raising temperature lets messiness win!',
      keyIdeas: [
        {
          heading: '1st & 2nd Laws Applied to Living Cells',
          body: 'First Law: Energy cannot be created or destroyed, only converted. Second Law: Total entropy of the universe always increases in spontaneous processes (S = kB ln W). Living cells stay orderly WITHOUT breaking the 2nd Law because they are OPEN systems: they take in ordered fuel and dump heat + disordered CO₂/H₂O into the surroundings.',
        },
        {
          heading: 'ΔG = ΔH − TΔS and the 4 Spontaneity Quadrants',
          body: '1) ΔH < 0, ΔS > 0: Spontaneous at ALL temperatures. 2) ΔH > 0, ΔS < 0: NEVER spontaneous. 3) ΔH < 0, ΔS < 0 (e.g. protein folding): Spontaneous only BELOW T_eq = ΔH/ΔS. 4) ΔH > 0, ΔS > 0 (endothermic + exergonic!): Spontaneous only ABOVE T_eq = ΔH/ΔS — and raising T makes ΔG MORE negative!',
          formula: 'ΔG = ΔH − TΔS   |   At equilibrium (ΔG = 0): T_eq = ΔH / ΔS',
        },
        {
          heading: 'Thermodynamics vs. Kinetics (Enzymes)',
          body: 'Spontaneous (ΔG < 0) ONLY means downhill—it could still take a thousand years (like diamonds turning to graphite). Enzymes lower the activation energy hill (ΔG‡) to speed up reaching equilibrium, but NEVER change ΔG or Keq.',
        },
      ],
      comparisonTable: {
        title: 'The 4 Sign Combinations of ΔG = ΔH − TΔS',
        headers: ['ΔH (Heat)', 'ΔS (Order)', 'Spontaneous When?', 'Raising Temperature Does What?'],
        rows: [
          ['− (Exothermic)', '+ (More disorder)', 'Always spontaneous (all T)', 'ΔG becomes even more negative'],
          ['− (Exothermic)', '− (More ordered)', 'Low T only (T < ΔH/ΔS)', 'ΔG becomes less negative (unfolds!)'],
          ['+ (Endothermic)', '+ (More disorder)', 'High T only (T > ΔH/ΔS)', 'ΔG becomes MORE negative'],
          ['+ (Endothermic)', '− (More ordered)', 'Never spontaneous (all T)', 'ΔG becomes even more positive'],
        ],
      },
      examTraps: [
        'UNIT TRAP: ΔH is in kJ/mol, ΔS is in J/(mol·K)! Divide ΔS by 1,000 (or multiply ΔH by 1,000) before subtracting or dividing!',
        'KELVIN TRAP: Always add 273 (or 273.15) to °C! E.g. 25°C = 298 K, 37°C = 310 K, 300 K = 27°C.',
        'If ΔH = 0, then ΔG°′ = −TΔS°′ (don’t drop the minus sign! Tested in 2019, 2022, 2023).',
      ],
      memoryHook: 'Endothermic (+ΔH) can only be exergonic (−ΔG) if +TΔS wins—so higher T makes ΔG MORE negative!',
      linkedQuestionIds: ['2025-q03', '2025-q08', '2024-q45', '2024-q47', '2024-q50', '2023-q18', '2023-q22'],
    },
    {
      id: 'm2-lo4',
      code: 'LO 2.4',
      officialText: 'Understanding how reactions are driven in biochemistry by coupled reactions',
      sourceSlide: 'Thermodynamics I · Slides 19–25',
      zeroPrereqIntuition:
        'How does a cell build proteins or DNA when building them is thermodynamically uphill (+ΔG)? The same way a heavy bucket going down a pulley lifts a lighter bucket up: the enzyme physically links the uphill step to a huge downhill drop (ATP hydrolysis) through a shared chemical intermediate so the COMBINED drop is downhill!',
      keyIdeas: [
        {
          heading: 'Two Ways Cells Overcome Positive ΔG°′',
          body: '1) Reaction Coupling: Link an endergonic reaction (+ΔG₁) to a strongly exergonic reaction (−ΔG₂, usually ATP hydrolysis) via a shared intermediate. Because ΔG values add up, ΔG_total = ΔG₁ + ΔG₂ < 0. 2) Mass Action (Le Chatelier): Keep reactant concentration high and immediately consume the product in the next pathway step so actual ΔG < 0.',
          formula: 'ΔG°′_coupled = ΔG°′₁ + ΔG°′₂',
        },
        {
          heading: 'Catabolism vs. Anabolism Bridge',
          body: 'Catabolism breaks fuel down (exergonic) to charge ADP → ATP and NAD⁺ → NADH; Anabolism spends ATP and NAD(P)H to drive uphill synthesis.',
        },
      ],
      workedExample: {
        title: 'Pokfulamase ATP-Coupled Synthesis (2019 Q40 / 2020 Q8 / 2021 Q26 / 2023 Q24)',
        problem:
          'XOH + YH → XY + H₂O has K′_eq = 0.016 at 25°C. It is coupled to ATP → AMP + PPi (ΔG°′ = −32.2 kJ/mol). Find ΔG°′ of the coupled reaction.',
        steps: [
          'First find ΔG°′ of the uphill synthesis: ΔG°′₁ = −RT ln(K′_eq) = −(8.315 × 298.15) × ln(0.016).',
          'Compute: −2479 × (−4.135) = +10,251 J/mol = +10.25 kJ/mol.',
          'Add the coupled ATP step: ΔG°′_net = +10.25 + (−32.2) = −21.95 ≈ −22.0 kJ/mol.',
        ],
        answer: '−22.0 kJ/mol (Option C)',
        takeaway: 'A K′_eq < 1 ALWAYS gives a POSITIVE ΔG°′! Check the sign before adding to −32.2 kJ/mol.',
      },
      examTraps: [
        'Coupling only works if the two reactions share a chemical intermediate inside an enzyme—simply hydrolyzing ATP next to a reaction in water just makes heat!',
      ],
      memoryHook: 'ΔG is additive: uphill (+10.2) + ATP (−32.2) = downhill (−22.0 kJ/mol).',
      linkedQuestionIds: ['2023-q24'],
    },
    {
      id: 'm2-lo5',
      code: 'LO 2.5',
      officialText: 'Apply standard equations of thermodynamics to determine interrelationships of Gibbs free energy and equilibrium constant in equilibrium and non-equilibrium conditions',
      sourceSlide: 'Thermodynamics I · Slides 26–30',
      zeroPrereqIntuition:
        'ΔG°′ is the “factory spec sheet” measured when every chemical starts at 1 M concentration and pH 7.0. It tells you where the balance point (K′_eq) sits. Actual ΔG in a real cell starts from that spec sheet and adds a concentration push: RT ln([Products]/[Reactants]).',
      keyIdeas: [
        {
          heading: 'Biochemical Standard State (The Prime Symbol ′)',
          body: '° means 298 K (25°C), 1 atm, 1 M reactants/products. The prime (′) adds biochemistry’s real-world rules: pH = 7.0 ([H⁺] = 10⁻⁷ M) and [H₂O] = 55.5 M set to activity 1.',
        },
        {
          heading: 'Equilibrium Equation: ΔG°′ = −RT ln(K′_eq)',
          body: 'At equilibrium, actual ΔG = 0, so ΔG°′ = −RT ln([P]_eq / [S]_eq). With R = 8.315 J/(mol·K) and T = 298 K, RT = 2,478 J/mol ≈ 2.48 kJ/mol. Handy sanity check: every 10× factor in K′_eq equals ±5.7 kJ/mol! So K′_eq = 10 ↔ −5.7 kJ/mol; K′_eq = 1 ↔ 0 kJ/mol; K′_eq = 0.1 ↔ +5.7 kJ/mol.',
          formula: 'ΔG°′ = −RT ln(K′_eq)   |   K′_eq = e^(−ΔG°′ / RT)',
        },
        {
          heading: 'Non-Equilibrium Cellular Conditions',
          body: 'Away from equilibrium, actual ΔG = ΔG°′ + RT ln(Q), where Q = [Products]/[Reactants] right now. Even if ΔG°′ is slightly positive, keeping Q tiny (products whisked away) makes actual ΔG negative!',
          formula: 'ΔG = ΔG°′ + RT ln([C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ)',
        },
      ],
      workedExample: {
        title: 'Equilibrium Concentrations → ΔG°′ (2024 Q48 / 2022 Q38)',
        problem: 'Glucose 1-phosphate → Glucose 6-phosphate at 25°C reaches [G1P] = 0.01 M and [G6P] = 0.19 M. Find ΔG°′.',
        steps: [
          'K′_eq = [Product] / [Reactant] = 0.19 / 0.01 = 19.',
          'Since K′_eq > 1 (products favored), ΔG°′ MUST be negative!',
          'ΔG°′ = −(8.315 J/mol·K)(298.15 K) ln(19) = −2479 × 2.944 = −7,299 J/mol = −7.30 kJ/mol.',
        ],
        answer: '−7.30 kJ/mol (Option D)',
        takeaway: 'Use ln (natural log), NOT log₁₀! Using log₁₀ instead of ln is off by 2.303×.',
      },
      examTraps: [
        'Use natural log (ln) with RT = 2.48 kJ/mol, NOT base-10 log!',
        'Sign check: K′_eq > 1 → ΔG°′ < 0 (negative); K′_eq < 1 → ΔG°′ > 0 (positive); K′_eq = 1 → ΔG°′ = 0.',
      ],
      memoryHook: 'At 25°C: −5.7 kJ/mol = 10× more product at equilibrium.',
      linkedQuestionIds: ['2025-q06', '2024-q48', '2023-q24'],
    },
    {
      id: 'm2-lo6',
      code: 'LO 2.6',
      officialText: 'Describe the chemical basis for the large free energy change associated with ATP hydrolysis',
      sourceSlide: 'Thermodynamics II · Slides 2–4',
      zeroPrereqIntuition:
        'People say ATP has a “high-energy bond,” which makes it sound like a stick of dynamite. In truth, breaking ANY bond costs energy—ATP releases −30.5 kJ/mol because the PRODUCTS (ADP + Pi) are dramatically happier, less crowded, better hydrated, and better resonance-stabilized than intact ATP!',
      keyIdeas: [
        {
          heading: '1. Relief of Electrostatic Repulsion',
          body: 'At pH 7, ATP carries ~4 negative charges jammed side-by-side on its three phosphates. Cleaving off the terminal phosphate lets those repelling negative charges spring apart. (In cells, Mg²⁺ ions bridge the phosphates to partially shield this repulsion.)',
        },
        {
          heading: '2. Greater Resonance Stabilization of Pi',
          body: 'Free inorganic phosphate (HPO₄²⁻) spreads its electrons evenly across 4 equivalent resonance forms. Inside ATP, the bridging oxygens compete for electrons, restricting resonance.',
        },
        {
          heading: '3. Greater Solvation (Hydration) of Products + Ionization',
          body: 'Water molecules wrap more favorably around separated ADP³⁻ and Pi²⁻ than around intact ATP⁴⁻, and immediate ionization of the released proton drives the equilibrium further downhill.',
        },
      ],
      examTraps: [
        'Do not think “breaking a bond releases energy.” The large negative ΔG°′ (−30.5 kJ/mol) comes from the products being much more stable (lower free energy) than the reactants.',
      ],
      memoryHook: 'ATP hydrolysis wins by R-R-S: Repulsion relief, Resonance in Pi, Solvation by water.',
      linkedQuestionIds: ['2023-q24'],
    },
    {
      id: 'm2-lo7',
      code: 'LO 2.7',
      officialText: 'Compare phosphoenolpyruvate and other phosphorylated compounds with ATP in terms of hydrolysis',
      sourceSlide: 'Thermodynamics II · Slides 5–9, 11',
      zeroPrereqIntuition:
        'ATP is NOT the highest-energy phosphate molecule in the cell—it sits deliberately in the MIDDLE of the energy staircase! That way, super-high-energy molecules from glycolysis (PEP, 1,3-BPG) or muscle storage (phosphocreatine) can hand their phosphate DOWNHILL to ADP to make ATP, and ATP can hand its phosphate DOWNHILL to glucose or proteins.',
      keyIdeas: [
        {
          heading: 'Phosphoenolpyruvate (PEP, ΔG°′ = −61.9 kJ/mol) — Tautomerization',
          body: 'PEP is trapped in an unstable enol shape because the phosphate blocks proton movement. Once phosphate leaves, enol-pyruvate snaps instantly into the much stabler keto-pyruvate (tautomerism: same formula, different proton/double-bond placement).',
        },
        {
          heading: '1,3-Bisphosphoglycerate (1,3-BPG, −49.3 kJ/mol) & Phosphocreatine (−43.0 kJ/mol)',
          body: '1,3-BPG cleavage releases resonance-stabilized 3-phosphoglycerate. Phosphocreatine releases resonance-stabilized creatine and rapidly recycles ATP during the first 5–8 seconds of explosive muscle or brain effort.',
        },
        {
          heading: 'Thioesters (Acetyl-CoA, −31.4 kJ/mol)',
          body: 'Sulfur does not share resonance well with C=O (unlike oxygen esters), making thioesters high-energy reactants whose carboxylic acid products gain large resonance stabilization.',
        },
      ],
      comparisonTable: {
        title: 'Phosphate & Thioester Hydrolysis Staircase',
        headers: ['Compound', 'ΔG°′ (kJ/mol)', 'Key Stabilizing Mechanism of Product'],
        rows: [
          ['Phosphoenolpyruvate (PEP)', '−61.9', 'Enol → keto tautomerization of pyruvate'],
          ['1,3-Bisphosphoglycerate', '−49.3', 'Resonance + ionization of 3-phosphoglycerate'],
          ['Phosphocreatine', '−43.0', 'Resonance in creatine (first 5–8 s muscle burst)'],
          ['Acetyl-CoA (thioester)', '−31.4', 'Poor S-ester resonance vs. resonance-stabilized acetate'],
          ['ATP → ADP + Pi', '−30.5', 'Middleman currency (repulsion relief, resonance, solvation)'],
          ['Glucose-6-phosphate', '−13.8', 'Low-energy phosphate ester (cannot phosphorylate ADP)'],
        ],
      },
      examTraps: [
        'Past-Paper Triage (2019–2025): Do NOT memorize the exact decimal kJ/mol values—past papers always give ΔG°′ numbers in the stem! Only remember the 3-tier order (PEP / 1,3-BPG / PCr ABOVE ATP; G6P BELOW ATP) plus PEP = tautomerization.',
        'In glycolysis (Module 9), Step 7 (1,3-BPG → 3-PG) and Step 10 (PEP → Pyruvate) are the two substrate-level phosphorylation steps precisely because BOTH sit ABOVE ATP on this staircase!',
      ],
      memoryHook: 'PEP (−62, tautomer) > 1,3-BPG (−49) > PCr (−43) > ATP (−30.5) > G6P (−14).',
      linkedQuestionIds: ['2025-q43'],
    },
    {
      id: 'm2-lo8',
      code: 'LO 2.8',
      officialText: 'Illustrate ATP providing energy via phosphoryl group transfer',
      sourceSlide: 'Thermodynamics II · Slides 10, 12',
      zeroPrereqIntuition:
        'If an enzyme just dumped ATP into water, all −30.5 kJ/mol would vanish uselessly as heat. Instead, kinases and synthetases physically stick ATP’s phosphate onto the target molecule first, creating a reactive covalent intermediate that the next reactant easily attacks.',
      keyIdeas: [
        {
          heading: 'Covalent Group Transfer (Glutamine Synthetase Example)',
          body: 'Step 1: Glutamate attacks the γ-phosphate of ATP → forms an energized covalent intermediate (γ-glutamyl phosphate) + ADP. Step 2: NH₃ attacks that intermediate, kicking out Pi to form glutamine.',
        },
        {
          heading: 'Three Electrophilic Targets on ATP (α, β, γ) & PPi Pull',
          body: 'Attack at γ transfers a phosphoryl group (kinases → ADP). Attack at α transfers an adenylyl (AMP) group and releases pyrophosphate (PPi). Inorganic pyrophosphatase immediately hydrolyzes PPi → 2 Pi (another −19 kJ/mol!), making DNA/RNA synthesis effectively irreversible!',
        },
      ],
      examTraps: [
        'A KINASE always transfers a phosphoryl group from ATP (2025 Q43). A PHOSPHATASE removes a phosphate by hydrolysis (adding water).',
      ],
      memoryHook: 'ATP acts by GROUP TRANSFER (covalent intermediate), not bare heat release; PPi hydrolysis seals DNA/RNA synthesis.',
      linkedQuestionIds: ['2025-q43'],
    },
    {
      id: 'm2-lo9',
      code: 'LO 2.9',
      officialText: 'Apply understanding of ATP hydrolysis in linking chemical energy to light energy through luciferase reporter assay experiments',
      sourceSlide: 'Thermodynamics II · Slides 13–14',
      zeroPrereqIntuition:
        'Fireflies turn ATP’s chemical energy directly into glowing light—and biochemists borrowed that exact enzyme (luciferase) to count picomoles of ATP, measure gene expression, and read DNA letters in pyrosequencing.',
      keyIdeas: [
        {
          heading: 'Firefly Luciferase Mechanism',
          body: 'Luciferase uses ATP + Mg²⁺ + O₂ to activate D-luciferin via an adenylate intermediate (releasing PPi), then oxidizes it into excited oxyluciferin, which emits a visible photon of light as it relaxes.',
        },
        {
          heading: 'Lab Applications',
          body: '1) Ultra-sensitive ATP detection down to picomoles (measuring live cell viability or bacterial contamination). 2) Gene promoter reporter assays. 3) Pyrosequencing (each DNA base added releases PPi → converted to ATP → flash of light!).',
        },
      ],
      examTraps: [
        'Luciferase converts chemical energy (ATP) → light energy (bioluminescence) and requires O₂ + Mg²⁺ + luciferin.',
      ],
      memoryHook: 'Luciferin + ATP + O₂ + Mg²⁺ → Light! (Picomole ATP sensor + pyrosequencing).',
      linkedQuestionIds: ['2024-q45'],
    },
  ],
  oneMinuteRecall: [
    'Molarity = (g/L) ÷ MW(Da), where 1 µg/mL = 10⁻³ g/L and 1 ng/mL = 10⁻⁶ g/L.',
    'Cell/vesicle molecule count: always halve diameter → r in meters → V = (4/3)πr³ × 1,000 L/m³ → × C × 6.022×10²³.',
    'ΔG = ΔH − TΔS (convert ΔS from J to kJ! T in Kelvin = °C + 273.15). At equilibrium T_eq = ΔH/ΔS.',
    'ΔG°′ = −RT ln(K′_eq) (RT = 2.48 kJ/mol at 298 K; every 10× in K′_eq = ±5.7 kJ/mol). Enzymes never alter ΔG or K′_eq.',
    'ATP hydrolysis (−30.5 kJ/mol) is driven by charge repulsion relief, Pi resonance, and solvation. PEP (−61.9) wins by tautomerization.',
  ],
};
