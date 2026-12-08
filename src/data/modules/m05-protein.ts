import type { ModuleData } from '@/types/atlas';

export const module05Protein: ModuleData = {
  slug: 'protein-structure',
  number: 5,
  title: 'Protein Structure, Folding & Structural Methods',
  shortTitle: 'Protein Structure',
  lecturer: 'Prof. Heidi G. S. Ling',
  track: 'ling',
  examWeight: '~6–9 Qs / exam (heavily tested diagrams!)',
  estimatedMinutes: 60,
  tagline: 'From rigid planar peptide bonds and Ramachandran φ/ψ plots to α-helices, β-sheets, collagen, misfolding diseases, Cryo-EM & AlphaFold.',
  bigPicture:
    'A protein begins as a limp ribbon of amino acids, yet within milliseconds it folds into a precise 3D molecular machine. Why? Because the peptide bond between residues is locked flat, only two hinge angles (φ and ψ) can spin per amino acid, and water shoves oily side chains into the core while backbone hydrogen bonds zip up α-helices and β-sheets.',
  prerequisiteReset: [
    {
      term: 'Peptide bond',
      plainMeaning: 'The covalent C–N link joining one amino acid’s α-carboxyl to the next amino acid’s α-amino group (formed by peptidyl transferase in the ribosome).',
    },
    {
      term: 'Backbone vs. Side chain',
      plainMeaning: 'The backbone is the repeating …–N–Cα–C–N–Cα–C–… spine; side chains (R groups) hang off every Cα like charms on a bracelet.',
    },
    {
      term: 'Torsion / Dihedral angle (φ, ψ)',
      plainMeaning: 'How far a single bond is twisted (from −180° to +180°). Think of two flat cards joined at a swivel pin (Cα): φ twists the N–Cα hinge, ψ twists the Cα–C hinge.',
    },
    {
      term: 'Steric clash',
      plainMeaning: 'Two atoms bumping into the same space! Just like your elbow can’t bend backward, most φ/ψ angle combos cause backbone atoms to collide and are forbidden.',
    },
    {
      term: 'Native conformation',
      plainMeaning: 'The single properly folded, biologically active 3D shape of a protein (proved by Anfinsen’s RNase A experiment to be encoded directly in the primary amino acid sequence).',
    },
  ],
  visualizerTitle: 'Ramachandran φ/ψ Studio & α-Helix Geometry Builder',
  visualizerSubtitle:
    'Drag a point across an interactive Ramachandran plot to inspect steric clashes (0°/0°, 0°/180°, 180°/0°) vs. allowed α-helix and β-sheet zones, inspect Newman φ vs. ψ signs, and type any peptide to map i→i+4 H-bonds, turns, and transmembrane hydrophobicity.',
  visualizerChallenges: [
    {
      prompt: 'In the Ramachandran plot, click (φ=0°, ψ=0°), (0°, 180°), and (180°, 0°), then click (−60°, −60°) (2025 Q19). Which single one is allowed in real proteins?',
      reveal:
        'Only φ = −60°, ψ = −60° is allowed (right-handed α-helix in the lower-left quadrant)! The three combinations with 0° all cause severe backbone clashes (O···H at 0°/0°, O···O at 0°/180°, H···H at 180°/0°).',
    },
    {
      prompt: 'Switch to the α-Helix Builder and load ALAKEKLAQKEKLSC (2024 Q3). Which residue’s amide N–H forms a hydrogen bond with the carbonyl C=O of the first K (position 4)?',
      reveal:
        'Count i + 4! Position 4 (K) + 4 = position 8 → A! (4:K → 5:E → 6:K → 7:L → 8:A). Every α-helix H-bond connects C=O of residue i to N–H of residue i+4.',
    },
  ],
  learningOutcomes: [
    {
      id: 'm5-lo1',
      code: 'LO 5.1',
      officialText: 'Describe the different levels of protein structure: primary, secondary, tertiary, and quaternary',
      sourceSlide: 'Protein Structure 1 · Slides 3–8 & Protein 2–3 · Slides 21–24',
      zeroPrereqIntuition:
        'Think of writing a book: letters in order = Primary (1°); local folds like spirals & pleated pages = Secondary (2°); one complete folded origami crane = Tertiary (3°); several cranes locked together into a mobile = Quaternary (4°).',
      keyIdeas: [
        {
          heading: 'Anfinsen’s Dogma & The 4 Structural Levels',
          body: 'Christian Anfinsen (1972 Nobel) unfolded Ribonuclease A and showed it refolded on its own once denaturants were removed → primary sequence determines 3D native structure!\n• 1° Primary: linear amino acid sequence (N→C, peptide bonds).\n• 2° Secondary: local repeating backbone folds (α-helices, β-sheets, β-turns) stabilized by BACKBONE H-bonds.\n• 3° Tertiary: full 3D fold of ONE polypeptide chain (e.g. GFP, myoglobin).\n• 4° Quaternary: assembly of 2+ separate polypeptide subunits (e.g. hemoglobin α₂β₂, antibodies, collagen).',
        },
        {
          heading: 'Motifs vs. Domains (Supersecondary Bridge)',
          body: 'A motif (helix-turn-helix, β-hairpin, Greek key, β-α-β, zinc finger) is a small recognizable pattern that is NOT stable by itself. When motifs pack into a compact, independently folding functional unit, they form a domain.',
        },
      ],
      workedExample: {
        title: 'Counting Peptide Bonds & Identifying Structural Levels (2022 Q5 & 2021 Q27)',
        problem: '(A) How many peptide bonds link a linear octapeptide (8 residues)? (B) Hemoglobin is built from two α-chains and two β-chains (α₂β₂). What highest level of structure does this describe?',
        steps: [
          '(A) Imagine 8 train cars connected by couplers: every linear chain of n amino acids always has (n − 1) peptide bonds → 8 − 1 = 7 peptide bonds!',
          '(B) Because hemoglobin combines FOUR separate polypeptide chains (subunits) into one functional complex, it exhibits 4° QUATERNARY structure. (By contrast, single-chain Myoglobin stops at 3° tertiary structure!)',
        ],
        answer: '(A) 7 peptide bonds  |  (B) Quaternary (4°) structure',
        takeaway: 'Linear peptide bonds = n − 1 (never n!); Quaternary (4°) ALWAYS requires ≥ 2 separate polypeptide chains.',
      },
      examTraps: [
        'A functional single-chain protein (like myoglobin or GFP) has 1°, 2°, and 3° structure—it does NOT have quaternary structure!',
        'Count peptide bonds carefully: a chain of n amino acids has (n − 1) peptide bonds (e.g., 8 amino acids = 7 peptide bonds, 2022 Q5).',
      ],
      memoryHook: '1° = sequence, 2° = local backbone H-bonds, 3° = whole single chain, 4° = multiple subunits.',
      linkedQuestionIds: ['2021-q27', '2022-q05'],
    },
    {
      id: 'm5-lo2',
      code: 'LO 5.2',
      officialText: 'Describe the nature and properties of the peptide bond',
      sourceSlide: 'Protein Structure 1 · Slides 9–14',
      zeroPrereqIntuition:
        'Even though a peptide bond is drawn as a single C–N line, the nitrogen’s lone pair sneaks into the nearby C=O double bond (resonance). That gives the C–N bond ~40% double-bond character—locking 6 atoms onto a stiff flat playing card!',
      keyIdeas: [
        {
          heading: 'Planar, Rigid & Almost Always Trans',
          body: 'Peptidyl transferase (ribosomal enzyme, 2024 Q14) links the α-carboxyl of residue i to the α-amino of residue i+1. Resonance keeps the peptide bond rigid and planar (ω = 180° trans keeps bulky Cα side chains on opposite sides).',
        },
        {
          heading: 'The Proline Cis Exception',
          body: 'Because Proline’s ring already wraps back onto its nitrogen, trans and cis clash almost equally—so **Proline** is the amino acid where cis peptide bonds (ω = 0°) are frequently observed (~6–10%, 2023 Q2!).',
        },
      ],
      examTraps: [
        '2022 Q3 (Glutamylcysteine dipeptide): A normal peptide bond uses the α-carboxyl of glutamate—NOT its γ-carboxyl side chain!',
        '2024 Q14: Which enzyme forms peptide bonds? Peptidyl transferase (NOT peptidylprolyl isomerase, which flips cis/trans proline!).',
      ],
      memoryHook: 'Peptide bond = partial double bond → flat, rigid, trans (180°), except Proline (cis!).',
      linkedQuestionIds: ['2024-q14', '2023-q02', '2021-q08'],
    },
    {
      id: 'm5-lo3',
      code: 'LO 5.3',
      officialText: 'Explain the conformational flexibility of the peptide backbone',
      sourceSlide: 'Protein Structure 1 · Slides 12–15',
      zeroPrereqIntuition:
        'Since each peptide bond is a stiff playing card, how can a protein bend at all? Because the two single bonds flanking each Cα atom act as swivel hinges: Phi (φ) on the left (N–Cα) and Psi (ψ) on the right (Cα–C).',
      keyIdeas: [
        {
          heading: 'Phi (φ) vs. Psi (ψ) — Never Mix Them Up!',
          body: 'Follow the backbone N → Cα → C′:\n• **φ (Phi)** = rotation around the **N–Cα** bond (defined by backbone atoms C′–N–Cα–C′).\n• **ψ (Psi)** = rotation around the **Cα–C′** bond (defined by backbone atoms N–Cα–C′–N).',
          formula: 'Backbone: … — C′ — [N —φ— Cα —ψ— C′] — N — …',
        },
        {
          heading: 'Reading Newman Projections on HKU Exams (2025 Q21 & 2024 Q4!)',
          body: 'Step 1: Look at the central overlapping circles to see which bond you are looking down! N in front of Cα = **φ (phi)**! Cα in front of C′ = **ψ (psi)**!\nStep 2: Find the sign: rotating from the FRONT bond to the BACK bond **clockwise = positive (+)**; **counterclockwise = negative (−)**!',
        },
      ],
      workedExample: {
        title: 'Decoding a Newman Projection in 10 Seconds (2025 Q21 & 2024 Q4)',
        problem: 'A Newman projection looks down the N → Cα bond (N atom in front, Cα circle behind). The front C′ bond points straight up (12 o’clock), and the back C′ bond points to roughly 7:30 (130° counterclockwise from front). Identify the torsion angle name and signed value.',
        steps: [
          'Step 1 — Identify the axis bond: looking down N → Cα ALWAYS defines φ (phi)! (If Cα were in front of C′, it would be ψ!)',
          'Step 2 — Locate the two main-chain reference bonds: front C′ (12 o’clock) → back C′ (~7:30).',
          'Step 3 — Check rotation direction from FRONT to BACK: moving from 12 o’clock to 7:30 goes COUNTERCLOCKWISE → negative sign (−)!',
        ],
        answer: 'φ = −130° (2025 Q21 exact logic; in 2024 Q4, looking down Cα → C′ gave ψ = −130°!)',
        takeaway: 'Two-step reflex: (1) N–Cα = φ, Cα–C′ = ψ; (2) Front → Back Clockwise = +, Counterclockwise = −!',
      },
      examTraps: [
        'In 2025 Q21, the Newman projection looks down N→Cα (= φ) and rotates counterclockwise from front C′ to back C′ by 130° → φ = −130°!',
        'In 2024 Q4, the Newman projection looks down Cα→C′ (= ψ) and rotates counterclockwise from front N to back N by 130° → ψ = −130°!',
      ],
      memoryHook: 'Alphabetical order along N → Cα → C: Phi (N–Cα) comes before Psi (Cα–C). Front-to-back Clockwise = +, Counterclockwise = −.',
      linkedQuestionIds: ['2025-q21', '2024-q04', '2023-q04', '2021-q09', '2019-q05'],
    },
    {
      id: 'm5-lo4',
      code: 'LO 5.4',
      officialText: 'Explain the purpose and significance of the Ramachandran plot in protein structure analysis',
      sourceSlide: 'Protein Structure 1 · Slides 16–18',
      zeroPrereqIntuition:
        'A Ramachandran plot is simply a map of every possible (φ, ψ) twist angle from −180° to +180°. Colored islands mark safe angles where atoms fit nicely; the giant white ocean marks “crash zones” where atoms smash into each other.',
      keyIdeas: [
        {
          heading: 'Allowed Islands vs. Forbidden Clashes',
          body: '• Right-handed α-helix: lower-left quadrant (φ ≈ −60°, ψ ≈ −45° to −60°).\n• β-sheets (antiparallel & parallel): upper-left quadrant (antiparallel φ ≈ −135°, ψ ≈ +135°; parallel φ ≈ −120°, ψ ≈ +120°).\n• Left-handed α-helix: small upper-right island (φ ≈ +60°, ψ ≈ +50° — mostly Glycine!).\n• Forbidden steric clashes: (0°, 0°) = O···H clash; (0°, 180°) = O···O clash; (180°, 0°) = H···H clash.',
        },
        {
          heading: 'Glycine vs. Proline Extremes',
          body: 'Glycine (tiny –H side chain) has the MOST allowed conformations on the Ramachandran plot (2022 Q9) and can easily sit in left-handed helices (2021 Q3). Proline (locked ring) is the MOST restricted (φ locked near −60°).',
        },
      ],
      examTraps: [
        'Axes check: φ (phi) is on the horizontal X-axis; ψ (psi) is on the vertical Y-axis.',
        '2025 Q19: (−60°, −60°) is ALLOWED (α-helix); (0°, 0°), (0°, 180°), and (180°, 0°) are all FORBIDDEN!',
      ],
      memoryHook: 'Lower-left (−, −) = right α-helix; Upper-left (−, +) = β-sheet; Upper-right (+, +) = left α-helix; anything with 0° clashes!',
      linkedQuestionIds: ['2025-q19', '2023-q08', '2022-q09', '2021-q03', '2019-q08'],
    },
    {
      id: 'm5-lo5',
      code: 'LO 5.5',
      officialText: 'Identify the major forces that stabilize protein structure',
      sourceSlide: 'Protein Structure 1 · Slides 19–21 & Protein 2–3 · Slide 25',
      zeroPrereqIntuition:
        'A soluble globular protein folds like a waterproof jacket turned inside-out: oily hydrophobic side chains bury in the core (driven by water wanting freedom!), while polar and charged side chains face outside to interact with water and form salt bridges and H-bonds.',
      keyIdeas: [
        {
          heading: 'The 5 Stabilizing Forces',
          body: '1) Hydrophobic interaction: MAIN DRIVING FORCE for folding globular proteins (2020 Q39) — nonpolar residues bury inside to free ordered water cages (+ΔS).\n2) Hydrogen bonds: hold α-helices and β-sheets together and link polar side chains.\n3) Ionic bonds (salt bridges): oppositely charged side chains (Arg⁺/Lys⁺ with Asp⁻/Glu⁻).\n4) Disulfide bonds: covalent S–S bridges between two Cysteine residues (especially in secreted/extracellular proteins like insulin & antibodies).\n5) Van der Waals forces: tight short-range packing inside the core.',
        },
        {
          heading: 'Slide Strength Ranking',
          body: 'Note Prof. Ling’s textbook vacuum ranking on the slide: Ionic > Covalent > Hydrogen bond > Hydrophobic interaction > Van der Waals — while in aqueous solution, the collective hydrophobic effect is the primary thermodynamic driving force for globular folding.',
        },
      ],
      examTraps: [
        '2020 Q39: Main driving force for folding of a globular protein = Hydrophobic interaction!',
        '2019 Q4: Which peptide sits in a protein core? Pick the one with ALL hydrophobic residues (Ile-Leu-Phe-Val-Ala-Leu-Leu).',
      ],
      memoryHook: 'Hydrophobic effect DRIVES globular folding; H-bonds lock 2° structure; Disulfides staple secreted proteins.',
      linkedQuestionIds: ['2020-q39', '2019-q04', '2019-q06'],
    },
    {
      id: 'm5-lo6',
      code: 'LO 5.6',
      officialText: 'Differentiate between α-helices and β-sheets in terms of hydrogen bonding, geometry, and amino acid preferences',
      sourceSlide: 'Protein Structure 2 & 3 · Slides 3–20',
      zeroPrereqIntuition:
        'An α-helix is a tight clockwise spiral staircase with side chains sticking outward like handrails; a β-sheet is an accordion-folded ribbon where side chains flip up-down-up-down so one face can be oily and the other watery.',
      keyIdeas: [
        {
          heading: 'α-Helix Numbers & Rules (TESTED EVERY YEAR!)',
          body: '• Right-handed spiral: **3.6 residues per turn**, **1.5 Å rise/residue**, **5.4 Å pitch** (3.6 × 1.5 = 5.4 Å, 2021 Q6!).\n• H-bond pattern: **C=O of residue i → N–H of residue i+4**! For an n-residue α-helix, total backbone H-bonds = **n − 4** (e.g. 8 residues = 4 H-bonds, 2022 Q6). Compare with a tighter **3₁₀-helix**: i → i+3, so total H-bonds = **n − 3** (9 residues = 6 H-bonds, 2025 Q29!).\n• Same-side residues: spaced by **3 or 4** (e.g. i, i+3, i+4, i+7!).\n• Charge repulsion: a helix of 20 Lysines repels itself at pH 7 (all +1), and becomes MOST stable at **pH 11** (above pKR 10.5 → all neutral! 2022 Q11!).\n• Helix breakers: **Proline** (kink + no amide H) and **Glycine** (too flexible).',
          formula: 'Turns = n / 3.6  |  α-helix H-bonds = n − 4  |  3₁₀ H-bonds = n − 3',
        },
        {
          heading: 'β-Sheets & β-Turns',
          body: '• Side chains alternate UP and DOWN every residue → an **amphipathic β-strand** alternates polar-nonpolar-polar-nonpolar (e.g. Glu-Ala-Lys-Phe-Ser-Ile-Ser-Ile-Asp, 2023 Q9!).\n• **Antiparallel β-sheets** have straight, linear H-bonds (stronger); **Parallel β-sheets** have angled H-bonds (weaker). Favored by β-branched (Val, Ile, Thr) and bulky aromatic residues.\n• **β-turns** (4 residues, H-bond from i to i+3): **Type I** prefers **Proline at position 2** (e.g. Asp-Pro-Ser-Gly, 2025 Q30!); **Type II** prefers **Glycine at position 3**.',
        },
      ],
      comparisonTable: {
        title: 'α-Helix vs. β-Sheet vs. β-Turn',
        headers: ['Feature', 'α-Helix', 'β-Sheet', 'β-Turn (4 res)'],
        rows: [
          ['H-Bonding', 'Intra-chain C=O(i) → N–H(i+4)', 'Inter-strand (parallel or antiparallel)', 'C=O(i) → N–H(i+3)'],
          ['Side-chain pattern', 'Project outward; same side every 3–4 res', 'Alternate up/down every 1 residue', 'Sharp 180° hairpin reversal'],
          ['Favored residues', 'Ala, Leu, Met, Glu', 'Val, Ile, Thr, Phe, Tyr, Trp', 'Type I: Pro at pos 2; Type II: Gly at pos 3'],
          ['Disfavored / Breakers', 'Proline (ring/no H), Glycine (flexible)', 'Proline disrupts strand geometry', 'Bulky steric clashes at pos 3 (Type II)'],
        ],
      },
      workedExample: {
        title: 'Mastering All 3 Helix Calculations (2025 Q29, 2024 Q3 & 2022 Q8)',
        problem: '(A) How many turns are in a 36-residue α-helix and how long is it? (B) In α-helix ALAKEKLAQKEKLSC, which residue’s N–H H-bonds to the C=O of residue 4 (K)? (C) How many backbone H-bonds exist in a 9-residue 3₁₀-helix?',
        steps: [
          '(A) Turns = n / 3.6 = 36 / 3.6 = 10 turns! Length = 36 × 1.5 Å = 54 Å (or 10 turns × 5.4 Å/turn = 54 Å!).',
          '(B) α-helix always links C=O(i) → N–H(i + 4): residue 4 (K) + 4 = residue 8! Count letters: 1:A 2:L 3:A 4:K 5:E 6:K 7:L 8:A → Alanine (A8)!',
          '(C) TRAP WATCH (2025 Q29!): A 3₁₀-helix bonds i → i + 3 (NOT i + 4!), so H-bonds = n − 3 = 9 − 3 = 6 H-bonds!',
        ],
        answer: '(A) 10 turns (54 Å)  |  (B) Ala-8 (A)  |  (C) 6 H-bonds (3₁₀-helix uses n − 3!)',
        takeaway: 'Always verify whether the prompt says α-helix (n − 4) or 3₁₀-helix (n − 3), and remember 3.6 × 1.5 = 5.4 Å!',
      },
      examTraps: [
        '2025 Q29: Watch carefully! It asks for a **3₁₀-helix** (NOT an α-helix!) of 9 residues: 3₁₀ bonds i to i+3, so 9 − 3 = 6 H-bonds!',
        '2025 Q30: Type I β-turn = Pro at position 2 (Asp-**Pro**-Ser-Gly). Don’t pick Pro at position 3!',
        '2023 Q9: Amphipathic β-strand alternates hydrophobic/hydrophilic EVERY residue (1-2-1-2), NOT in blocks!',
      ],
      memoryHook: 'α-helix = 3.6 res/turn, 5.4 Å, i→i+4 (n−4); 3₁₀ = i→i+3 (n−3); Type I turn = Pro-2, Type II = Gly-3.',
      linkedQuestionIds: ['2025-q29', '2025-q30', '2024-q03', '2024-q08', '2023-q05', '2023-q06', '2023-q07', '2023-q09', '2022-q06', '2022-q08', '2022-q11', '2021-q06'],
    },
    {
      id: 'm5-lo7',
      code: 'LO 5.7',
      officialText: 'Relate protein structure, folding, and stability to protein function',
      sourceSlide: 'Protein Structure 2 & 3 · Slides 16–17, 26–28',
      zeroPrereqIntuition:
        'Shape IS function. Compact water-soluble balls (globular proteins) act as enzymes, transporters, and antibodies; tough insoluble cables (fibrous proteins like collagen) give bones and tendons steel-like tensile strength; and hollow β-barrels (VDAC) act as pores through membranes.',
      keyIdeas: [
        {
          heading: 'Globular vs. Fibrous Proteins & Collagen Triple Helix',
          body: '• Globular (compact, soluble, metabolic roles: hemoglobin, myoglobin, antibodies).\n• Fibrous (long, insoluble, structural: keratin, elastin, collagen).\n• **Type I Collagen** (~90% of human collagen): repeating **Gly–X–Y** motif (X ≈ Proline, Y ≈ 4-Hydroxyproline). Three left-handed helical chains (3 residues/turn) twist into a tight triple helix. **Glycine must be every 3rd residue** because only its single H fits inside the crowded center!',
        },
        {
          heading: 'Transmembrane Proteins (α-Helices & β-Barrels)',
          body: 'A single-pass transmembrane α-helix has ~20 consecutive hydrophobic residues (positive Kyte–Doolittle: L, I, V, F, A, M) flanked by hydrophilic loops facing water (2024 Q6, 2022 Q4). Multi-strand β-barrels like **VDAC** form aqueous pores in the outer mitochondrial membrane.',
        },
      ],
      workedExample: {
        title: 'Reading a Kyte–Doolittle Hydropathy Plot (2024 Q6)',
        problem: 'A membrane protein’s Kyte–Doolittle plot stays mostly negative (−1 to −3), except for ONE broad plateau above +2.0 stretching from residue 42 to residue 62. What structural feature sits at residues 42–62?',
        steps: [
          'Step 1 — Check the sign: Positive Kyte–Doolittle (> +1.6) = strongly HYDROPHOBIC (water-hating / lipid-loving) residues like I, V, L, F, M, A.',
          'Step 2 — Check the span length: 62 − 42 = 20 residues. In an α-helix (1.5 Å/residue), 20 × 1.5 Å = 30 Å — the EXACT thickness of a phospholipid bilayer’s oily core!',
          'Step 3 — Count peaks: 1 broad positive peak of ~20 residues = a single-pass transmembrane α-helix! (7 such peaks = a 7-TM GPCR!)',
        ],
        answer: 'A single transmembrane α-helix spanning the hydrophobic membrane core',
        takeaway: 'Positive K&D peak (~20 residues wide) = 30 Å oily transmembrane α-helix!',
      },
      examTraps: [
        '2024 Q16 shows the repeating chemical structure of Gly–Pro–Hydroxyproline → immediately recognize it as Collagen (“A triple-helical fibrous protein”, NOT an α-helix or hair coiled coil!).',
      ],
      memoryHook: 'Collagen = Gly–Pro–Hyp triple helix (Gly fits the tiny core; Pro locks the extended twist).',
      linkedQuestionIds: ['2024-q06', '2024-q16', '2022-q04', '2021-q05'],
    },
    {
      id: 'm5-lo8',
      code: 'LO 5.8',
      officialText: 'Explain how protein misfolding can lead to loss of function or disease',
      sourceSlide: 'Protein Structure 1 · Slides 4–5 & Protein 2–3 · Slides 12, 29–30, 34–36',
      zeroPrereqIntuition:
        'Change just ONE letter in a protein’s sequence and a hydrophilic surface can turn into a sticky hydrophobic velcro patch, a helix can snap, or a drug can stop fitting its binding pocket.',
      keyIdeas: [
        {
          heading: '4 Clinical Misfolding / Mutation Case Studies from Prof. Ling’s Slides',
          body: '1) **Sickle Cell Anemia (HBB Glu6Val)**: Replaces charged polar Glutamate with hydrophobic Valine on hemoglobin’s surface → creates a sticky hydrophobic patch → subunits polymerize into stiff fibers → sickle RBCs.\n2) **Osteogenesis Imperfecta (Brittle Bone Disease)**: COL1A1/COL1A2 mutation swaps Glycine in collagen’s Gly-X-Y repeat for a bulkier amino acid (e.g. Cys) → triple helix cannot close → fragile bones.\n3) **Hurler Syndrome**: IDUA mutation (e.g. Lys469Pro) introduces a helix-breaking Proline into a lysosomal enzyme → GAGs accumulate in lysosomes.\n4) **PNH & Eculizumab Resistance (C5 R885H)**: Complement C5 polymorphism replaces bulky Arg885 with smaller Histidine → disrupts binding pocket for the anti-C5 antibody drug Eculizumab.',
        },
      ],
      examTraps: [
        'Know the EXACT amino acid swap in Sickle Cell (Glu6 → Val = negative polar to nonpolar hydrophobic!) and Osteogenesis Imperfecta (Gly → bulkier residue in Gly-X-Y collagen).',
      ],
      memoryHook: 'Sickle = Glu→Val sticky patch; OI = Gly lost in collagen; Hurler = Pro breaks helix; Eculizumab = R885H shrinks pocket.',
      linkedQuestionIds: ['2024-q16', '2020-q01'],
    },
    {
      id: 'm5-lo9',
      code: 'LO 5.9',
      officialText: 'Understand the major methods to elucidate protein structure',
      sourceSlide: 'Protein Structure 2 & 3 · Slides 31–40',
      zeroPrereqIntuition:
        'Proteins are far too small for a regular light microscope. Scientists either bounce X-rays off protein crystals, flash-freeze single molecules in glassy ice under an electron beam (Cryo-EM), read atomic magnets in liquid (NMR), or let AI predict the fold from sequence (AlphaFold).',
      keyIdeas: [
        {
          heading: 'Experimental vs. Computational Methods',
          body: '• **X-ray crystallography**: atomic-resolution 3D structure, BUT requires growing ordered crystals (hard for flexible or membrane proteins).\n• **Cryo-EM (2017 Nobel — Dubochet, Frank, Henderson)**: flash-freezes proteins in vitreous ice at near-atomic resolution (2–4 Å); **NO crystallization needed** — ideal for large complexes and membrane proteins (e.g. complement C5 convertase).\n• **NMR spectroscopy**: 3D structure + dynamics in solution (best for small proteins).\n• **Circular Dichroism (CD)**: measures secondary structure (% α-helix vs. β-sheet) & folding.\n• **AI Structure Prediction & Design (2024 Nobel)**: **AlphaFold** (Hassabis & Jumper — predicts 3D shape from sequence in minutes, e.g. bacterial ArnA) and **Rosetta** (David Baker — designs brand-new proteins like small-molecule sensors).',
        },
      ],
      comparisonTable: {
        title: 'Choosing the Right Protein Structure Method',
        headers: ['Method', 'Output', 'Key Advantage / Bottleneck'],
        rows: [
          ['X-ray Crystallography', 'High-res atomic 3D model', 'Needs ordered crystals (hard for membrane/flexible proteins)'],
          ['Cryo-EM (2017 Nobel)', 'Near-atomic 3D (2–4 Å)', 'NO crystals! Vitreous ice; great for large/membrane complexes'],
          ['NMR Spectroscopy', '3D structure + motion in solution', 'Captures dynamics in water; limited to smaller proteins'],
          ['Circular Dichroism (CD)', '% α-helix / β-sheet', 'Fast folding check; no atomic coordinates'],
          ['AlphaFold / Rosetta (2024 Nobel)', 'Predicted 3D / Designed proteins', 'Minutes instead of years; needs experimental verification'],
        ],
      },
      examTraps: [
        'Cryo-EM bypasses the crystallization bottleneck of X-ray crystallography by flash-freezing native proteins in vitreous (non-crystalline) ice.',
      ],
      memoryHook: 'X-ray = needs crystals; Cryo-EM = vitreous ice, no crystals (2017 Nobel); AlphaFold/Rosetta = AI fold & design (2024 Nobel).',
      linkedQuestionIds: ['2024-q16'],
    },
  ],
  oneMinuteRecall: [
    'Peptide bond = planar, rigid (~40% double-bond resonance), trans (except Proline cis), made by peptidyl transferase.',
    'Backbone hinges: φ = N–Cα, ψ = Cα–C. Ramachandran: (−60,−60) α-helix; (−135,+135) β-sheet; (0,0)/(0,180)/(180,0) forbidden; Glycine widest.',
    'α-helix: 3.6 res/turn, 5.4 Å pitch, i→i+4 (n−4 H-bonds); 3₁₀-helix: i→i+3 (n−3 H-bonds). Breakers: Pro, Gly.',
    'Type I β-turn: Pro at pos 2; Type II: Gly at pos 3. Collagen: Gly–X–Y triple helix (post-translational hydroxyproline).',
    'Hydrophobic effect drives globular folding; Cryo-EM needs no crystals (vitreous ice); AlphaFold/Rosetta won 2024 Nobel.',
  ],
};
