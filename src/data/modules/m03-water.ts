import type { ModuleData } from '@/types/atlas';

export const module03Water: ModuleData = {
  slug: 'water-ph-buffers',
  number: 3,
  title: 'Water, pH, Buffers & Osmosis',
  shortTitle: 'Water, pH & Osmosis',
  lecturer: 'Prof. Julian A. Tanner',
  track: 'tanner',
  examWeight: '~4–5 Qs / exam (buffer & osmosis staples)',
  estimatedMinutes: 45,
  tagline: 'Why water shapes life, how Henderson–Hasselbalch predicts pH after adding acid or base, and how osmosis moves water.',
  bigPicture:
    'A cell is ~70% water, and every enzyme only works inside a razor-thin pH window. In this module you will learn three workhorse tools tested every single December: (1) how pH and pKa tell you whether an acid/base group holds a proton, (2) how to compute buffer pH BEFORE and AFTER adding strong HCl or NaOH, and (3) how particle count (i × c) controls water flow across membranes.',
  prerequisiteReset: [
    {
      term: 'Hydrogen bond (H-bond)',
      plainMeaning: 'A weak electrostatic attraction between a slightly positive H (bonded to O or N) and a slightly negative lone pair on a nearby O or N. Individually weak, collectively mighty!',
    },
    {
      term: 'Proton (H⁺) & Hydronium (H₃O⁺)',
      plainMeaning: 'A hydrogen atom stripped of its electron is just a bare proton (H⁺). In water it immediately rides on a water molecule as H₃O⁺, though we write [H⁺] for short.',
    },
    {
      term: 'pH & Logarithms',
      plainMeaning: 'pH = −log₁₀[H⁺]. Each drop of 1 pH unit means 10× MORE H⁺ (more acidic). pH 7 is neutral; <7 is acidic; >7 is basic.',
    },
    {
      term: 'pKa',
      plainMeaning: 'The exact pH tipping point where an acidic group is 50% protonated (HA) and 50% deprotonated (A⁻). Lower pKa = stronger acid (lets go of H⁺ more easily).',
    },
    {
      term: 'Osmolarity (i × c)',
      plainMeaning: 'Total dissolved particle concentration. Water doesn’t care how heavy a solute is—it only counts how many separate floating particles exist! 0.1 M NaCl splits into Na⁺ + Cl⁻ = 0.2 Osm.',
    },
  ],
  visualizerTitle: 'Henderson–Hasselbalch Buffer Lab & U-Tube Osmosis Simulator',
  visualizerSubtitle:
    'Pick a biological buffer (Acetate, Histidine, Phosphate, or Bicarbonate), pour in strong HCl or NaOH to watch moles neutralize in real time on the titration curve, and test sucrose vs. NaCl in an interactive osmotic U-tube.',
  visualizerChallenges: [
    {
      prompt: 'Select Acetate Buffer (0.10 M HA + 0.10 M A⁻, pKa 4.76) and add 20 mM HCl (2019/2021/2023/2024 repeat!). What happens to [A⁻] and [HA] before you take the log?',
      reveal:
        'Strong HCl donates 0.02 M H⁺, converting 0.02 M of base (A⁻) into acid (HA)! So [A⁻] drops from 0.10 to 0.08 M, and [HA] rises from 0.10 to 0.12 M. pH = 4.76 + log₁₀(0.08/0.12) = 4.76 − 0.176 = 4.58!',
    },
    {
      prompt: 'Switch to the U-Tube Osmosis Lab: set Left = 0.10 M Sucrose (i = 1) and Right = 0.10 M NaCl (i = 2) (2025 Q7). Which column rises?',
      reveal:
        'Left = 0.10 Osm; Right = 0.20 Osm. Water flows from lower osmolarity (left) to higher osmolarity (right), so the RIGHT column rises!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm3-lo1',
      code: 'LO 3.1',
      officialText: 'Describe the structure and unique properties of water at a level of depth appropriate for undergraduate biochemistry',
      sourceSlide: 'Water and pH I · Slides 4–17',
      zeroPrereqIntuition:
        'Water is tiny (only 18 Da), so by rights it should be a gas at room temperature like methane (16 Da) or O₂ (32 Da). The ONLY reason water is a liquid—and why ice floats, salt dissolves, and cell membranes assemble—is its bent polar shape that lets every water molecule form up to 4 hydrogen bonds.',
      keyIdeas: [
        {
          heading: 'Bent Dipole & 4 Hydrogen Bonds',
          body: 'Oxygen pulls electrons closer (δ−) leaving both H atoms slightly positive (δ+), bent at 104.5°. Each H₂O can donate 2 H-bonds and accept 2 H-bonds. In solid ice, all 4 H-bonds lock into a spacious crystal lattice → ice is LESS dense than liquid water (~3.4 shifting H-bonds) and floats!',
        },
        {
          heading: 'Why NaCl Dissolves vs. Why Nonpolar Gases/Oils Don’t',
          body: 'NaCl dissolves mainly because freeing Na⁺ and Cl⁻ from a rigid crystal hugely increases entropy (+ΔS → negative ΔG). Conversely, nonpolar gases (O₂, N₂) and oily hydrocarbon chains force water into rigid cages (−ΔS), so O₂ needs carrier proteins (hemoglobin/myoglobin), CO₂ travels as HCO₃⁻, and lipids self-assemble to hide their tails (the hydrophobic effect).',
        },
      ],
      examTraps: [
        'Nonpolar gases like O₂ are poorly soluble in water because trapping them restricts water motion (entropy decrease); polar signaling gases like NO and H₂S dissolve much better.',
      ],
      memoryHook: 'Bent 104.5° dipole → 4 H-bonds in open ice (floats!) → hydrophobic effect pushes nonpolar molecules together to free caged water.',
      linkedQuestionIds: ['2025-q07'],
    },
    {
      id: 'm3-lo2',
      code: 'LO 3.2',
      officialText: 'Use Brønsted–Lowry theory to understand water ionization and pH scale',
      sourceSlide: 'Water and pH I · Slides 18–29',
      zeroPrereqIntuition:
        'Acids GIVE protons (H⁺); bases TAKE protons. Water is amphiprotic—it can do both! Because pure water barely splits (only 1 in 555 million molecules splits at 25°C), [H⁺][OH⁻] is locked to 10⁻¹⁴, meaning whenever H⁺ goes up, OH⁻ must go down.',
      keyIdeas: [
        {
          heading: 'Brønsted–Lowry & Water Ion Product (Kw)',
          body: 'Acid = proton donor (HA); Base = proton acceptor (A⁻). Water autoionizes: 2 H₂O ⇌ H₃O⁺ + OH⁻. At 25°C, Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ M². In pure water, [H⁺] = [OH⁻] = 10⁻⁷ M → pH = 7.0, and pH + pOH = 14.',
          formula: 'pH = −log₁₀[H⁺]   |   Kw = [H⁺][OH⁻] = 10⁻¹⁴   |   pH + pOH = 14',
        },
        {
          heading: 'Strong vs. Weak Acids & pKa',
          body: 'Strong acids (HCl, HNO₃, H₂SO₄) ionize 100% (so 1 M HCl has pH = 0; 2 M HCl even has negative pH!). Weak acids (acetic acid, H₂PO₄⁻) only partially dissociate, measured by Ka and pKa = −log₁₀(Ka). Lower pKa = stronger acid!',
        },
      ],
      examTraps: [
        'For polyprotic acids like phosphoric acid H₃PO₄ (pKa₁ = 2.14, pKa₂ = 6.86, pKa₃ = 12.4), place the given pH on the number line between pKa values: below 2.14 → H₃PO₄; between 2.14 and 6.86 → H₂PO₄⁻; between 6.86 and 12.4 → HPO₄²⁻; above 12.4 → PO₄³⁻!',
      ],
      memoryHook: 'pH below pKa = Protonated (holds H⁺); pH above pKa = Deprotonated (lost H⁺).',
      linkedQuestionIds: ['2024-q49', '2023-q27', '2021-q20', '2019-q45'],
    },
    {
      id: 'm3-lo3',
      code: 'LO 3.3',
      officialText: 'Understand buffers with particular examples of buffers used biologically',
      sourceSlide: 'Water and pH I · Slides 30–40',
      zeroPrereqIntuition:
        'A buffer is a chemical shock absorber made of a weak acid (which neutralizes added base) AND its conjugate base (which mops up added acid) sitting together in the same flask. It works best when both partners are present in roughly equal amounts—right around pH = pKa ± 1.',
      keyIdeas: [
        {
          heading: 'The 3 Biological Buffers You Must Memorize',
          body: '1) Bicarbonate (H₂CO₃ / HCO₃⁻, pKa ~6.1): PRINCIPAL BUFFER IN BLOOD (pH 7.4). Works well despite pKa 6.1 because lungs rapidly breathe off CO₂ (hyperventilation raises blood pH; hypoventilation lowers blood pH). 2) Phosphate (H₂PO₄⁻ / HPO₄²⁻, pKa ~7.2): PRINCIPAL INTRACELLULAR BUFFER inside cells. 3) Histidine side chains (pKa ~6.0): buffers inside proteins like hemoglobin.',
        },
        {
          heading: 'Choosing the Best Buffer & Buffer Capacity',
          body: 'To buffer at a target pH (e.g. pH 7.4 in 2025 Q10), always pick the conjugate pair whose pKa is CLOSEST to the target pH (within ±1 unit → Phosphate pKa 7.2 beats Tris pKa 8.1 and Acetate pKa 4.76!). Higher total molarity = higher buffer capacity.',
        },
      ],
      comparisonTable: {
        title: 'Key Biological & Laboratory Buffers',
        headers: ['Buffer Pair', 'pKa', 'Primary Role'],
        rows: [
          ['Bicarbonate (H₂CO₃ / HCO₃⁻)', '~6.1', 'Principal buffer in BLOOD plasma (open system via lungs)'],
          ['Phosphate (H₂PO₄⁻ / HPO₄²⁻)', '7.2 (or 6.86)', 'Principal buffer inside CELLS & pH 7.4 enzyme assays'],
          ['Histidine imidazole side chain', '6.0', 'Protein buffering near neutral pH (e.g. hemoglobin)'],
          ['Acetate (CH₃COOH / CH₃COO⁻)', '4.76', 'Classic acidic lab buffer (pH 3.8–5.8)'],
          ['HEPES / PIPES / Tris', '7.5 / 6.8 / 8.1', 'In vitro laboratory biochemistry buffers'],
        ],
      },
      examTraps: [
        '2022 Q35 asks “What is the principal buffer in blood?” → Bicarbonate (NOT phosphate! Phosphate is the principal buffer inside CELLS).',
        '2025 Q10 asks for the best buffer at pH 7.4: Phosphate (pKa 7.2, only 0.2 away) beats Tris (pKa 8.1, 0.7 away).',
      ],
      memoryHook: 'Blood = Bicarbonate (B for B); Cells = Phosphate; Best lab buffer = pKa closest to target pH!',
      linkedQuestionIds: ['2025-q10', '2022-q35'],
    },
    {
      id: 'm3-lo4',
      code: 'LO 3.4',
      officialText: 'Apply the Henderson–Hasselbalch equation to determine the pH of a solution',
      sourceSlide: 'Water and pH I · Slides 29–34',
      zeroPrereqIntuition:
        'Henderson–Hasselbalch is just a neat one-line calculator connecting three numbers: pH, pKa, and the ratio of conjugate base [A⁻] to weak acid [HA]. If you add a strong acid (HCl), first react it mole-for-mole with the base (A⁻ → HA), THEN plug the updated amounts into the equation!',
      keyIdeas: [
        {
          heading: 'Henderson–Hasselbalch Equation',
          body: 'Because the ratio [A⁻]/[HA] uses the same total volume for both species, you can plug in EITHER molarities OR total moles directly!',
          formula: 'pH = pKa + log₁₀([Conjugate Base A⁻] / [Weak Acid HA])',
        },
        {
          heading: 'The 2-Step Strong Acid / Strong Base Rule (Guaranteed Exam Q!)',
          body: '• Adding strong ACID (HCl, x moles): Base drops by x (A⁻ − x), Acid rises by x (HA + x).\n• Adding strong BASE (NaOH, x moles): Acid drops by x (HA − x), Base rises by x (A⁻ + x).\nThen evaluate pKa + log₁₀(new Base / new Acid)!',
        },
      ],
      workedExample: {
        title: 'Histidine Buffer + NaOH (2025 Q9)',
        problem:
          '500 mL of 0.20 M histidine buffer at pH 6.00 (pKa = 6.00). Add 5.0 mL of 2.0 M NaOH. Find the new pH.',
        steps: [
          'Total moles of histidine buffer = 0.500 L × 0.20 mol/L = 0.100 mol.',
          'At pH = pKa = 6.00, [Base] = [Acid], so we start with 0.050 mol Base (His) and 0.050 mol Acid (HisH⁺).',
          'Moles of strong base NaOH added = 0.0050 L × 2.0 mol/L = 0.010 mol OH⁻.',
          'NaOH converts Acid → Base: new Base = 0.050 + 0.010 = 0.060 mol; new Acid = 0.050 − 0.010 = 0.040 mol.',
          'pH = 6.00 + log₁₀(0.060 / 0.040) = 6.00 + log₁₀(1.5) = 6.00 + 0.176 = 6.18!',
        ],
        answer: '6.18 (Option C)',
        takeaway: 'Sanity check: adding NaOH (base) MUST raise the pH above 6.00! That immediately eliminates 5.82 and 6.00.',
      },
      examTraps: [
        'ALWAYS check which species is on TOP of the fraction! Base [A⁻] is on TOP, Acid [HA] is on BOTTOM. Also read 2022 Q36 carefully: it asked for the ratio of ACID to BASE (H₂PO₄⁻ / HPO₄²⁻), which is the RECIPROCAL of 10^(pH − pKa)!',
        'Remember log₁₀(2) ≈ 0.30! That instantly solves pH = 4.76 + 0.30 = 5.06 → [Base]/[Acid] = 2:1 (0.2 M sodium acetate / 0.1 M acetic acid — 2020 Q2, 2021 Q19, 2022 Q37!).',
      ],
      memoryHook: 'Add HCl → Base goes DOWN, Acid goes UP. Add NaOH → Base goes UP, Acid goes DOWN. Always Base/Acid inside log₁₀!',
      linkedQuestionIds: ['2025-q05', '2025-q09', '2024-q46', '2022-q36', '2022-q37'],
    },
    {
      id: 'm3-lo5',
      code: 'LO 3.5',
      officialText: 'Describe the principle of osmosis and osmolarity, and use the Van’t Hoff equation to determine osmotic pressure',
      sourceSlide: 'Water and pH II · Slides 2–7',
      zeroPrereqIntuition:
        'Water loves to dilute crowded neighborhoods. Across a membrane that lets water pass (via aquaporins) but blocks solutes, water always rushes toward whichever side has MORE total dissolved particles per liter—even if the molecules are different sizes.',
      keyIdeas: [
        {
          heading: 'Van’t Hoff Equation & Factor i',
          body: 'Osmotic pressure Π = i c R T. Here i is the Van’t Hoff dissociation factor: non-electrolytes (sucrose, glucose) stay whole (i = 1); NaCl and KCl split into 2 ions (i = 2); MgCl₂ and CaCl₂ split into 3 ions (i = 3). Total osmolarity = sum of (i × c) for all solutes!',
          formula: 'Π = i · c · R · T   |   Osmolarity = Σ (i · c)',
        },
        {
          heading: 'Tonicity & Why Cells Polymerize Glucose into Glycogen',
          body: 'Isotonic = equal osmolarity (required when isolating organelles like lysosomes!). Hypertonic = saltier outside → cell shrinks. Hypotonic = fresher outside → water rushes in → animal cell bursts (lysis), while plants resist with rigid cell walls. Storing 10,000 glucose molecules as ONE glycogen polymer cuts osmotic particle count 10,000-fold!',
        },
      ],
      workedExample: {
        title: 'Keeping a Purified Lysosome Intact (Lecture Worked Example)',
        problem: 'Inside a lysosome: 0.15 M KCl and 30 mM (0.03 M) NaCl. What external sucrose concentration makes it isotonic?',
        steps: [
          'KCl splits into 2 ions (i = 2): 0.15 M K⁺ + 0.15 M Cl⁻ = 0.30 Osm.',
          'NaCl splits into 2 ions (i = 2): 0.03 M Na⁺ + 0.03 M Cl⁻ = 0.06 Osm.',
          'Total internal osmolarity = 0.30 + 0.06 = 0.36 Osm.',
          'Sucrose does not dissociate (i = 1), so we need 0.36 M sucrose outside!',
        ],
        answer: '0.36 M sucrose',
        takeaway: 'Count every individual ion in solution, then match that total osmolarity with sucrose (i = 1).',
      },
      examTraps: [
        '0.10 M NaCl is NOT isotonic with 0.10 M sucrose! Because NaCl dissociates (i = 2), 0.10 M NaCl = 0.20 Osm, which is HYPERTONIC compared to 0.10 M sucrose (0.10 Osm).',
      ],
      memoryHook: 'Water follows particles (i × c), not mass! Sucrose i=1, NaCl i=2, CaCl₂ i=3.',
      linkedQuestionIds: ['2025-q07'],
    },
    {
      id: 'm3-lo6',
      code: 'LO 3.6',
      officialText: 'Determine the charge on an amino acid and understand how amino acids and protein side chains can act as buffers',
      sourceSlide: 'Water and pH II · Slides 8–9',
      zeroPrereqIntuition:
        'An amino acid is simply a small molecule wearing two (or three) built-in acid/base groups—each with its own pKa. Once amino acids are chained into a protein, their backbone –COOH and –NH₂ are locked inside peptide bonds, so only the side chains (especially Histidine, pKa 6.0) do the buffering.',
      keyIdeas: [
        {
          heading: 'Histidine Side-Chain Protonation Fraction at pH 7.3',
          body: 'Histidine has pK₁ = 1.8 (carboxyl), pKR = 6.0 (imidazole side chain), pK₂ = 9.2 (amino). At pH 7.3, carboxyl is 100% COO⁻, amino is 100% NH₃⁺, and only the imidazole side chain is near its pKa: log([His]/[HisH⁺]) = 7.3 − 6.0 = 1.3 → ratio = 10¹·³ ≈ 20:1 → ~95% unprotonated (neutral) and ~5% protonated (+1)!',
        },
        {
          heading: 'Inside a Polypeptide Chain',
          body: 'Only side chains (and the single free N-terminus and C-terminus) can donate/accept protons. Histidine (pKa 6.0) is the best physiological protein buffer near pH 7.',
        },
      ],
      examTraps: [
        'Watch histidine at pH 5.0 (2019 Q39): pH 5.0 is ABOVE pK₁ (1.8 → COO⁻) and BELOW BOTH pKR (6.0 → protonated imidazole +1) and pK₂ (9.2 → NH₃⁺ +1), giving a net charge of +1!',
      ],
      memoryHook: 'Check pH against EVERY pKa one by one: pH < pKa keeps the H⁺; pH > pKa loses the H⁺.',
      linkedQuestionIds: ['2025-q09', '2019-q39'],
    },
    {
      id: 'm3-lo7',
      code: 'LO 3.7',
      officialText: 'Describe how water can act as both a solvent and a reactant',
      sourceSlide: 'Water and pH II · Slides 10–11',
      zeroPrereqIntuition:
        'Water isn’t just the swimming pool where biochemistry happens—it actually enters and exits chemical reactions! Gluing building blocks together squeezes a water molecule OUT (condensation); breaking polymers apart pushes a water molecule IN (hydrolysis).',
      keyIdeas: [
        {
          heading: 'Condensation vs. Hydrolysis',
          body: 'Condensation (building peptide bonds, glycosidic bonds, ester bonds, phosphodiester bonds) REMOVES H₂O and is thermodynamically ENDERGONIC (uphill, needs enzyme activation like ATP). Hydrolysis (digestion, ATP breakdown) ADDS H₂O to split a bond and is EXERGONIC (downhill).',
        },
        {
          heading: 'Metabolic Water & Photosynthesis',
          body: 'Oxidizing glucose or fats produces huge amounts of “metabolic water” (which sustains desert animals like camels). In reverse, photosynthetic organisms split water as the universal electron donor to release O₂.',
        },
      ],
      examTraps: [
        'Condensation = endergonic (+ΔG, makes water); Hydrolysis = exergonic (−ΔG, consumes water).',
      ],
      memoryHook: 'Build a polymer = squeeze H₂O out (Condensation, uphill); Break a polymer = cut with H₂O (Hydrolysis, downhill).',
      linkedQuestionIds: ['2024-q20'],
    },
  ],
  oneMinuteRecall: [
    'Water is sp³ bent (104.5°), forms 4 H-bonds in open ice (less dense → floats), and drives the hydrophobic effect via solvent entropy (+ΔS).',
    'pH = −log₁₀[H⁺], Kw = 10⁻¹⁴, lower pKa = stronger acid. Below pKa → protonated; above pKa → deprotonated.',
    'Principal blood buffer = Bicarbonate (open system via lungs); principal intracellular buffer = Phosphate; protein buffer = Histidine (pKa 6.0).',
    'Henderson–Hasselbalch: pH = pKa + log₁₀([Base]/[Acid]). Always neutralize added HCl or NaOH FIRST before taking the log!',
    'Osmosis: Π = icRT; water moves toward higher osmolarity (i × c). Polymerizing glucose into glycogen slashes osmotic stress.',
  ],
};
