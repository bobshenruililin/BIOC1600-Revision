import type { ModuleData } from '@/types/atlas';

export const module06Nucleic: ModuleData = {
  slug: 'nucleic-acids',
  number: 6,
  title: 'Nucleic Acids, Gene Expression & Genetic Variation',
  shortTitle: 'Nucleic Acids',
  lecturer: 'Prof. Heidi G. S. Ling',
  track: 'ling',
  examWeight: '~6–8 Qs / exam',
  estimatedMinutes: 55,
  tagline: 'Decode nucleotides, A/B/Z-DNA, G-quadruplexes, supercoiling Lk = Tw + Wr, antiparallel transcription & translation, mutations, and STRs.',
  bigPicture:
    'DNA is a chemical hard drive written in a 4-letter alphabet (A, T, G, C). Two complementary strands zip together running in opposite directions (5′→3′ paired with 3′→5′). Copying DNA, transcribing mRNA, and translating proteins all obey strict directionality rules—and tiny errors or length repeats in that code explain both genetic diseases (sickle cell, cystic fibrosis, BRCA1) and forensic DNA fingerprinting.',
  prerequisiteReset: [
    {
      term: 'Nucleoside vs. Nucleotide',
      plainMeaning: 'Nucleoside = Sugar + Base (no phosphate). Nucleotide = Sugar + Base + Phosphate (attached at C5′). Think “Tide has a Phosphate!”',
    },
    {
      term: '5′ and 3′ Polarity (Direction)',
      plainMeaning: 'Number the 5 carbons on the sugar ring 1′ to 5′. The 5′ end has a free phosphate; the 3′ end has a free –OH where new letters ALWAYS attach. Every enzyme reads or writes along a fixed direction!',
    },
    {
      term: 'Antiparallel',
      plainMeaning: 'Like a two-way highway: one strand runs 5′→3′ left-to-right, so its partner runs 3′→5′ left-to-right directly underneath it.',
    },
    {
      term: 'Codon vs. Anticodon',
      plainMeaning: 'A codon is a 3-letter word on mRNA (read 5′→3′). An anticodon is the matching 3-letter zipper on tRNA that pairs antiparallel with that codon.',
    },
    {
      term: 'Linking Number (Lk = Tw + Wr)',
      plainMeaning: 'In a closed circular DNA loop, Lk counts how many times the two strands wrap around each other—it CANNOT change unless an enzyme cuts a strand! If you unwind the helix twist (Tw), the loop buckles into writhe (Wr, supercoils) to keep Lk constant.',
    },
  ],
  visualizerTitle: 'DNA Duplex, Central Dogma, Mutation & Supercoiling Lab',
  visualizerSubtitle:
    'Type any DNA strand to see its antiparallel partner, GC melting temperature, 3′→5′ template → 5′→3′ mRNA → tRNA anticodon → amino acid sequence, introduce silent/missense/nonsense/frameshift mutations live, switch between A/B/Z-DNA, and solve Lk = Tw + Wr supercoiling puzzles.',
  visualizerChallenges: [
    {
      prompt: 'Enter mRNA 5′-AGCGACCACUUGGGC-3′ (2025 Q17) or transcribe a strand in the workbench. Why must the DNA template strand start with 3′-TCGCT… and NOT 3′-GCCCA… or U?',
      reveal:
        'RNA pairs directly antiparallel to the DNA template: 5′-A pairs with 3′-T, G with C, C with G, U with A! DNA uses T (never U), and you do NOT reverse the strand if you already wrote 3′ on the left and 5′ on the right.',
    },
    {
      prompt: 'Switch to the Supercoiling calculator: set 5,000 bp circular B-DNA (10 bp/turn) with Lk = 480 (2023 Q15). How many bp can be unwound before positive supercoils appear?',
      reveal:
        'Relaxed Tw₀ = 5,000 / 10 = 500, so initially Wr = Lk − Tw = 480 − 500 = −20 negative supercoils! Unwinding 20 helical turns (= 20 × 10 = 200 bp) drops Tw from 500 to 480, bringing Wr to 0. Unwinding any more makes Wr positive → 200 bp!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm6-lo1',
      code: 'LO 6.1',
      officialText: 'List the structural components of nucleic acids: nitrogenous base, pentose, and phosphate',
      sourceSlide: 'Nucleic Acids I–II · Slides 5–13',
      zeroPrereqIntuition:
        'Every DNA or RNA link is a 3-part Lego brick: a 5-carbon sugar in the middle, a nitrogen-rich letter (base) plugged into carbon 1′, and a negatively charged phosphate plugged into carbon 5′.',
      keyIdeas: [
        {
          heading: 'Exact Covalent Attachment Sites (Guaranteed 1-Mark Qs!)',
          body: '• **Pentose Sugar**: 5 carbons (C1′–C4′ in the ring, C5′ outside). RNA uses **ribose (2′–OH)**; DNA uses **2′-deoxyribose (2′–H)**, making DNA far more stable against hydrolysis.\n• **Base → Sugar (N-Glycosidic Bond)**: Connects **C1′** of the sugar to **N9 of a Purine** (A, G — 2 rings) or **N1 of a Pyrimidine** (C, T, U — 1 ring). (2025 Q23 & Q28!)\n• **Phosphate → Sugar**: Attached at **C5′** of the nucleoside to make a nucleotide. (2024 Q13 & 2023 Q12!)\n• **Backbone (Phosphodiester Bond)**: Links **3′–OH** of one nucleotide to **5′–phosphate** of the next.',
        },
        {
          heading: 'Nuclear vs. Mitochondrial DNA & Viral Genomes',
          body: 'All living organisms use dsDNA; viruses can use ssDNA, dsRNA (rotavirus), or ssRNA (SARS-CoV-2, influenza). Humans have linear nuclear DNA (from both parents) and circular mitochondrial DNA (inherited ONLY from the mother).',
        },
      ],
      examTraps: [
        '2025 Q23: Sugar + Base is joined by a GLYCOSIDIC bond (NOT phosphodiester—phosphodiester links two sugars!).',
        '2025 Q28: Purine (A, G) attaches at **N9 to C1′**! Pyrimidine (C, T, U) attaches at **N1 to C1′**!',
        '2024 Q13 / 2023 Q12: Phosphate attaches to **C5′** of the nucleoside!',
      ],
      memoryHook: 'Pure As Gold (Purines A,G = 2 rings, attach at N9→C1′); CUT the Pie (Pyrimidines C,U,T = 1 ring, N1→C1′); Phosphate on C5′!',
      linkedQuestionIds: ['2025-q23', '2025-q28', '2024-q13', '2023-q12', '2022-q15'],
    },
    {
      id: 'm6-lo2',
      code: 'LO 6.2',
      officialText: 'Describe the features of the DNA double helix (including A/B/Z-DNA, G-quadruplexes, supercoiling, and DNA replication)',
      sourceSlide: 'Nucleic Acids I–II · Slides 14–43',
      zeroPrereqIntuition:
        'Watson-Crick B-DNA is a right-handed spiral staircase with a negatively charged outer railing and flat base steps stacked inside. Higher G≡C content makes the staircase harder to melt; changing hydration or salt twists it into shorter A-DNA or left-handed zigzag Z-DNA!',
      keyIdeas: [
        {
          heading: 'Chargaff’s Rules, Melting Temp (Tm) & Grooves',
          body: '• In dsDNA: **%A = %T**, **%G = %C**, and **%A + %G = 50%**. Quick formula: **%G = 50% − %A (or %T)**! (30% T → 20% G, 2025 Q27; 20% A → 30% G, 2024 Q12!)\n• **A=T** has 2 H-bonds; **G≡C** has 3 H-bonds + stronger base stacking → **more G+C = higher melting temperature Tm** (2025 Q24, 2023 Q16, 2022 Q14).\n• **Major groove** exposes unique chemical patterns (A/D/M/H) for transcription factors to recognize specific sequences.',
          formula: 'dsDNA: %A = %T, %G = %C   |   %G = 50% − %A',
        },
        {
          heading: 'A-DNA vs. B-DNA vs. Z-DNA & G-Quadruplex (2024 Q9 & 2025 Q25–26!)',
          body: '• **B-DNA** (physiological): Right-handed, ~10.5 bp/turn, **C2′-endo** pucker, all bases ***anti***.\n• **A-DNA** (dehydrated/RNA-DNA): Right-handed, wider/shorter, ~11 bp/turn, **C3′-endo** pucker, all bases ***anti***.\n• **Z-DNA** (alternating GC, high salt): **Left-handed** zigzag, 12 bp/turn, purines (A, G) are ***syn*** (base sits OVER the sugar ring!) and C3′-endo; pyrimidines (C, T) are *anti* and C2′-endo.\n• **G-Quadruplex (G4)**: G-rich DNA (e.g. telomere `TTAGGG` repeats) forms stacked G-quartets stabilized by **Hydrogen bonds (Hoogsteen) + π-stacking interactions** (+ central K⁺ cation!).',
        },
        {
          heading: 'DNA Supercoiling (Lk = Tw + Wr) & Replication Enzyme Order',
          body: '• Cellular DNA is **negatively supercoiled** (left-handed wrap around histones) to pack DNA and help strands separate. **Topoisomerase I** cuts 1 strand (ATP-independent); **Topoisomerase II** cuts both strands (ATP-dependent). Without cutting strands, **Lk NEVER changes** (2023 Q13, 2019 Q10!).\n• **DNA Replication Enzyme Order (2025 Q20!)**: (Topoisomerase relieves tension) → **Helicase** (unzips H-bonds) → **Primase** (lays RNA primer) → **DNA Polymerase** (synthesizes 5′→3′; leading continuous, lagging Okazaki fragments) → **Exonuclease** (removes RNA primers) → **DNA Ligase** (seals nicks).',
          formula: 'Lk = Tw + Wr   (Tw = bp / [bp per turn])',
        },
      ],
      comparisonTable: {
        title: 'A-DNA vs. B-DNA vs. Z-DNA Exam Matrix',
        headers: ['Feature', 'A-DNA', 'B-DNA (Common)', 'Z-DNA'],
        rows: [
          ['Handedness', 'Right-handed', 'Right-handed', 'Left-handed (zigzag)'],
          ['Sugar Pucker', 'C3′-endo', 'C2′-endo', 'C2′-endo (C,T) / C3′-endo (A,G)'],
          ['Base Conformation', 'anti', 'anti', 'anti (C,T) / syn (A,G)!'],
          ['bp per Turn', '~11 bp', '~10.5 bp (exam: ~10)', '12 bp'],
        ],
      },
      workedExample: {
        title: 'Chargaff’s Rule (2025 Q27) & Circular Supercoiling Lk = Tw + Wr (2023 Q15)',
        problem: '(A) A double-stranded DNA genome contains 30% Thymine (T). What is its % Guanine (G)? (B) A 5,000 bp circular B-DNA plasmid (10 bp/turn) has Lk = 480. How many base pairs can be unwound before positive supercoils appear?',
        steps: [
          '(A1) In dsDNA, %A = %T = 30%, so %A + %T = 60%.',
          '(A2) The remaining 40% splits equally between G and C → %G = 20%! (Fast shortcut: %G = 50% − %T = 50% − 30% = 20%!)',
          '(B1) Find relaxed Twist: Tw₀ = 5,000 bp ÷ 10 bp/turn = 500 turns. Initial Writhe: Wr = Lk − Tw = 480 − 500 = −20 (20 negative supercoils!).',
          '(B2) Unwinding reduces Tw while Lk stays locked at 480! Dropping Tw from 500 → 480 unwinds 20 turns (= 20 × 10 = 200 bp) and brings Wr to 0. Unwinding any further makes Wr > 0!',
        ],
        answer: '(A) 20% Guanine  |  (B) 200 base pairs',
        takeaway: 'Chargaff shortcut: %G = 50% − %A (or %T). Supercoiling: No cut = Lk stays constant, so negative Wr counts how many turns can freely unwind!',
      },
      examTraps: [
        '2025 Q26: Look at the adenine drawing—its 6-membered ring hovers OVER the sugar ring = **syn conformation** → ONLY Z-DNA has syn purines!',
        '2024 Q9: A-DNA = C3′-endo; B-DNA = C2′-endo! Easy memory trick: alphabet A-B goes backwards with numbers 3-2 (A=3′, B=2′)!',
        '2025 Q20: Exonuclease MUST remove the RNA primers BEFORE Ligase can seal the DNA gap (Helicase → Primase → DNA Pol → Exonuclease → Ligase)!',
      ],
      memoryHook: 'A=C3′-endo, B=C2′-endo, Z=Left + syn purines; G4 = H-bonds + π-stacking; Replicate = H-P-D-E-L.',
      linkedQuestionIds: ['2025-q20', '2025-q24', '2025-q25', '2025-q26', '2025-q27', '2024-q09', '2024-q12', '2023-q13', '2023-q15', '2022-q16'],
    },
    {
      id: 'm6-lo3',
      code: 'LO 6.3',
      officialText: 'Outline the flow of genetic information during gene expression',
      sourceSlide: 'Nucleic Acids I–II · Slides 44–53',
      zeroPrereqIntuition:
        'DNA stays safely locked inside the cell’s nucleus like a master reference cookbook. When a cell needs a protein, it photocopies one recipe onto disposable paper (mRNA), trims out the filler ads (introns), adds protective covers to both ends (5′ cap + 3′ poly-A tail), and sends it to the kitchen (ribosomes in the cytoplasm).',
      keyIdeas: [
        {
          heading: 'Central Dogma & Eukaryotic Gene Architecture',
          body: 'DNA → (Transcription) → pre-mRNA → (Processing: 5′ cap, 3′ poly-A tail, splicing out introns & joining exons) → mature mRNA → (Translation at ribosome) → Protein. Promoter sits upstream where RNA polymerase & transcription factors bind; 5′ and 3′ UTRs regulate stability without coding for amino acids.',
        },
        {
          heading: 'What Protects & Stabilizes mRNA? (2025 Q18!)',
          body: '• **5′ Methyl Cap (7-methylguanosine)**: protects 5′ end from degradation, helps nuclear export and ribosome binding.\n• **3′ Poly(A) Tail**: string of adenosines added to the **3′ end** (NOT the 5′ end!) that regulates mRNA stability and prevents rapid 3′ exonuclease breakdown.',
        },
      ],
      examTraps: [
        '2025 Q18: Poly(A) tail goes on the **3′ end** (Option A)—never the 5′ end! Introns are spliced OUT; exons stay IN and are expressed.',
      ],
      memoryHook: '5′ gets the Cap (hat on top); 3′ gets the Poly(A) Tail (tail at the back); Introns stay IN nucleus, Exons EXit!',
      linkedQuestionIds: ['2025-q18', '2019-q14'],
    },
    {
      id: 'm6-lo4',
      code: 'LO 6.4',
      officialText: 'Define the terms transcription and translation and relate these processes to the flow of genetic information',
      sourceSlide: 'Nucleic Acids I–II · Slides 51–58',
      zeroPrereqIntuition:
        'Transcription stays in the same language (nucleic acid DNA → nucleic acid RNA). Translation switches to a completely different language (nucleic acid RNA → amino acid protein) using tRNA molecules as bilingual dictionaries!',
      keyIdeas: [
        {
          heading: 'Transcription Directionality Rules',
          body: 'RNA polymerase reads the **template (antisense) DNA strand 3′→5′** and synthesizes the new **mRNA strand 5′→3′** (adding nucleotides to the 3′–OH end). Therefore, the mRNA matches the **coding (sense) DNA strand 5′→3′**, except **U replaces T**.',
        },
        {
          heading: 'Translation, tRNA Structure & Ribosome A-P-E Sites',
          body: '• tRNA carries its amino acid on the **3′-acceptor stem** and reads mRNA with its **anticodon loop** (D loop helps synthetase recognition; T loop helps ribosome binding).\n• Ribosome reads mRNA 5′→3′ and builds protein **N-terminus → C-terminus** across three slots: **A** (Arrival of new aminoacyl-tRNA) → **P** (Peptide chain held, **peptidyl transferase** forms peptide bond) → **E** (Exit of empty tRNA).',
        },
      ],
      workedExample: {
        title: 'Matching mRNA to Its Antiparallel DNA Template Strand (2025 Q17)',
        problem: 'An mRNA segment reads 5′-AGCGACCACUUGGGC-3′. Write the complementary DNA template strand in the 3′→5′ direction.',
        steps: [
          'Step 1 — Write 3′ directly underneath 5′ on the left, and 5′ underneath 3′ on the right (already antiparallel—do NOT reverse the string!).',
          'Step 2 — Pair every mRNA letter straight down into DNA (remember DNA uses T, NEVER U!): A→T, G→C, C→G, U→A.',
          'Step 3 — Pair letter-by-letter: 5′-AGC GAC CAC UUG GGC-3′ → 3′-TCG CTG GTG AAC CCG-5′!',
        ],
        answer: '3′-TCGCTGGTGAACCCG-5′',
        takeaway: 'Check the 3′/5′ labels on the MCQ choices FIRST! If 3′ is on the left, pair straight down; if 5′ is on the left, flip end-for-end!',
      },
      examTraps: [
        '2025 Q17: Given 5′-RNA-3′, write the complementary DNA bases straight underneath with 3′ on left and 5′ on right, using T (never U)!',
        '2020 Q50: Because translation builds N→C, if you pulse-label dividing cells with radioactive amino acids, newly completed proteins are labelled near their **C-terminus** first!',
      ],
      memoryHook: 'Always synthesize 5′→3′ (nucleic acids) and N→C (proteins)! Ribosome slots: A = Arrive, P = Peptide, E = Exit.',
      linkedQuestionIds: ['2025-q17', '2024-q14', '2020-q47', '2020-q50'],
    },
    {
      id: 'm6-lo5',
      code: 'LO 6.5',
      officialText: 'Use the codon table to predict the amino acid sequence encoded by a template DNA or mRNA sequence',
      sourceSlide: 'Nucleic Acids I–II · Slides 56–59',
      zeroPrereqIntuition:
        'The codon table ALWAYS speaks in **5′→3′ mRNA**! Never look up a tRNA anticodon or a DNA template directly in the codon table—always flip it antiparallel into 5′→3′ mRNA FIRST!',
      keyIdeas: [
        {
          heading: 'The Golden Codon ↔ Anticodon Double-Flip (Tested 4 Times!)',
          body: 'Example (2023 Q14, 2022 Q13, 2021 Q11, 2019 Q13): Suppose tRNA anticodon is **5′-CAU-3′**. What mRNA codon does it recognize, and what amino acid does it carry?\n1. Pair antiparallel underneath: `5′-C A U-3′` pairs with `3′-G U A-5′`.\n2. Reverse to read in standard 5′→3′ mRNA order: **`5′-A U G-3′`**!\n3. Look up `5′-AUG-3′` in the codon table → **Methionine (Met, start codon)**!',
          formula: 'mRNA 5′-AUG-3′  ↔  tRNA 3′-UAC-5′  =  tRNA 5′-CAU-3′',
        },
        {
          heading: 'Key Features of the Genetic Code',
          body: 'Triplet (3 bases = 1 amino acid), non-overlapping, degenerate/redundant (multiple codons per amino acid), start = **AUG (Met)**, stops = **UAA, UAG, UGA** (nearly universal, with 4 minor differences in mitochondrial DNA).',
        },
      ],
      workedExample: {
        title: 'The 4-Year Repeat tRNA Anticodon Double-Flip (2023 Q14, 2022 Q13, 2021 Q11)',
        problem: 'A tRNA carries the anticodon 5′-CAU-3′. Which amino acid does it deliver to the ribosome?',
        steps: [
          'Step 1 — NEVER look up 5′-CAU-3′ (His) or 5′-GUA-3′ (Val) directly in the codon table!',
          'Step 2 — Pair antiparallel underneath: tRNA 5′-C A U-3′ pairs with mRNA 3′-G U A-5′.',
          'Step 3 — Reverse the mRNA so it reads 5′→3′ (table format): 5′-A U G-3′!',
          'Step 4 — Look up 5′-AUG-3′ in the genetic code table → Methionine (Met, Start codon)!',
        ],
        answer: 'Methionine (Met · codon 5′-AUG-3′)',
        takeaway: 'Codon tables ONLY accept 5′→3′ mRNA! Always pair antiparallel AND reverse to 5′→3′ before reading the table.',
      },
      examTraps: [
        'HUGE TRAP: If tRNA anticodon is 5′-CAU-3′, DO NOT read it backwards as 5′-GUA-3′ (Val) or 5′-UAC-3′ (Tyr)! Pair antiparallel AND reverse: 5′-CAU-3′ ↔ 5′-AUG-3′ = Met!',
      ],
      memoryHook: 'Anticodon 5′-CAU-3′ ALWAYS pairs with mRNA 5′-AUG-3′ = Met! Always convert to 5′→3′ mRNA before touching the table.',
      linkedQuestionIds: ['2023-q14', '2022-q13', '2021-q11'],
    },
    {
      id: 'm6-lo6',
      code: 'LO 6.6',
      officialText: 'Describe major types of genetic variation, including mutations, single nucleotide polymorphisms (SNPs), and microsatellites/short tandem repeats (STRs)',
      sourceSlide: 'Nucleic Acids III · Slides 3, 10–13',
      zeroPrereqIntuition:
        'Humans share 99.9% identical DNA—the remaining 0.1% makes every person unique. We classify DNA differences by how common they are and what changed: rare disease-causing typos (mutations, <1%), common 1-letter variations (SNPs, ≥1%), and stretchy stutter-repeats used by crime labs (STRs).',
      keyIdeas: [
        {
          heading: 'Mutations vs. SNPs vs. STRs',
          body: '• **Mutations**: Rare (<1% of population), 1 or more nucleotides, often major disease impact (hereditary or acquired).\n• **SNPs (Single Nucleotide Polymorphisms)**: Common (≥1% of population), single-base differences. Often neutral or subtle—key in **pharmacogenetics** (predicting drug responders vs. non-responders, like C5 R885H Eculizumab resistance!).\n• **STRs (Short Tandem Repeats / Microsatellites)**: Short **2–6 bp** repeated units mostly in **non-coding** regions; highly variable repeat copy numbers between individuals → ideal for DNA profiling!',
        },
      ],
      comparisonTable: {
        title: 'Three Classes of Genetic Variation',
        headers: ['Type', 'Population Frequency', 'What Changes?', 'Typical Effect / Use'],
        rows: [
          ['Mutation', 'Rare (<1%)', '1 or multiple bases', 'Often major impact → genetic disorders'],
          ['SNP', 'Common (≥1%)', 'Single nucleotide', 'Neutral/subtle; pharmacogenetics & markers'],
          ['STR (Microsatellite)', 'Common polymorphic', 'Number of 2–6 bp repeats', 'Non-coding; forensic & paternity DNA profiling'],
        ],
      },
      examTraps: [
        '2025 Q14 / 2024 Q41: Forensic DNA markers that identify allelic variants are **STRs / VNTRs** (repetitive non-coding tandem repeats varying in copy number)—NOT exons of housekeeping genes!',
      ],
      memoryHook: 'Mutation = rare (<1%); SNP = common 1-letter (≥1%); STR = 2–6 bp non-coding stutters for forensics.',
      linkedQuestionIds: ['2025-q14', '2024-q41', '2022-q46'],
    },
    {
      id: 'm6-lo7',
      code: 'LO 6.7',
      officialText: 'Explain the potential consequences of DNA mutations, including silent, missense, nonsense, frameshift, and regulatory effects on gene expression and protein function',
      sourceSlide: 'Nucleic Acids III · Slides 4–9',
      zeroPrereqIntuition:
        'Imagine the sentence `THE CAT ATE THE RAT`. Swap one letter so it means the same thing = Silent. Change CAT to BAT = Missense. Put a period after THE = Nonsense. Delete one letter so every 3-letter word shifts (`THE CAA TET HER AT`) = Frameshift gibberish!',
      keyIdeas: [
        {
          heading: 'Point Substitutions & Indels (With Prof. Ling’s Clinical Examples)',
          body: '• **Silent (Synonymous)**: Changes codon, SAME amino acid (due to code degeneracy).\n• **Missense**: Changes 1 amino acid → e.g. **Sickle Cell Anemia** (β-globin Glu6Val) & **Osteogenesis Imperfecta** (Collagen Gly→Cys).\n• **Nonsense**: Creates premature STOP codon → truncated protein.\n• **In-frame Indel (multiple of 3 bp)**: Deletes/inserts whole amino acid(s) without shifting downstream frame → **Cystic Fibrosis CFTR F508del** (3 bp deleted → 1 Phe missing → misfolded Cl⁻ channel cannot reach membrane!).\n• **Frameshift Indel (NOT a multiple of 3 bp)**: Shifts every codon downstream → usually hits a premature stop → **BRCA1 185delAG** (2 bp deleted → 1863 aa tumor suppressor truncated to 38 aa → high breast/ovarian cancer risk!).\n• **Regulatory / Promoter SNPs**: Alter transcription factor binding and protein expression levels.',
        },
      ],
      examTraps: [
        'Deleting 3 nucleotides (like CFTR F508del) is an **in-frame deletion**, NOT a frameshift! Deleting 1 or 2 nucleotides (like BRCA1 185delAG) causes a **frameshift**.',
      ],
      memoryHook: 'Silent = same AA; Missense = wrong AA (Sickle); Nonsense = early STOP; 3 bp indel = in-frame (CFTR); 1–2 bp indel = frameshift (BRCA1).',
      linkedQuestionIds: ['2020-q01', '2021-q16'],
    },
    {
      id: 'm6-lo8',
      code: 'LO 6.8',
      officialText: 'Understand the basic principle and applications of DNA profiling',
      sourceSlide: 'Nucleic Acids III · Slides 13–19',
      zeroPrereqIntuition:
        'At any STR spot in the genome, you inherit one repeat-length copy from Mom and one from Dad. Amplify 13 different STR spots by PCR and sort them by size on a gel: every unrelated person produces a unique “bar code” of band lengths!',
      keyIdeas: [
        {
          heading: '5-Step DNA Fingerprinting Pipeline',
          body: 'Developed by Sir Alec Jeffreys (1984): **1) Sample collection → 2) DNA extraction → 3) PCR amplification of targeted STR loci (e.g. 13 CODIS loci) → 4) Gel/capillary electrophoresis (separates by size!) → 5) Visualization & comparison**.',
        },
        {
          heading: 'Reading Paternity & Forensic Gels',
          body: '• A heterozygote (two different repeat lengths at one locus) shows **2 bands**; a homozygote shows **1 band**.\n• In paternity testing: EVERY band in the child MUST match either the mother OR the true biological father (subtract Mom’s band first; the remaining band(s) MUST be present in the biological father!).',
        },
      ],
      workedExample: {
        title: 'Solving an STR Paternity Gel in 3 Steps (2020 Q28)',
        problem: 'At one STR locus, Mother shows bands at [600 bp, 400 bp] and Child shows bands at [600 bp, 250 bp]. Suspect Dad 1 has [600, 450], Dad 2 has [500, 250], Dad 3 has [400, 300]. Who is the biological father?',
        steps: [
          'Step 1 — Match & cross off Mother’s contribution in the Child: the 600 bp band matches Mother!',
          'Step 2 — Isolate the Child’s leftover obligate paternal band: 250 bp MUST come from the biological father!',
          'Step 3 — Scan the candidate fathers for 250 bp: ONLY Dad 2 carries the 250 bp allele (Dad 1 & Dad 3 are 100% excluded!).',
        ],
        answer: 'Dad 2 (only candidate carrying the child’s obligate 250 bp paternal allele)',
        takeaway: 'Cross off Mom’s matching bands first—every remaining band in the child MUST exist in the biological father!',
      },
      examTraps: [
        'PCR + gel electrophoresis detects **SIZE (length) differences** (great for STRs), NOT single-nucleotide substitutions that keep the fragment length identical!',
      ],
      memoryHook: 'Child’s bands = 1 from Mom + 1 from Dad. Gel electrophoresis separates STRs by SIZE.',
      linkedQuestionIds: ['2025-q14', '2024-q41', '2020-q28'],
    },
  ],
  oneMinuteRecall: [
    'Nucleoside = Base + Sugar (C1′ to Purine N9 / Pyrimidine N1 glycosidic bond); Nucleotide adds C5′ phosphate; backbone = 3′→5′ phosphodiester.',
    'Chargaff (dsDNA): %A=%T, %G=%C, %G = 50% − %A. More G≡C = higher Tm.',
    'A-DNA = C3′-endo; B-DNA = C2′-endo; Z-DNA = left-handed + syn purines. G-quadruplex = Hoogsteen H-bonds + π-stacking (+ K⁺).',
    'Replication: Helicase → Primase → DNA Pol → Exonuclease → Ligase. mRNA stability: 3′ poly(A) tail + 5′ cap. tRNA 5′-CAU-3′ pairs 5′-AUG-3′ (Met).',
    'Mutations (<1%), SNPs (≥1%), STRs (2–6 bp non-coding repeats). CFTR F508del = in-frame 3 bp; BRCA1 185delAG = 2 bp frameshift.',
  ],
};
