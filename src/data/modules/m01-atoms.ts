import type { ModuleData } from '@/types/atlas';

export const module01Atoms: ModuleData = {
  slug: 'atoms-bonds',
  number: 1,
  title: 'Atomic & Molecular Foundations',
  shortTitle: 'Atoms & Bonds',
  lecturer: 'Prof. Julian A. Tanner',
  track: 'tanner',
  examWeight: '~1–2 Qs / exam (guaranteed skeletal mass Q)',
  estimatedMinutes: 35,
  tagline: 'Why carbon builds 3D shapes, why double bonds cannot spin, and how to read any chemical drawing.',
  bigPicture:
    'Everything in biochemistry—DNA, proteins, sugars, fats, and medicines—is made from just six main kinds of atoms stitched together by shared electrons. Once you understand how many bonds each atom wants to make and whether a bond can spin freely or is locked flat, you can read any biological molecule like a blueprint instead of memorizing shapes blindly.',
  prerequisiteReset: [
    {
      term: 'Valence electrons',
      plainMeaning: 'The electrons in an atom’s outermost layer. Only these outer electrons take part in chemical bonding.',
    },
    {
      term: 'Covalent bond',
      plainMeaning: 'Two atoms sharing a pair of outer electrons so both feel “full” and stable. One shared pair = single bond; two pairs = double bond.',
    },
    {
      term: 'Orbital',
      plainMeaning: 'Not a planetary track! An orbital is a 3D cloud showing the region where an electron is most likely to be found (max 2 electrons per orbital).',
    },
    {
      term: 'Electronegativity',
      plainMeaning: 'How greedily an atom pulls shared electrons toward itself. Oxygen (O) and Nitrogen (N) pull much harder than Carbon (C) or Hydrogen (H).',
    },
    {
      term: 'Skeletal formula',
      plainMeaning: 'Organic chemistry shorthand: every unlabeled corner or line end is a Carbon atom, and enough invisible Hydrogens are attached so every Carbon has exactly 4 bonds.',
    },
  ],
  visualizerTitle: 'Orbital Hybridization, Bond Rotation & Skeletal Mass Lab',
  visualizerSubtitle:
    'Switch between sp³, sp², and sp carbon geometries, try rotating a single σ bond vs. a locked double (σ + π) bond, and practice decoding real HKU past-paper drug skeletal structures atom by atom.',
  visualizerChallenges: [
    {
      prompt: 'Try rotating the C=C double bond in the visualizer. Why does it refuse to spin freely?',
      reveal:
        'A double bond has a side-by-side π (pi) bond sitting above and below the atoms. Twisting the bond would snap that parallel p-orbital overlap—requiring a huge burst of energy. That is why cis/trans fats and planar peptide bonds stay locked!',
    },
    {
      prompt: 'Switch to the Skeletal Mass Counter and click Tramadol (2025 Q1). How many hydrogens are hidden on a cyclohexane ring corner with two ring bonds and no other labels?',
      reveal:
        'Carbon always makes 4 bonds. Two bonds are already drawn to neighboring ring carbons, so 4 − 2 = 2 invisible hydrogens (a –CH₂– group) sit on that corner.',
    },
  ],
  learningOutcomes: [
    {
      id: 'm1-lo1',
      code: 'LO 1.1',
      officialText: 'Categorise elements from the periodic table important for biochemistry',
      sourceSlide: 'From Atoms to Amino Acids · Slides 4–7',
      zeroPrereqIntuition:
        'Think of a cell like a building: 99% of the structure is built from just 6 bulk materials (C, H, N, O, P, S). A handful of dissolved salts (Na⁺, K⁺, Ca²⁺, Mg²⁺, Cl⁻) run the electricity and plumbing, and tiny trace metals (Fe, Zn, Cu, Se, I) act as specialized tools inside proteins.',
      keyIdeas: [
        {
          heading: 'The 6 Bulk Elements — CHNOPS (~99% of living mass)',
          body: 'Hydrogen (1 bond), Oxygen (2 bonds), Nitrogen (3 bonds), Carbon (4 bonds), Phosphorus (5 bonds in phosphate), and Sulfur (2 bonds). Carbon is the master scaffold because 4 bonds let it build chains, branches, and 3D rings with intermediate electronegativity.',
        },
        {
          heading: 'Essential Ions (Electrolytes)',
          body: 'Na⁺, K⁺, Ca²⁺, Mg²⁺, and Cl⁻ maintain osmotic balance and electrical signals across cell membranes. Crucial BIOC1600 link: Mg²⁺ shields the crowded negative charges on ATP’s phosphate tail so enzymes can handle ATP.',
        },
        {
          heading: 'Trace Elements (Tiny amounts, indispensable jobs)',
          body: 'Iron (Fe) carries oxygen in hemoglobin; Zinc (Zn) stabilizes DNA-binding zinc-finger proteins and enzymes; Selenium (Se) appears in the 21st amino acid selenocysteine; Iodine (I) makes thyroid hormones.',
        },
      ],
      comparisonTable: {
        title: 'Quick Bonding Rules for the Big Six (CHNOPS)',
        headers: ['Element', 'Typical Bonds', 'Atomic Mass (Exam)', 'Where You See It'],
        rows: [
          ['Hydrogen (H)', '1', '1 Da', 'Water, C–H chains, H-bonds (O–H, N–H)'],
          ['Carbon (C)', '4', '12 Da', 'Backbone of all sugars, fats, amino acids, DNA'],
          ['Nitrogen (N)', '3 (4 when +)', '14 Da', 'Amino groups (–NH₂/–NH₃⁺), DNA bases, peptide bonds'],
          ['Oxygen (O)', '2', '16 Da', 'Water, hydroxyl (–OH), carbonyl (C=O), carboxyl'],
          ['Phosphorus (P)', '5 (in PO₄)', '31 Da', 'ATP energy currency, DNA backbone, phospholipids'],
          ['Sulfur (S)', '2', '32 Da', 'Cysteine disulfide (S–S) bridges, Methionine, CoA'],
        ],
      },
      examTraps: [
        'Every year Prof. Tanner gives a skeletal drug structure (Tramadol, Xanomeline, Adderall, Melamine, Aspirin, Cocaine) and asks for its molar mass using integer masses (C=12, H=1, N=14, O=16, S=32). Never forget the implicit hydrogens!',
        'Bond length rule (2020 Q6): Stronger, more electronegative pulls make shorter bonds to hydrogen → O–H (shortest, ~0.96 Å) < N–H (~1.01 Å) < C–H (longest, ~1.09 Å).',
      ],
      memoryHook: 'CHNOPS builds the body; HONC = 1-2-3-4 bonds (H=1, O=2, N=3, C=4).',
      linkedQuestionIds: ['2025-q01', '2024-q44', '2023-q19', '2022-q33', '2020-q06'],
    },
    {
      id: 'm1-lo2',
      code: 'LO 1.2',
      officialText: 'Illustrate the electronic structure of the atom including understanding s orbitals, p orbitals and hybrid orbitals particularly with relevance to bonding around carbon',
      sourceSlide: 'From Atoms to Amino Acids · Slides 8–11',
      zeroPrereqIntuition:
        'Why doesn’t carbon just make 2 bonds even though its raw electron shell (2s² 2p²) only has 2 unpaired electrons? Because before bonding, carbon blends its spherical s cloud and dumbbell p clouds into identical “hybrid” clouds that push as far apart from each other as possible in 3D space.',
      keyIdeas: [
        {
          heading: 'Orbitals, Not Orbits (Heisenberg Uncertainty)',
          body: 'Electrons do not circle the nucleus like planets on fixed tracks. Because we cannot know both an electron’s exact position and momentum simultaneously, we draw orbitals—probability clouds holding up to 2 electrons each. Shell 1 holds 1s (2 e⁻); Shell 2 holds 2s + 2px + 2py + 2pz (8 e⁻ total).',
        },
        {
          heading: 'sp³ Hybridization (4 single bonds → 3D Tetrahedron)',
          body: 'Carbon blends 1 s + 3 p orbitals into 4 identical sp³ orbitals pointing to the corners of a 3D pyramid (tetrahedron) at 109.5°. Example: methane (CH₄) and the central Cα carbon of every amino acid.',
        },
        {
          heading: 'sp² Hybridization (1 double bond + 2 single bonds → Flat Triangle)',
          body: 'Carbon blends 1 s + 2 p orbitals into 3 flat sp² orbitals at 120° (trigonal planar), leaving 1 unhybridized p orbital sticking straight up and down to make the π part of a double bond. Example: C=O carbonyls, C=C alkenes, aromatic rings, and the peptide bond.',
        },
        {
          heading: 'sp Hybridization (triple bond or two double bonds → Straight Line)',
          body: 'Carbon blends 1 s + 1 p orbital into 2 linear sp orbitals at 180°, leaving 2 unhybridized p orbitals perpendicular to each other. Example: CO₂ and C≡C triple bonds.',
        },
      ],
      examTraps: [
        'Quick shortcut to spot hybridization on any carbon: count the number of atoms/groups attached (steric number): 4 groups = sp³ (109.5°), 3 groups = sp² (120°), 2 groups = sp (180°).',
        'Do not confuse a double bond with “two groups”—a C=O oxygen counts as ONE attached atom/domain, so a carbonyl carbon (bonded to O, C, and N or H) has 3 domains = sp²!',
      ],
      memoryHook: 'Count attached atoms on Carbon: 4 = sp³ (3D, 109.5°), 3 = sp² (Flat, 120°), 2 = sp (Line, 180°).',
      linkedQuestionIds: ['2025-q01', '2024-q44'],
    },
    {
      id: 'm1-lo3',
      code: 'LO 1.3',
      officialText: 'Summarize the bonding around atoms important to biochemistry with understanding of difference between sigma and pi bonds and effects on bond rotation',
      sourceSlide: 'From Atoms to Amino Acids · Slides 7, 11–12',
      zeroPrereqIntuition:
        'Imagine two people shaking hands straight across (a sigma bond): they can spin their wrists without letting go. Now imagine holding a second pair of hands above and below at the same time (a pi bond): if one person twists, the grip breaks! That single difference explains why single bonds spin freely while double bonds stay rigid and flat.',
      keyIdeas: [
        {
          heading: 'Sigma (σ) Bond — Head-On Overlap (Free Rotation)',
          body: 'Formed by direct head-on overlap along the line connecting two nuclei. Every single bond is a σ bond. Because the electron cloud is symmetric around the bond axis, atoms can spin freely around a single bond.',
        },
        {
          heading: 'Pi (π) Bond — Side-by-Side Overlap (Locks Rotation!)',
          body: 'Formed by parallel, side-by-side overlap of unhybridized p orbitals above and below the σ bond. A double bond = 1 σ + 1 π. Twisting breaks that sideways overlap, so double bonds are planar and cannot rotate.',
        },
        {
          heading: 'Why This Matters Everywhere in BIOC1600',
          body: '1) Fatty acids: cis vs. trans C=C double bonds stay permanently kinked or straight (Module 8). 2) Proteins: the C–N peptide bond has partial double-bond character from resonance, locking it flat so proteins only fold by rotating around the neighboring single bonds φ and ψ (Module 5)!',
        },
      ],
      examTraps: [
        'A double bond is NOT “two pi bonds”—it is always 1 σ bond + 1 π bond. A triple bond is 1 σ + 2 π.',
        'Watch out for the cis-unsaturated fatty acid misconception: cis double bonds do NOT make a chain more “flexible at the bond”—the double bond itself is RIGID; it creates a permanent kink that prevents neighboring chains from packing tightly!',
      ],
      memoryHook: 'Single (σ) = Spins freely. Double (σ + π) = Locked flat (creates cis/trans and rigid peptide planes).',
      linkedQuestionIds: ['2025-q41', '2023-q02'],
    },
    {
      id: 'm1-lo4',
      code: 'LO 1.4',
      officialText: 'Assign molecular geometries and bond angles for common bonds in biochemistry',
      sourceSlide: 'From Atoms to Amino Acids · Slide 13 & Water I · Slides 4–5',
      zeroPrereqIntuition:
        'Electron pairs are negatively charged, so they repel each other like magnets turned the same way. Even invisible “lone pairs” (unshared electron pairs on O or N) take up space—in fact, they are fatter and push harder than shared bond pairs, squeezing bond angles slightly smaller.',
      keyIdeas: [
        {
          heading: 'VSEPR Lone-Pair Squeeze: CH₄ → NH₃ → H₂O',
          body: 'All three have 4 sp³ electron domains, yet their bond angles shrink step by step as lone pairs replace bonds: Methane CH₄ (0 lone pairs) = 109.5° tetrahedral; Ammonia NH₃ (1 lone pair) = ~107° trigonal pyramidal; Water H₂O (2 lone pairs) = 104.5° bent.',
        },
        {
          heading: 'Recognizing Functional Groups at a Glance',
          body: 'Biochemical molecules repeat the same 7 functional groups: Hydroxyl (–OH, polar H-bonder), Carbonyl (C=O, aldehyde at end / ketone in middle), Carboxyl (–COOH ⇌ –COO⁻, acidic), Amino (–NH₂ ⇌ –NH₃⁺, basic), Ester (–CO–O–, fats), Amide/Peptide (–CO–NH–, proteins), Thiol (–SH, cysteine), and Phosphate (–PO₄²⁻, ATP/DNA).',
        },
      ],
      comparisonTable: {
        title: 'Geometry & Bond Angle Reference',
        headers: ['Molecule / Group', 'Hybridization', 'Lone Pairs', 'Shape', 'Angle'],
        rows: [
          ['Methane (CH₄), Cα carbon', 'sp³', '0', 'Tetrahedral', '109.5°'],
          ['Ammonia (NH₃), –NH₂', 'sp³', '1', 'Trigonal pyramidal', '~107°'],
          ['Water (H₂O)', 'sp³', '2', 'Bent (V-shaped)', '104.5°'],
          ['Carbonyl (C=O), Alkene (C=C)', 'sp²', '0 on C', 'Trigonal planar', '120°'],
          ['CO₂, Alkyne (C≡C)', 'sp', '0 on C', 'Linear', '180°'],
        ],
      },
      workedExample: {
        title: 'Counting Molar Mass from a Skeletal Drawing (Tramadol, 2025 Q1)',
        problem:
          'Using C = 12, H = 1, N = 14, O = 16, find the molar mass of Tramadol from its skeletal structure (a methoxy-benzene ring attached to a 2-(dimethylaminomethyl)-cyclohexanol ring).',
        steps: [
          'Count every Carbon: 6 in the benzene ring + 1 in –OCH₃ + 6 in the cyclohexane ring + 1 in the –CH₂– linker + 2 in –N(CH₃)₂ = 16 Carbons.',
          'Count Hydrogens using the 4-bond rule: benzene has 4 unsubstituted CH corners (4 H) + –OCH₃ (3 H); cyclohexane has 0 H at the tertiary –OH carbon, 1 explicit H at the adjacent junction, 4×CH₂ corners (8 H), plus 1 H on –OH; side arm has –CH₂– (2 H) + two –CH₃ (6 H) → Total = 4+3+1+8+1+2+6 = 25 Hydrogens.',
          'Count heteroatoms: 1 Nitrogen, 2 Oxygens → Formula is C₁₆H₂₅NO₂.',
          'Multiply and add: 16(12) + 25(1) + 1(14) + 2(16) = 192 + 25 + 14 + 32 = 263 g/mol.',
        ],
        answer: '263 g/mol (Option B)',
        takeaway: 'Never rush a skeletal drawing: tally Carbons first, write the number of hidden H’s beside every corner (4 − drawn bonds), then sum.',
      },
      examTraps: [
        'Water’s electron-domain geometry is tetrahedral (4 sp³ domains), but its MOLECULAR shape (looking only at the atoms) is bent at 104.5°.',
        'In a benzene ring, each corner already has 3 drawn bonds (one double + one single = 3), so an unlabeled benzene corner has ONLY 1 hidden H—not 2!',
      ],
      memoryHook: '109.5° (CH₄) → 107° (NH₃) → 104.5° (H₂O): each lone pair squeezes the angle tighter by ~2.5°.',
      linkedQuestionIds: ['2025-q01', '2024-q44', '2020-q06'],
    },
  ],
  oneMinuteRecall: [
    'Bulk biological elements = CHNOPS (HONC = 1, 2, 3, 4 bonds); Mg²⁺ shields negative charges on ATP.',
    'Carbon hybridization: sp³ = tetrahedral 109.5° (single bonds); sp² = trigonal planar 120° (double bond); sp = linear 180°.',
    'Single bonds (1 σ) rotate freely; double bonds (1 σ + 1 π) cannot rotate without breaking the π overlap.',
    'Lone pairs repel harder than bonding pairs, compressing H₂O from 109.5° to 104.5° (bent).',
    'Skeletal formula rule: every corner/end = 1 C; hidden H’s = 4 − (drawn bonds). Single bond lengths: O–H < N–H < C–H.',
  ],
};
