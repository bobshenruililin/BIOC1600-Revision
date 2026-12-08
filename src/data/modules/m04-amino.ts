import type { ModuleData } from '@/types/atlas';

export const module04Amino: ModuleData = {
  slug: 'amino-acids',
  number: 4,
  title: 'Amino Acids: Chirality, Classes & Titration',
  shortTitle: 'Amino Acids',
  lecturer: 'Prof. Heidi G. S. Ling',
  track: 'ling',
  examWeight: '~4–6 Qs / exam',
  estimatedMinutes: 50,
  tagline: 'Learn all 20 building blocks from scratch, spot L vs. D isomers instantly, read Kyte–Doolittle hydropathy, and calculate any pI or peptide charge.',
  bigPicture:
    'Every protein in your body—from oxygen-carrying hemoglobin to virus-fighting antibodies—is a beaded necklace made from the same 20 amino acid beads. All 20 share an identical “handle” (so they can snap together into a chain), and differ only in one attached decoration called the R group. That R group decides whether each bead loves water, hides from water, carries a charge, or bends the chain.',
  prerequisiteReset: [
    {
      term: 'α-Carbon (Cα)',
      plainMeaning: 'The central hub carbon sitting RIGHT NEXT to the carboxyl (–COOH) group. In an α-amino acid, the amino (–NH₂) group is attached directly to this Cα.',
    },
    {
      term: 'Chiral center',
      plainMeaning: 'A carbon attached to FOUR DIFFERENT groups. Just like your left and right hands, a chiral molecule and its mirror image cannot be stacked identically on top of each other.',
    },
    {
      term: 'Zwitterion',
      plainMeaning: 'A “double-charged” neutral molecule: at pH 7, the amino end is +1 (–NH₃⁺) and the carboxyl end is −1 (–COO⁻), so the opposite charges cancel to a net charge of 0!',
    },
    {
      term: 'Isoelectric point (pI)',
      plainMeaning: 'The exact pH where an amino acid has a net charge of ZERO. It is simply the average of the two pKa values that surround the net-zero form.',
    },
    {
      term: 'Hydropathy (Kyte–Doolittle)',
      plainMeaning: 'A score measuring how much an amino acid hates water. Positive (+) = hydrophobic (loves oily membranes & protein cores); Negative (−) = hydrophilic (loves water).',
    },
  ],
  visualizerTitle: '20 Amino Acids Atlas & Live pH / pI Titration Studio',
  visualizerSubtitle:
    'Explore all 20 amino acids by chemical class and Kyte–Doolittle hydropathy, inspect L vs. D mirror chirality, and drag a live pH slider for Glycine, Glutamate, Histidine, and Lysine to watch charges flip across every pKa.',
  visualizerChallenges: [
    {
      prompt: 'Select Glutamate (pK₁=2.19, pKR=4.25, pK₂=9.67) and drag pH to 3.22, then to 4.25, then to 7.0 (2023 Q10–11, 2024 Q11, 2025 Q22). What is the net charge at each point?',
      reveal:
        'At pH 3.22 (its pI), net charge = 0! At pH 4.25 (= pKR), the side chain is 50% COOH (0) and 50% COO⁻ (−1), so average net charge = −0.5! At pH 7.0, both carboxyls are −1 and amino is +1, so net charge = −1!',
    },
    {
      prompt: 'Filter the 20 amino acids by “Positive K&D (Hydrophobic)”. Which residues have the highest scores (+3.8 to +4.5) and therefore build transmembrane helices (2024 Q6)?',
      reveal:
        'Isoleucine (+4.5), Valine (+4.2), Leucine (+3.8), Phenylalanine (+2.8), Cysteine (+2.5), Methionine (+1.9), Alanine (+1.8). A stretch of ~20 of these in a row screams “transmembrane helix”!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm4-lo1',
      code: 'LO 4.1',
      officialText: 'Describe the general structure of amino acids',
      sourceSlide: 'Amino Acids · Slides 8–10, 29–34',
      zeroPrereqIntuition:
        'Every standard protein amino acid has the same 4-spoke wheel around its central α-carbon: a basic amino group (–NH₂), an acidic carboxyl group (–COOH), a tiny hydrogen (–H), and a unique side chain (R). If the –NH₂ sits 1 carbon further away (on Cβ or Cγ), it’s a β- or γ-amino acid instead!',
      keyIdeas: [
        {
          heading: 'α-Amino Acids vs. β- and γ-Amino Acids',
          body: 'In an α-amino acid, –NH₂ and –COOH share the SAME carbon (Cα). In β-amino acids (e.g. β-alanine, which joins histidine to form the antioxidant carnosine), –NH₂ sits on the 2nd carbon from –COOH. In γ-amino acids (e.g. GABA, made from glutamate—the brain’s main inhibitory neurotransmitter!), –NH₂ sits on the 3rd carbon from –COOH.',
        },
        {
          heading: 'Zwitterion Behavior (Amphoteric: Both Donor & Acceptor!)',
          body: 'At physiological pH, amino acids exist as zwitterions (⁺H₃N–CHR–COO⁻). Because they have BOTH –NH₃⁺ (can donate H⁺) and –COO⁻ (can accept H⁺), a zwitterion acts as BOTH a proton donor AND a proton acceptor (2024 Q5)!',
        },
        {
          heading: 'Beyond the Standard 20: Rare & Modified Amino Acids',
          body: '• 21st amino acid: Selenocysteine (selenium replaces sulfur in cysteine; protects against oxidative damage).\n• 22nd amino acid: Pyrrolysine (in methane-producing archaea/bacteria).\n• Post-translational modification: 4-Hydroxyproline (found in collagen triple helix) is modified FROM proline AFTER translation (2025 Q32!).',
        },
      ],
      workedExample: {
        title: 'Spotting an α-Amino Acid in Skeletal Diagrams (2024 Q1)',
        problem: 'Given skeletal drawings of GABA, β-alanine, Lysine (2 amino groups), and a carboxylic acid with –NH₂ on C3, which one is a standard α-amino acid?',
        steps: [
          'Step 1 — Locate the –COOH (or –COO⁻) carbon (C1).',
          'Step 2 — Step ONE carbon over to the α-carbon (C2 / Cα).',
          'Step 3 — Check whether an –NH₂ (or –NH₃⁺) is bonded DIRECTLY to that exact Cα! Lysine has an extra –NH₂ at C6, BUT it ALSO has an –NH₂ directly on Cα → YES, Lysine is an α-amino acid! (β-alanine has –NH₂ on C3; GABA has –NH₂ on C4.)',
        ],
        answer: 'Lysine (only structure with –NH₂ directly attached to Cα)',
        takeaway: 'Don’t get distracted by extra side-chain amino groups—just step 1 carbon away from –COOH and look for –NH₂!',
      },
      examTraps: [
        '2024 Q1 / 2021 Q1: To spot an α-amino acid in a skeletal drawing, find the –CO₂H group, step to the VERY FIRST carbon next to it (Cα), and check if –NH₂ is directly attached there! (Lysine has TWO –NH₂ groups, one on Cα and one at the end—it IS an α-amino acid!)',
        'Hydroxyproline is NOT encoded by its own codon—it is made by modifying proline AFTER translation (requires Vitamin C).',
      ],
      memoryHook: 'α = –NH₂ sits directly on the carbon touching –COOH; Zwitterion = +1 and −1 at once (both donor & acceptor).',
      linkedQuestionIds: ['2024-q01', '2024-q05', '2025-q32'],
    },
    {
      id: 'm4-lo2',
      code: 'LO 4.2',
      officialText: 'Classify amino acids according to physicochemical and structural properties of side chains',
      sourceSlide: 'Amino Acids · Slides 11–28',
      zeroPrereqIntuition:
        'Don’t memorize 20 random names—sort them into 5 personality groups! Do they hide from water (Nonpolar), chat politely with water via H-bonds (Polar uncharged), carry a minus sign (Acidic), carry a plus sign (Basic), or have a flat aromatic ring?',
      keyIdeas: [
        {
          heading: 'The 5 Side-Chain Classes (at pH 7)',
          body: '• Nonpolar hydrophobic (9): Gly (G, smallest/achiral), Ala (A), Val (V), Leu (L), Ile (I, 2 chiral centers), Met (M, sulfur thioether, no S–S), Pro (P, rigid ring → kinks helices), Phe (F, aromatic), Trp (W, bulky aromatic, UV 280 nm).\n• Polar uncharged (6): Ser (S, –OH), Thr (T, –OH, 2 chiral centers), Tyr (Y, aromatic –OH), Asn (N, amide), Gln (Q, amide), Cys (C, thiol –SH → forms covalent disulfide S–S bonds!).\n• Negatively charged / Acidic (2): Asp (D, pKR ~3.9), Glu (E, pKR ~4.25).\n• Positively charged / Basic (3): Lys (K, pKR ~10.5), Arg (R, pKR ~12.5), His (H, pKR ~6.0, physiological buffer).',
        },
        {
          heading: 'Sound-Alike Tricks for the 9 Weird 1-Letter Codes (Mutation Decoding!)',
          body: '11 amino acids simply use their first letter (A, C, G, H, I, L, M, P, S, T, V). Only **9** need a memory hook—and these exact 9 show up in mutation questions like **R190S** (2021 Q16) and **D416G** (2020 Q1):\n• **D** = aspar**D**ic (−1) · **E** = glutam**E**te (−1, 1 carbon longer than D)\n• **K** = Lysine (+1, sits right next to L in the alphabet!) · **R** = a**R**ginine (+1)\n• **N** = asparagi**N**e · **Q** = **Q**-tamine (Gln)\n• **F** = **F**enylalanine · **Y** = t**Y**rosine · **W** = t**W**iptophan (bulky double ring looks like a W!).',
        },
        {
          heading: 'Titration Curves, Isoelectric Point (pI) & Net Charge',
          body: 'Never average all three pKa values! Track the net charge as pH climbs from pH 1 → pH 13 across each pKa checkpoint:\n• **Neutral R-group:** (+1) —[pK₁]→ **(0)** —[pK₂]→ (−1) ⇒ pI = (pK₁ + pK₂)/2 (Gly = 5.97).\n• **Acidic (Asp, Glu):** (+1) —[pK₁]→ **(0)** —[pKR]→ (−1) —[pK₂]→ (−2) ⇒ average the **TWO LOWEST** pKas: Glu = (2.19 + 4.25)/2 = **3.22**.\n• **Basic (His, Lys, Arg):** (+2) —[pK₁]→ (+1) —[pKR]→ **(0)** —[pK₂]→ (−1) ⇒ average the **TWO HIGHEST** pKas: His = (6.00 + 9.17)/2 = **7.59**; Lys = (8.95 + 10.53)/2 = **9.74**.',
          formula: 'Acidic pI = (pK₁ + pKR)/2   |   Basic pI = (pKR + pK₂)/2',
        },
        {
          heading: 'Essential Amino Acids & Phenylketonuria (PKU)',
          body: 'Tyrosine is conditionally essential because our liver makes it from essential Phenylalanine using phenylalanine hydroxylase (PAH). In PKU (mutation in PAH gene), patients are UNABLE to convert phenylalanine to tyrosine → Phe builds up in blood (neurotoxic brain damage) and tyrosine runs low (2025 Q31!).',
        },
      ],
      comparisonTable: {
        title: 'High-Yield Amino Acid Exam Signatures',
        headers: ['Property / Exam Question', 'Exact Amino Acid(s)', 'Why It’s Tested'],
        rows: [
          ['Achiral (2 identical –H on Cα)', 'Glycine (Gly, G)', 'No L/D isomers; widest Ramachandran plot'],
          ['Two chiral centers', 'Threonine (T), Isoleucine (I)', 'Extra chiral β-carbon in side chain (2023 Q1)'],
          ['Forms covalent S–S disulfide bonds', 'Cysteine (Cys, C)', 'Thiol –SH oxidizes (Methionine CANNOT!)'],
          ['Rigid cyclic ring / cis peptide bond', 'Proline (Pro, P)', 'Helix breaker; lacks amide H; cis X–Pro'],
          ['Charge at pH 7: −1 (Acidic)', 'Aspartate (D), Glutamate (E)', 'Low pI (~3); D416G mutation reduces − charge'],
          ['Charge at pH 7: +1 (Basic)', 'Lysine (K), Arginine (R)', 'High pI (~9.7–10.8); R190S reduces + charge'],
          ['Physiological protein buffer', 'Histidine (His, H)', 'Imidazole pKR ≈ 6.0 sits close to pH 7'],
          ['O-linked vs. N-linked glycosylation', 'Ser/Thr (O) vs. Asn (N)', 'Direct bridge to Module 7 Carbohydrates!'],
        ],
      },
      workedExample: {
        title: 'Two Guaranteed Exam Calculations: Glutamate pI (2025 Q22) & Peptide S-T-R-E-E-T Net Charge (2020 Q40)',
        problem: '(A) Glutamate has pK₁ = 2.19, pKR = 4.25, pK₂ = 9.67. Find its pI and its charge at pH 4.25. (B) Predict the net charge of hexapeptide S-T-R-E-E-T at pH 7.0.',
        steps: [
          '(A1) Trace Glu net charge across pKas: below 2.19 = +1; between 2.19 & 4.25 = 0 (zwitterion!); between 4.25 & 9.67 = −1; above 9.67 = −2.',
          '(A2) Average the TWO pKas surrounding the ZERO-charge form: pI = (2.19 + 4.25) / 2 = 3.22! (At pH = 4.25 = pKR, half of Glu is 0 and half is −1 → average net charge = −0.5!)',
          '(B1) For S-T-R-E-E-T at pH 7: N-term (+1) and C-term (−1) cancel to 0!',
          '(B2) Scan R-groups: S(0), T(0), R(+1), E(−1), E(−1), T(0) → +1 − 2 = −1!',
        ],
        answer: '(A) pI = 3.22; charge at pH 4.25 = −0.5  |  (B) Net charge of S-T-R-E-E-T = −1',
        takeaway: 'For pI, ALWAYS trace +1 → 0 → −1 first so you average the exact two pKas flanking 0! For peptide charge at pH 7, simply count (#K + #R) − (#D + #E)!',
      },
      examTraps: [
        '2025 Q22 / 2024 Q11 / 2023 Q10: Don’t average all three pKas of Glutamate (that gives the trap distractor 5.37!). Average only the two acidic pKas: (2.19 + 4.25)/2 = 3.22.',
        '2023 Q11: At pH = pKR (4.25) for Glutamate, half the side chains are 0 and half are −1 → average net charge is −0.5 (NOT −1.0 and NOT 0!).',
        '2025 Q31 (PKU): The primary pathological defect is inability to convert phenylalanine to tyrosine (PAH deficiency), causing Phe accumulation and neurotoxicity.',
      ],
      memoryHook: 'Acidic pI = average 2 LOWEST; Basic pI = average 2 HIGHEST; D/E = −1, K/R = +1, H = buffer.',
      linkedQuestionIds: ['2025-q22', '2025-q31', '2024-q06', '2024-q07', '2024-q10', '2024-q11', '2023-q01', '2023-q11', '2022-q10', '2020-q01', '2020-q40'],
    },
    {
      id: 'm4-lo3',
      code: 'LO 4.3',
      officialText: 'Differentiate between the L- and D-isomers of amino acids',
      sourceSlide: 'Amino Acids · Slides 30–32',
      zeroPrereqIntuition:
        'Look at your two hands: identical parts, yet you cannot wear a right glove on your left hand. Every amino acid except Glycine comes in a left-handed (L) and right-handed (D) mirror pair. Life’s protein-making machinery (ribosomes) only fits L-amino acids—with one famous brain exception!',
      keyIdeas: [
        {
          heading: 'How to Read L vs. D in Fischer & Wedge-Dash Drawings',
          body: '• Fischer projection (COOH at top, R at bottom): –NH₂ on the LEFT = L-amino acid; –NH₂ on the RIGHT = D-amino acid.\n• 3D CORN rule (look down the Cα→H bond with H pointing away in back): read CO → R → N clockwise = D; counterclockwise = L!',
        },
        {
          heading: 'Why Chirality Matters & The D-Serine Exam Staple',
          body: '19 of 20 standard amino acids are chiral (Glycine has two H’s → achiral). Ribosomes build ALL natural proteins exclusively from L-amino acids. Small amounts of D-amino acids are made by racemase enzymes—most famously **D-Serine**, which acts as a neurotransmitter in the human brain (tested in 2022 Q2 and 2024 Q2!).',
        },
      ],
      workedExample: {
        title: 'Assigning L vs. D Using Both Fischer & 3D CORN Rules (2021 Q7)',
        problem: 'In a 3D tetrahedral drawing of Alanine, the tiny H points straight AWAY into the page (dashed bond), while –COO⁻ is at 12 o’clock, –CH₃ (R) is at 8 o’clock, and –NH₃⁺ is at 4 o’clock. Is this L-Alanine or D-Alanine?',
        steps: [
          'Step 1 — Confirm H points AWAY into the page (dashed bond). If H is in front, do the rule and flip your final answer!',
          'Step 2 — Trace the letters CO → R → N around the clock face: 12 o’clock (–COO⁻) → 8 o’clock (–CH₃) → 4 o’clock (–NH₃⁺).',
          'Step 3 — 12 → 8 → 4 moves COUNTERCLOCKWISE! By the CORN rule (H away), counterclockwise = L-amino acid (clockwise = D-amino acid)!',
        ],
        answer: 'L-Alanine (natural ribosomal protein form!)',
        takeaway: 'Put H in back → spell CO → R → N: Counterclockwise = L (Life!); Clockwise = D!',
      },
      examTraps: [
        'Guaranteed recall mark: “Which D-amino acid serves as a neurotransmitter in the human brain?” → D-Serine! (NOT D-Glutamate, NOT D-Proline).',
        'Glycine has NO L- or D-isomer because two identical H atoms attach to Cα.',
      ],
      memoryHook: 'Fischer: L = Left (–NH₂ on left); Proteins use L only; Brain neurotransmitter exception = D-Serine!',
      linkedQuestionIds: ['2024-q02', '2024-q07', '2022-q02', '2021-q07'],
    },
  ],
  oneMinuteRecall: [
    'α-amino acids have –NH₂ and –COOH on the same Cα; zwitterions act as both proton donor and acceptor.',
    'Glycine is achiral; Thr & Ile have 2 chiral centers; Cys makes S–S bonds; Pro is a rigid ring; D-Serine is a brain neurotransmitter.',
    'Hydropathy (Kyte–Doolittle): + = hydrophobic (I, V, L, F → membrane/core); − = hydrophilic (D, E, K, R → surface).',
    'pI rules: Acidic (D, E) = average 2 lowest pKas (Glu = 3.22); Basic (K, R, H) = average 2 highest pKas; Neutral = (pK₁+pK₂)/2.',
    'PKU = PAH mutation unable to convert Phe → Tyr; Hydroxyproline = post-translational modification of Pro.',
  ],
};
