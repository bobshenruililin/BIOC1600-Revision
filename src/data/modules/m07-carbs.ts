import type { ModuleData } from '@/types/atlas';

export const module07Carbs: ModuleData = {
  slug: 'carbohydrates',
  number: 7,
  title: 'Carbohydrates & Glycobiology',
  shortTitle: 'Carbohydrates',
  lecturer: 'Dr. Bonny B. H. Yuen',
  track: 'yuen',
  examWeight: '~5–7 Qs / exam (post-midterm heavy hitter!)',
  estimatedMinutes: 55,
  tagline: 'Master aldoses vs. ketoses, Fischer enantiomers & epimers, cyclic chiral centers, Haworth α/β rings, reducing sugars, polysaccharides & glycoproteins.',
  bigPicture:
    'Carbohydrates aren’t just dietary “carbs”—their exact 3D shape decides whether a glucose chain becomes soft digestible starch, explosive liver glycogen, or wood-hard plant cellulose! Every year, Dr. Yuen tests 5–7 super visual MCQs here: counting chiral centers in a sugar ring, spotting a mirror-image enantiomer or 1-carbon epimer, identifying α/β pyranoses, picking the non-reducing disaccharide, and linking glycoproteins/GAGs to immunity and ECM.',
  prerequisiteReset: [
    {
      term: 'Aldehyde vs. Ketone (Aldose vs. Ketose)',
      plainMeaning: 'Both have a C=O carbonyl group! In an ALDOSE (e.g. glucose), C=O is at the VERY END (C1). In a KETOSE (e.g. fructose), C=O sits INSIDE the chain (usually C2).',
    },
    {
      term: 'Enantiomer vs. Epimer vs. Diastereomer',
      plainMeaning: 'Enantiomers = exact mirror twins (EVERY chiral carbon flipped, e.g. D-fructose ↔ L-fructose). Epimers = differ at ONLY ONE chiral carbon (Glc/Man at C2; Glc/Gal at C4). Diastereomers = differ at 2+ (but not all) chiral carbons (like Mannose & Galactose!).',
    },
    {
      term: 'Anomeric Carbon',
      plainMeaning: 'When a sugar chain curls into a ring, the old C=O carbonyl carbon becomes a brand-new chiral carbon bonded directly to the ring oxygen AND an –OH (C1 in glucose, C2 in fructose).',
    },
    {
      term: 'Pyranose vs. Furanose',
      plainMeaning: 'Pyranose = 6-membered ring (5 carbons + 1 oxygen). Furanose = 5-membered ring (4 carbons + 1 oxygen).',
    },
    {
      term: 'Reducing Sugar',
      plainMeaning: 'A sugar that still has at least ONE FREE anomeric –OH (hemiacetal/hemiketal), so its ring can pop back open to expose a reactive carbonyl that reduces Cu²⁺ in Benedict’s test!',
    },
  ],
  visualizerTitle: 'Fischer ↔ Haworth Sugar Cyclization, Epimer & Reducing-End Studio',
  visualizerSubtitle:
    'Toggle D-Glucose, D-Mannose, D-Galactose, and D-Fructose to highlight chiral centers, mirror-image L-enantiomers, and C2/C4 epimers; cyclize them into α/β pyranose & furanose Haworth rings; and test Maltose, Lactose, Sucrose, and Trehalose for free reducing ends!',
  visualizerChallenges: [
    {
      prompt: 'Inspect cyclic D-mannose (pyranose, 2025 Q33) vs. cyclic α-D-fructose (furanose, 2024 Q21). Why does cyclic mannose have 5 chiral centers while cyclic fructose has only 4?',
      reveal:
        'Any –CH₂OH carbon has two identical H atoms, so it is NEVER chiral! Cyclic D-mannose (an aldohexose pyranose) has ONE –CH₂OH (C6) → 6 − 1 = 5 chiral centers (C1–C5). Cyclic D-fructose (a ketohexose furanose) has TWO –CH₂OH groups (C1 AND C6) → 6 − 2 = 4 chiral centers (C2–C5)!',
    },
    {
      prompt: 'In the Disaccharide Inspector, click Sucrose and Trehalose vs. Maltose and Lactose (2025 Q36 & 2024 Q24). Why do Sucrose and Trehalose fail Benedict’s test?',
      reveal:
        'Look at BOTH anomeric carbons (the carbons touching the ring oxygen on each ring): in Sucrose (α1↔2β) and Trehalose (α1↔1α), BOTH anomeric carbons are tied up in the glycosidic bridge! Neither ring can open → NON-REDUCING!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm7-lo1',
      code: 'LO 7.1',
      officialText: 'Understand the general structures of the different types of carbohydrates: monosaccharides, disaccharides, and polysaccharides',
      sourceSlide: 'Carbohydrates · Slides 4, 7–20, 26–30',
      zeroPrereqIntuition:
        'A monosaccharide is a single chain of carbons decorated with –OH groups and one C=O group. In water, 5- and 6-carbon chains bite their own tail to form neat rings—and how those rings link up (straight vs. branched, α vs. β) creates completely different biological materials!',
      keyIdeas: [
        {
          heading: 'Monosaccharides: Aldoses vs. Ketoses & D/L Stereochemistry',
          body: 'General formula (CH₂O)n (polyhydroxy aldehydes or ketones). Made from CO₂ + H₂O via photosynthesis.\n• **Aldose** (carbonyl at C1): D-glyceraldehyde (3C), D-ribose (5C), D-glucose / D-mannose / D-galactose (6C).\n• **Ketose** (carbonyl inside, C2): dihydroxyacetone (3C, the ONLY achiral monosaccharide!), D-fructose (6C).\n• **Chiral centers & 2ⁿ rule**: A molecule with n chiral centers has 2ⁿ stereoisomers. **D vs. L rule**: Look at the BOTTOM-MOST chiral carbon (furthest from C=O, e.g. C5 in hexoses): –OH on **RIGHT = D**; –OH on **LEFT = L**. Evolution selected **D-sugars** (opposite of L-amino acids!).\n• **Enantiomers vs. Epimers**: Enantiomer flips ALL chiral –OH sides (D-fructose [L,R,R] → L-fructose [R,L,L], 2025 Q34 & 2024 Q22!). Epimers differ at ONLY ONE carbon: D-glucose & D-mannose = C2 epimers; D-glucose & D-galactose = C4 epimers; D-mannose & D-galactose differ at TWO carbons (C2 & C4) → **diastereomers** (NOT epimers! 2020 Q16, 2019 Q21!).',
        },
        {
          heading: 'Ring Cyclization, Anomers (α vs. β) & Mutarotation',
          body: 'In D-glucose, the C5 –OH (nucleophile) attacks C1 C=O (electrophile) to form a 6-membered **pyranose** ring (5C + 1O) with a hemiacetal at C1. Five-membered rings (4C + 1O, like fructose or ribose) are **furanoses**.\n• **α vs. β Anomers** (differ ONLY at the anomeric carbon, interconvert via **mutarotation**): In standard Haworth projection for D-sugars, **β-anomer** has anomeric –OH **UP** (same side as C6 –CH₂OH); **α-anomer** has anomeric –OH **DOWN** (opposite side from C6 –CH₂OH)!',
        },
        {
          heading: 'Chiral Center Counting in Cyclic Sugars (TESTED EVERY SINGLE YEAR!)',
          body: 'Cyclization turns the carbonyl carbon into a NEW chiral center! Rule: Count every ring carbon with 4 different groups (skip any –CH₂OH carbon!).\n• Open-chain D-glucose (4) → **Cyclic D-glucose / D-mannose = 5 chiral centers** (C1, C2, C3, C4, C5) (2025 Q33, 2023 Q33).\n• Open-chain D-fructose (3) → **Cyclic α-D-fructose = 4 chiral centers** (C2, C3, C4, C5) (2024 Q21).\n• Typical disaccharide of two hexopyranoses (e.g. maltose/lactose) = 5 + 5 = **10 chiral centers** (or Glc + Fru sucrose = 5 + 4 = **9 chiral centers**! Check each ring!).',
        },
      ],
      comparisonTable: {
        title: 'Stereochemical Relationships Between Hexoses (C₆H₁₂O₆)',
        headers: ['Pair', 'Difference', 'Exact Term'],
        rows: [
          ['D-Glucose & D-Fructose', 'Aldose (C1=O) vs. Ketose (C2=O)', 'Constitutional / structural isomers'],
          ['D-Fructose & L-Fructose', 'Mirror images (ALL chiral carbons flipped)', 'Enantiomers (2025 Q34, 2024 Q22)'],
          ['D-Glucose & D-Mannose', 'Differ ONLY at C2', 'C2 Epimers'],
          ['D-Glucose & D-Galactose', 'Differ ONLY at C4', 'C4 Epimers'],
          ['D-Mannose & D-Galactose', 'Differ at TWO carbons (C2 & C4)', 'Diastereomers (NOT epimers! 2020 Q16)'],
          ['α-D-Glucose & β-D-Glucose', 'Differ ONLY at anomeric carbon C1', 'Anomers (interconvert via mutarotation)'],
        ],
      },
      workedExample: {
        title: 'Cyclic Chiral Centers (2025 Q33 & 2024 Q21) + D→L Enantiomer Mirror Flip (2025 Q34)',
        problem: '(A) Count the chiral centers in cyclic D-mannose (aldohexose pyranose) vs. cyclic D-fructose (ketohexose furanose). (B) D-Fructose has Fischer –OH positions C3=Left, C4=Right, C5=Right. What are the –OH positions of its enantiomer L-Fructose?',
        steps: [
          '(A1) Skip every –CH₂OH carbon (two identical H atoms = achiral!). Cyclic D-mannose has 6 carbons minus ONE –CH₂OH (C6) → 5 chiral centers (C1–C5)!',
          '(A2) Cyclic D-fructose has 6 carbons minus TWO –CH₂OH groups (C1 and C6) → 4 chiral centers (C2–C5)!',
          '(B1) An enantiomer is the EXACT mirror image: keep the ketone C=O at C2 (reject any aldehyde CHO distractor!).',
          '(B2) Flip EVERY SINGLE chiral carbon left ↔ right: C3 (Left→Right), C4 (Right→Left), C5 (Right→Left) → [R, L, L]!',
        ],
        answer: '(A) Cyclic Mannose = 5; Cyclic Fructose = 4  |  (B) L-Fructose = C2 ketone with [R, L, L]',
        takeaway: 'Ring closure adds +1 chiral carbon (skip –CH₂OH!). Enantiomers ALWAYS flip EVERY chiral carbon (never just C5!).',
      },
      examTraps: [
        '2025 Q34 vs. 2024 Q22: Enantiomer of D-fructose (C3: L, C4: R, C5: R) MUST still be a KETOSE (C=O at C2, reject CHO!) with ALL three chiral centers flipped (C3: R, C4: L, C5: L)!',
        '2025 Q37: Watch the ring size! “alpha-pyranose” MUST be a 6-membered hexagon (5C + 1O, eliminating 5-membered furanoses A & B) with the anomeric –OH pointing DOWN (Option C)!',
        '2020 Q16 / 2019 Q21: Mannose and Galactose differ at BOTH C2 and C4—so they are DIASTEREOMERS, NOT epimers!',
        'Stereoisomerism matters physiologically: sweet taste receptors (TAS1R2/TAS1R3) bind L,L-aspartame as SWEET, whereas D,L-aspartame tastes BITTER!',
      ],
      memoryHook: 'Cyclic chiral count = 5 for aldohexose (Glc/Man), 4 for ketohexose (Fru). Haworth D-sugar: β = UP (same as C6), α = DOWN.',
      linkedQuestionIds: ['2025-q33', '2025-q34', '2025-q37', '2024-q21', '2024-q22', '2023-q33', '2020-q16'],
    },
    {
      id: 'm7-lo2',
      code: 'LO 7.2',
      officialText: 'Describe how sugar molecules are joined together by glycosidic bonds, including the differences between reducing and non-reducing sugars',
      sourceSlide: 'Carbohydrates · Slides 21–25, 28–31, 43',
      zeroPrereqIntuition:
        'An O-glycosidic bond glues two sugars together by locking at least one ring’s “door latch” (its anomeric carbon). If the second sugar still has a free door latch, its ring can still pop open and react with Benedict’s copper reagent (Reducing). If BOTH door latches are glued to each other, neither ring can open (Non-reducing)!',
      keyIdeas: [
        {
          heading: 'O-Glycosidic Bonds & Reducing vs. Non-Reducing Test',
          body: '• Condensation between the anomeric –OH (hemiacetal) of sugar 1 and an –OH (alcohol) of sugar 2 creates an **O-glycosidic bond (acetal)** + H₂O.\n• **Reducing end** = a ring with a **free anomeric carbon** (bonded to ring O AND free –OH) that can open into a free aldehyde (or ketose tautomerizing to an aldehyde, 2020 Q12) to reduce Cu²⁺ → Cu₂O brick-red precipitate in **Benedict’s test** (basis of blood glucose meters!).\n• **Maltose** [Glc α(1→4) Glc]: **REDUCING** (free C1 on right glucose).\n• **Lactose** [Gal β(1→4) Glc]: **REDUCING** (free C1 on glucose; digested by lactase—deficiency causes lactose intolerance via colonic bacterial fermentation into gas/acids).\n• **Sucrose** [Glc α(1↔2)β Fru]: **NON-REDUCING** (both anomeric C1 & C2 locked!).\n• **Trehalose** [Glc α(1↔1)α Glc]: **NON-REDUCING** (both anomeric C1 carbons locked! Tested in 2025 Q36 & 2024 Q24!).',
        },
        {
          heading: 'Storage vs. Structural Polysaccharide Linkages (GUARANTEED EXAM Qs!)',
          body: 'Polysaccharides are made by biosynthetic enzymes (NOT templates like DNA/proteins → NO fixed length or MW!).\n• **Starch (plants)**: Amylose = linear **α(1→4)** Glc; Amylopectin = **α(1→4)** + **α(1→6)** branches every ~24–30 residues.\n• **Glycogen (animals)**: **α(1→4)** + more frequent **α(1→6)** branches every ~8–12 residues (compact, heavily hydrated, many non-reducing ends for rapid fuel release; polymeric storage prevents osmotic bursting!).\n• **Cellulose (plant cell walls — most abundant natural polymer on Earth!)**: linear **β(1→4)** D-glucose! Straight chains pack side-by-side via **hydrogen bonds between –OH groups** (high tensile strength; humans lack β(1→4) cellulase).\n• **Chitin (arthropod exoskeletons & fungi)**: linear **β(1→4)** N-acetylglucosamine (GlcNAc). Deacetylation of chitin produces **chitosan** (glucosamine).',
        },
      ],
      comparisonTable: {
        title: 'Disaccharides & Polysaccharides Exam Master Table',
        headers: ['Carbohydrate', 'Monomer(s)', 'Glycosidic Bond(s)', 'Reducing? / Key Role'],
        rows: [
          ['Maltose', 'Glc + Glc', 'α(1→4)', 'Reducing (1 free anomeric C1)'],
          ['Lactose', 'Gal + Glc', 'β(1→4)', 'Reducing (digested by lactase)'],
          ['Sucrose', 'Glc + Fru', 'α1↔2β', 'NON-REDUCING (both anomeric Cs locked)'],
          ['Trehalose', 'Glc + Glc', 'α1↔1α', 'NON-REDUCING (both C1s locked — 2025 Q36!)'],
          ['Amylose (Starch)', 'D-Glucose', 'α(1→4) linear', 'Plant fuel storage (helical)'],
          ['Amylopectin (Starch)', 'D-Glucose', 'α(1→4) + α(1→6) (~24–30)', 'Plant fuel storage (branched)'],
          ['Glycogen', 'D-Glucose', 'α(1→4) + α(1→6) (~8–12)', 'Animal fuel storage (highly branched)'],
          ['Cellulose', 'D-Glucose', 'β(1→4) linear', 'Plant cell walls (H-bonded fibrils)'],
          ['Chitin', 'GlcNAc', 'β(1→4) linear', 'Exoskeletons & fungi (deacetylate → chitosan)'],
        ],
      },
      workedExample: {
        title: 'Spotting the Non-Reducing Disaccharide From Ring Drawings (2025 Q36 & 2024 Q24)',
        problem: 'You are shown 4 unfamiliar disaccharide ring structures and asked: “Which one is a NON-REDUCING sugar?” How do you solve it in 5 seconds without knowing their names?',
        steps: [
          'Step 1 — Point to the RING OXYGEN (O) inside Ring 1, then touch the carbon clockwise next to it (that’s Anomeric Carbon #1). Check: is it bonded to the glycosidic bridge or a free –OH?',
          'Step 2 — Point to the RING OXYGEN (O) inside Ring 2 and touch its Anomeric Carbon #2 (bonded to TWO oxygens!).',
          'Step 3 — If EITHER ring still has a FREE anomeric –OH (like Maltose α1→4 or Lactose β1→4), it can open → REDUCING. If BOTH rings connect through their anomeric carbons head-to-head (like Trehalose 1↔1 or Sucrose 1↔2), ZERO free anomeric –OH remains → NON-REDUCING!',
        ],
        answer: 'The structure linking BOTH anomeric carbons head-to-head (Trehalose α1↔α1 or Sucrose α1↔β2)',
        takeaway: 'Never panic over unfamiliar ring drawings: find the ring O in each ring → inspect the carbon bonded to 2 oxygens → no free –OH on EITHER = Non-Reducing!',
      },
      examTraps: [
        '2025 Q36 & 2024 Q24: To spot the NON-REDUCING disaccharide in 4 ring drawings, find the ring oxygen (O) in EACH ring and check the carbon immediately beside it (anomeric C). If BOTH rings join head-to-head through their anomeric carbons (like Trehalose 1↔1 or Sucrose 1↔2), there is NO free anomeric –OH → NON-REDUCING!',
        '2020 Q11 / 2019 Q16: What holds neighboring cellulose chains together side-by-side? **Hydrogen bonds**! (While β(1→4) glycosidic bonds link glucose units ALONG each chain!)',
        '2024 Q23: Starch (amylopectin) & glycogen have **(α1→4) AND (α1→6)** bonds. Watch out for the slide question asking the ONE bond common to amylose, amylopectin, AND glycogen (amylose only has α1→4!).',
      ],
      memoryHook: 'Storage = α (coiled, digestible); Structural = β (straight cables: Cellulose & Chitin). Non-reducing = Sucrose (1↔2) & Trehalose (1↔1)!',
      linkedQuestionIds: ['2025-q35', '2025-q36', '2024-q23', '2024-q24', '2022-q28', '2021-q29', '2020-q11', '2020-q12'],
    },
    {
      id: 'm7-lo3',
      code: 'LO 7.3',
      officialText: 'Explain the various functions of carbohydrates: fuel sources, structural components, and cell signalling',
      sourceSlide: 'Carbohydrates · Slides 5–6, 33–43',
      zeroPrereqIntuition:
        'Beyond fuel (starch/glycogen) and scaffolding (cellulose/chitin/peptidoglycan), short branched sugar trees decorate the OUTSIDE of every cell membrane like molecular QR codes—telling immune cells where inflammation is, telling the blood bank your ABO type, and acting as docking tags for viruses and lysosomes!',
      keyIdeas: [
        {
          heading: 'Heteropolysaccharides: Peptidoglycan & ECM Glycosaminoglycans (GAGs)',
          body: '• **Peptidoglycan** (rigid bacterial cell wall): alternating **β(1→4)-linked NAG (N-acetylglucosamine) and NAM (N-acetylmuramic acid)** cross-linked by short peptides.\n• **Glycosaminoglycans (GAGs)** (e.g. hyaluronan, chondroitin sulfate, heparan sulfate, keratan sulfate): negatively charged heteropolysaccharides located in the **Extracellular Matrix (ECM)** and basement membrane (2024 Q25!). Hold cells together and give viscosity, adhesiveness, joint lubrication, and tensile strength.',
        },
        {
          heading: 'Glycoproteins & Glycolipids in Cell Signalling & Recognition',
          body: '• **Attachment to Glycoproteins (2025 Q46!)**:\n  – **O-linked** (O-glycosidic bond): sugar anomeric carbon attached to the **–OH oxygen of Serine (Ser) or Threonine (Thr)**.\n  – **N-linked** (N-glycosyl bond): sugar anomeric carbon attached to the **amide nitrogen of Asparagine (Asn)**.\n• **Primary role on outer plasma membrane**: **Cell-cell signaling & biological recognition** (2023 Q37) — includes ABO blood groups (fucose + Gal/GalNAc), antibodies, hormones (FSH, LH, TSH), viral/toxin binding (influenza binds glycoproteins; cholera toxin binds glycolipids), and **Mannose-6-phosphate** tagging lysosomal enzymes from the trans-Golgi!\n• **Leukocyte Rolling (2024 Q27!)**: **P-selectin** (a lectin glycoprotein on capillary endothelial cells) binds carbohydrate ligands on leukocytes to slow them down and mediate **rolling** along the capillary wall toward inflammation (before **integrins** lock tight adhesion!).',
        },
      ],
      examTraps: [
        '2025 Q46: O-linked = hydroxyl oxygen of **Serine** (or Thr); N-linked = amide nitrogen of **Asparagine**! Don’t mix them up!',
        '2024 Q25: Where are glycosaminoglycans (GAGs) most commonly found? **Extracellular matrix (ECM)** (NOT bacterial cell wall—that’s peptidoglycan!).',
        '2024 Q27: Which molecule slows leukocytes for rolling during inflammation? **P-selectin**!',
      ],
      memoryHook: 'O-linked = Ser/Thr (has –OH); N-linked = Asn (has –NH₂); GAGs = ECM; Peptidoglycan = Bacteria; P-selectin = Leukocyte rolling!',
      linkedQuestionIds: ['2025-q46', '2024-q25', '2024-q27', '2023-q37'],
    },
  ],
  oneMinuteRecall: [
    'Aldose = C1 carbonyl (Glc/Man/Gal); Ketose = C2 carbonyl (Fru). D-sugar = bottom chiral –OH RIGHT. Glc/Man = C2 epimers; Glc/Gal = C4 epimers; Man/Gal = diastereomers.',
    'Cyclic chiral centers: D-glucose/D-mannose (pyranose) = 5; D-fructose (furanose) = 4. Haworth D-anomers: α = OH DOWN, β = OH UP.',
    'Reducing sugars have a free anomeric carbon (Maltose, Lactose); Sucrose (α1↔2β) and Trehalose (α1↔1α) are NON-REDUCING.',
    'Starch/Glycogen = α(1→4) + α(1→6); Cellulose = β(1→4) Glc (chains held side-by-side by H-bonds); Chitin = β(1→4) GlcNAc.',
    'Peptidoglycan = bacterial cell wall (NAG/NAM); GAGs = ECM; O-linked = Ser/Thr –OH; N-linked = Asn amide N; P-selectin = leukocyte rolling.',
  ],
};
