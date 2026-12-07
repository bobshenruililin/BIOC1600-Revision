export type MemoryHotspotId =
  | 'metabolism'
  | 'nucleic'
  | 'labs'
  | 'proteins'
  | 'carbs'
  | 'lipids-buffers';

export interface MemoryCard {
  id: string;
  hotspotId: MemoryHotspotId;
  title: string;
  pastPaperProof: string;
  recallPrompt: string;
  mustRemember: string[];
  mnemonicTitle: string;
  mnemonic: string;
  plainEnglish: string;
  examTrap: string;
  moduleSlug: string;
  loCode: string;
}

export interface MemoryHotspot {
  id: MemoryHotspotId;
  number: number;
  title: string;
  shortTitle: string;
  examWeight: string;
  accentHex: string;
  softBg: string;
  borderHex: string;
  whyMemorize: string;
  visualTitle: string;
  visualSubtitle: string;
}

export const MEMORY_HOTSPOTS: MemoryHotspot[] = [
  {
    id: 'metabolism',
    number: 1,
    title: 'Metabolism & Vitamins',
    shortTitle: 'Metabolism',
    examWeight: '8–9 MCQs / exam',
    accentHex: '#b85828',
    softBg: '#fbf0e1',
    borderHex: '#e6c7a1',
    whyMemorize:
      'Understanding "glucose makes ATP" is not enough — HKU tests exact irreversible vs. bypass enzyme names, exact NADH/ATP counts, the upside-down PDH phosphorylation switch, and vitamin absorption/toxicity.',
    visualTitle: 'Glycolysis 3-Gate vs. Gluconeogenesis 4-Bypass Switchboard & PDH Light Switch',
    visualSubtitle: 'Toggle Fed (Insulin) vs. Fasting (Glucagon) to see which enzymes stay ON, which flip OFF, and why pyruvate takes 2 detours.',
  },
  {
    id: 'nucleic',
    number: 2,
    title: 'Nucleic Acids: Forms, Bonds & Process Order',
    shortTitle: 'Nucleic Acids',
    examWeight: '4–9 MCQs / exam (9 in 2025!)',
    accentHex: '#2d5986',
    softBg: '#eaf0f7',
    borderHex: '#c7d8ea',
    whyMemorize:
      '2025 jumped to 9 nucleic-acid questions testing exact sugar-pucker names (C2′-endo vs C3′-endo), syn Z-DNA, G-quadruplexes, Purine N9 vs Pyrimidine N1, and exact DNA replication enzyme order.',
    visualTitle: 'A-DNA · B-DNA · Z-DNA · G-Quadruplex Inspector & 6-Step Replication Conveyor',
    visualSubtitle: 'Switch between all 4 DNA structures and step through the exact replication enzyme sequence tested in 2025 Q20.',
  },
  {
    id: 'labs',
    number: 3,
    title: 'Lab Practicals: Extraction, PCR & ELISA',
    shortTitle: 'Lab Practicals',
    examWeight: '6–7 MCQs / exam (Easiest Marks!)',
    accentHex: '#126d5f',
    softBg: '#ecf4f0',
    borderHex: '#b8d8cc',
    whyMemorize:
      'Almost 15% of the entire final exam comes straight from Labs 1 & 3! Every single mark is pure reagent/step recall: SDS, Na⁺, Ethanol, 95/55/72°C PCR, STR bands, and Direct/Indirect/Sandwich ELISA.',
    visualTitle: 'Interactive ELISA Layer Builder (Direct · Indirect · Sandwich) & DNA Extraction Tube',
    visualSubtitle: 'Click each ELISA format to watch antibody layers snap onto the plate and see why Indirect amplifies signal!',
  },
  {
    id: 'proteins',
    number: 4,
    title: 'Amino Acids & Protein Structure Numbers',
    shortTitle: 'AAs & Proteins',
    examWeight: '7–11 MCQs / exam',
    accentHex: '#6b3fa0',
    softBg: '#f3ecfa',
    borderHex: '#d8c5ec',
    whyMemorize:
      'You cannot guess 1-letter mutation codes (R190S, D416G), peptide net charges, Gly/Pro/Ile/Thr exceptions, or α-helix pitch (5.4 Å) and H-bond counts (n−4 vs 3₁₀ n−3) from intuition alone.',
    visualTitle: 'Interactive 20 Amino Acid Code Wall (Sound-Alike Tricks) & α-Helix Number Ruler',
    visualSubtitle: 'Tap any amino acid tile to reveal its 1-letter mnemonic, charge at pH 7, pKa, and exact past-paper trap.',
  },
  {
    id: 'carbs',
    number: 5,
    title: 'Carbohydrates: Linkages, Chiral Counts & Glycoproteins',
    shortTitle: 'Carbohydrates',
    examWeight: '6 MCQs / exam',
    accentHex: '#3f6e4a',
    softBg: '#edf5ef',
    borderHex: '#c2dbc8',
    whyMemorize:
      'Six guaranteed questions hinge on exact ring chiral counts (5 vs 4), non-reducing double-anomeric locks (Trehalose & Sucrose), α vs β linkages, and N-linked (Asn) vs O-linked (Ser/Thr) attachments.',
    visualTitle: 'Reducing vs. Non-Reducing Sugar Lock Visualizer (Maltose · Sucrose · Trehalose)',
    visualSubtitle: 'Test which disaccharides can pop their ring open into a reducing aldehyde and why Trehalose (1↔1) stays locked shut!',
  },
  {
    id: 'lipids-buffers',
    number: 6,
    title: 'Lipids, Essential FAs & The 2 Buffer Must-Knows',
    shortTitle: 'Lipids & Buffers',
    examWeight: '4–6 MCQs / exam',
    accentHex: '#9b3a24',
    softBg: '#fbe9e4',
    borderHex: '#e4b6a7',
    whyMemorize:
      'A compact list tested every year: essential fatty acid Δ-positions (LA 18:2, ALA 18:3, Arachidonic 20:4 vs Arachidic 20:0!), myelin sphingolipids, ether PAF, and blood vs. cell buffers.',
    visualTitle: 'Interactive Essential Fatty Acid Δ-Carbon Counter (LA · ALA · Arachidonic · EPA)',
    visualSubtitle: 'Click each fatty acid to trace every double bond from the COOH head (#1) and spot the ω-3 / ω-6 tail.',
  },
];

export const MEMORY_CARDS: MemoryCard[] = [
  // ==================== 1. METABOLISM & VITAMINS ====================
  {
    id: 'mem-glyc-gluco',
    hotspotId: 'metabolism',
    title: '3 Irreversible Glycolysis Gates vs. 4 Gluconeogenesis Bypasses',
    pastPaperProof: '2025 Q47 · 2024 Q31 · 2023 Q38 & Q40 · 2020 Q20',
    recallPrompt: 'Name all 3 irreversible glycolysis enzymes (including the committed step) AND all 4 unique gluconeogenesis bypass enzymes.',
    mustRemember: [
      '**3 Irreversible Glycolysis Gates:** (Step 1) **Hexokinase**, (Step 3 — Committed Step!) **PFK-1**, (Step 10) **Pyruvate Kinase**.',
      '**4 Unique Gluconeogenesis Bypasses:** (Bypass Step 10 — takes TWO!) **Pyruvate carboxylase** + **PEP carboxykinase (PEPCK)**; (Bypass Step 3) **Fructose 1,6-bisphosphatase**; (Bypass Step 1) **Glucose 6-phosphatase**.',
      '**Pyruvate Kinase Name Trap:** In glycolysis it transfers P **from PEP onto ADP → makes ATP** (phosphorylation of ADP, NOT pyruvate!).',
    ],
    mnemonicTitle: '“Help Poor Pyruvate” → “Pyruvate Can’t Pass Funny Gates”',
    mnemonic:
      'Glycolysis down = **H**exokinase · **P**FK-1 · **P**yruvate kinase (**H-P-P**). Climbing back UP = **P**yruvate carboxylase + **P**EPCK (2 steps just to escape the bottom pit!) → **F**1,6-BPase → **G**6Pase!',
    plainEnglish:
      'Think of glycolysis as a 10-step staircase with **3 one-way waterfalls** that release huge free energy. When your liver needs to make fresh glucose during fasting (gluconeogenesis), it walks backwards up the 7 gentle steps—but has to build **4 special bypass elevators** around the 3 waterfalls (2 elevators at the deepest waterfall at Step 10!).',
    examTrap:
      'MCQ options love sneaking ONE gluconeogenesis enzyme (like PEPCK or F1,6-BPase) into a list of glycolysis enzymes. Spot any “phosphatase” or “carboxylase” → that is GLUCONEOGENESIS!',
    moduleSlug: 'metabolism-vitamins',
    loCode: 'LO 9.2–9.3',
  },
  {
    id: 'mem-stoich',
    hotspotId: 'metabolism',
    title: 'Exact Energy Counts (2-2-2 · 3-1-1-2 · 4-2-2) & Organelles',
    pastPaperProof: '2025 Q45 · 2024 Q29, Q30 & Q32',
    recallPrompt: 'State the exact net products of Glycolysis, TCA (per 1 Acetyl-CoA), Gluconeogenesis cost, and where each occurs.',
    mustRemember: [
      '**Glycolysis (Cytoplasm):** Net per glucose = **2 Pyruvate + 2 ATP + 2 NADH**.',
      '**TCA / Krebs Cycle (Mitochondrial Matrix):** Per **1 Acetyl-CoA** = **3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂** *(double for 1 glucose!)*',
      '**Gluconeogenesis (2 Pyruvate → 1 Glucose):** Costs **4 ATP + 2 GTP + 2 NADH** (= 6 high-energy phosphate bonds!).',
      '**ETC / Chemiosmosis (Inner Mitochondrial Membrane):** Pumps **H⁺** into intermembrane space; **O₂** is the final electron acceptor → **~28 ATP**.',
    ],
    mnemonicTitle: 'Phone Numbers of Metabolism: 2-2-2 · 3-1-1-2 · 4-2-2',
    mnemonic:
      'Glycolysis = **2-2-2** (2 Pyr, 2 ATP, 2 NADH). TCA per Acetyl-CoA = **3-1-1-2** (3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ — “3 Naughty Foxes Got 2 Coins”). Rebuilding glucose costs **4-2-2** (4 ATP, 2 GTP, 2 NADH — more expensive to rebuild than break!).',
    plainEnglish:
      'Glycolysis happens out in the open **cytoplasm** and gives a quick trickle of cash (2 ATP). The real goldmine happens inside the **mitochondria**, where the TCA cycle strips high-energy electrons onto **NADH** and **FADH₂** “delivery trucks” and sends them to the ETC to pump protons and spin ATP Synthase.',
    examTrap:
      'Always check if the TCA question asks “per **1 Acetyl-CoA**” (3-1-1-2) or “per **1 Glucose**” (6-2-2-4)! And never forget the **1 GTP** made by substrate-level phosphorylation in TCA!',
    moduleSlug: 'metabolism-vitamins',
    loCode: 'LO 9.2',
  },
  {
    id: 'mem-pdh-switch',
    hotspotId: 'metabolism',
    title: 'PDH Phosphorylation Switch (Insulin ON vs. Glucagon OFF)',
    pastPaperProof: '2025 Q44 · 2024 Q28 · 2020 Q22',
    recallPrompt: 'Does phosphorylation ACTIVATE or INHIBIT Pyruvate Dehydrogenase (PDH)? Which hormone turns PDH ON?',
    mustRemember: [
      '**PDH–P (Phosphorylated) = INACTIVE (OFF!)** — catalyzed by **PD kinase** (stimulated by **Glucagon**, high Acetyl-CoA, high NADH).',
      '**PDH (Dephosphorylated) = ACTIVE (ON!)** — catalyzed by **PD phosphatase** (stimulated by **Insulin** and Ca²⁺).',
      '**Broken PD phosphatase** → PDH stays trapped phosphorylated (OFF) → **less Acetyl-CoA & less energy production**!',
    ],
    mnemonicTitle: '“P = PAUSE (Parked!)” · “Insulin = IN-switch”',
    mnemonic:
      'Putting a **P** on **P**DH **P**arks it (**OFF!**). **Insulin** (after a meal, plenty of sugar) cuts P off so pyruvate burns into Acetyl-CoA. **Glucagon** (fasting, glucose is *gone*) slaps P on so pyruvate is saved to rebuild blood sugar!',
    plainEnglish:
      'PDH is the one-way bridge converting Pyruvate into Acetyl-CoA. Once pyruvate crosses that bridge, mammals can NEVER turn Acetyl-CoA back into glucose! So during fasting (**Glucagon**), your body locks the bridge (**phosphorylates PDH = OFF**) to rescue pyruvate for your brain.',
    examTrap:
      'Students instinctively assume “phosphorylation = activated.” For **PDH** (and Glycogen Synthase), it is the exact **OPPOSITE**: Phosphorylated = INACTIVE!',
    moduleSlug: 'metabolism-vitamins',
    loCode: 'LO 9.2',
  },
  {
    id: 'mem-hypoxia-nad',
    hotspotId: 'metabolism',
    title: 'Hypoxia & Lactate Fermentation (Why Muscles Make Lactate)',
    pastPaperProof: '2025 Q49 · 2024 Q34 · 2023 Q43 · 2022 Q29 (4 Years Straight!)',
    recallPrompt: 'When oxygen runs out, why must cells convert Pyruvate into Lactate instead of stopping at Pyruvate?',
    mustRemember: [
      'Without **O₂**, the ETC and TCA cycle jam → **NADH piles up** and free **NAD⁺ runs out**.',
      'Glycolysis Step 6 (**GAPDH**) desperately needs **NAD⁺** — without it, even the 2 anaerobic ATP stop!',
      '**Lactate dehydrogenase** reduces Pyruvate → Lactate specifically to **oxidize NADH back into NAD⁺** so glycolysis keeps running!',
    ],
    mnemonicTitle: '“Lactate Empties the NADH Dump Trucks”',
    mnemonic:
      '**No O₂? Lactate Saves NAD⁺!** Lactate itself makes **zero** extra ATP—it is purely a recycling trick to turn full `NADH` back into empty `NAD⁺`!',
    plainEnglish:
      'Picture `NAD⁺` as empty dump trucks hauling electrons out of glycolysis. Normally, the mitochondrial ETC unloads them onto `O₂`. When you sprint and run out of oxygen, every truck is stuck full (`NADH`). Dumping those electrons onto pyruvate (making lactate) empties the trucks back into `NAD⁺` so glycolysis can keep churning out emergency ATP!',
    examTrap:
      'Wrong options claim fermentation “produces extra ATP directly” or “feeds the TCA cycle.” Fermentation makes **0 ATP itself**—it solely regenerates **NAD⁺** for glycolysis!',
    moduleSlug: 'metabolism-vitamins',
    loCode: 'LO 9.3',
  },
  {
    id: 'mem-vitamins',
    hotspotId: 'metabolism',
    title: 'Fat-Soluble (A, D, E, K) vs. Water-Soluble (B, C) Vitamins',
    pastPaperProof: '2025 Q42 · 2024 Q19 · 2023 Q30 & Q32 · 2022 Q30 · 2020 Q25 · 2019 Q27 & Q29',
    recallPrompt: 'Compare absorption, storage, and toxicity of A/D/E/K vs. B/C vitamins, plus Folate (B9) & Vitamin D precursor.',
    mustRemember: [
      '**Fat-Soluble (`A, D, E, K`):** Absorbed via **lymphatic system inside chylomicrons**; stored in liver & fat → **can build up to TOXIC levels** (especially **Vitamin A**!).',
      '**Water-Soluble (`B-complex & C`):** Absorbed directly into **blood (hepatic portal vein)**; excess washes out in urine → low toxicity, must replenish often.',
      '**Folate (Vitamin B9):** Essential for DNA/nucleotide synthesis; deficiency in early pregnancy causes **neural tube defects** (spina bifida).',
      '**Vitamin D (`Calcitriol`):** Made in skin from **7-dehydrocholesterol** + UV sunlight → active hormone **calcitriol** regulates Ca²⁺.',
    ],
    mnemonicTitle: '“A Fat Duck Eats Kale in Lymph” · “B9 = Baby’s Spine”',
    mnemonic:
      '**A-D-E-K** = **Fat-soluble** (travels in **lymph/chylomicrons**, sticks in fat → **toxic** if overdosed). **B & C** = **Water-soluble** (blood **portal vein**, peed out). **B9 (Folate)** rhymes with **Baby’s Spine** (Neural Tube Defects)!',
    plainEnglish:
      'Because oil and water don’t mix, oily vitamins (`A, D, E, K`) have to be packaged into fat droplets (**chylomicrons**) and shipped through the lymph before entering blood—and because your body stores fat, overdosing them accumulates to toxic levels. Watery vitamins (`B, C`) dissolve straight into gut blood and any surplus simply exits in your urine.',
    examTrap:
      'Don’t mix up transport routes: **Water-soluble → Portal Vein (blood)**; **Fat-soluble → Lymph / Chylomicrons**! Also know Vitamin D’s exact precursor: **7-dehydrocholesterol**.',
    moduleSlug: 'metabolism-vitamins',
    loCode: 'LO 9.4',
  },

  // ==================== 2. NUCLEIC ACIDS ====================
  {
    id: 'mem-nuc-atoms',
    hotspotId: 'nucleic',
    title: 'Pentose Carbons (1′–5′) & Purine N9 vs. Pyrimidine N1',
    pastPaperProof: '2025 Q23 & Q28 · 2024 Q13 · 2023 Q12 · 2022 Q15',
    recallPrompt: 'Which pentose carbon attaches to the base, which to the phosphate, what bond connects them, and which base nitrogens attach?',
    mustRemember: [
      '**C1′:** Attaches to the nitrogenous base via a **β-N-glycosidic bond**.',
      '**Purine (`A, G` — 2 rings):** Attaches via **N9** (`N9–C1′`). **Pyrimidine (`C, T, U` — 1 ring):** Attaches via **N1** (`N1–C1′`).',
      '**C2′:** Tells DNA (`–H`, deoxy) from RNA (`–OH`, reactive → RNA hydrolyzes in base!).',
      '**C3′:** Free `3′-OH` growing hook where the next nucleotide adds. **C5′:** Carries the **phosphate** group.',
    ],
    mnemonicTitle: '“Big Purine = Big Number (N9); Small Pyrimidine = N1”',
    mnemonic:
      'Count the 5′ sugar carbons like a hand: **1′ = Base** (Purine **N9** / Pyrimidine **N1**), **2′ = DNA vs RNA**, **3′ = Growing End**, **5′ = Phosphate Flag**!',
    plainEnglish:
      'Biochemists add a prime symbol (`′`) to sugar carbons (`1′` to `5′`) purely so you don’t confuse them with the numbered atoms on the ring-shaped base (`N1`, `N9`). Every DNA/RNA backbone is built by linking the `5′` phosphate of the incoming nucleotide onto the `3′-OH` hand of the existing chain (`5′ → 3′`).',
    examTrap:
      '2025 Q23 & Q28 tested BOTH the exact bond name (**β-N-glycosidic**, NOT α and NOT O-glycosidic!) and **N9** specifically for purines!',
    moduleSlug: 'nucleic-acids',
    loCode: 'LO 6.1',
  },
  {
    id: 'mem-dna-forms',
    hotspotId: 'nucleic',
    title: 'A-DNA vs. B-DNA vs. Z-DNA vs. G-Quadruplex',
    pastPaperProof: '2025 Q25 & Q26 · 2024 Q9',
    recallPrompt: 'Contrast sugar pucker, handedness, glycosidic angle, and H-bond type across B-DNA, A-DNA, Z-DNA, and G-Quadruplex.',
    mustRemember: [
      '**B-DNA (Normal cellular DNA):** Right-handed, **`C2′-endo`** sugar pucker, all bases **`anti`**, ~10.5 bp/turn.',
      '**A-DNA (Dehydrated DNA & dsRNA / RNA–DNA hybrids):** Right-handed, wider/shorter, **`C3′-endo`** sugar pucker (forced by RNA’s bulky 2′-OH!).',
      '**Z-DNA (Alternating Purine–Pyrimidine, e.g. GCGC):** **Left-handed** zig-zag backbone; purines flip into **`syn`** conformation!',
      '**G-Quadruplex:** 4 Guanines planar-linked by **Hoogsteen H-bonds** (NOT Watson–Crick), stabilized by central **`K⁺` / `Na⁺`**, enriched at **telomeres**.',
    ],
    mnemonicTitle: '“B = 2′-endo Biological · A = 3′-endo RNA · Z = Zig-zag Left Syn · G4 = Hoogsteen K⁺”',
    mnemonic:
      'Notice the alphabetical flip: **B** uses C**2′**-endo, **A** uses C**3′**-endo! **Z** = **Z**ig-zag **Left** with **S**yn purines! **G-Quad** = 4 **G**s holding hands via **Hoogsteen** bonds around a **`K⁺`** coin at chromosome ends (telomeres).',
    plainEnglish:
      'A pentose ring isn’t flat—it bends like a folded envelope (“sugar pucker”). Pushing carbon 2′ upward (`C2′-endo`) gives sleek **B-DNA**; pushing carbon 3′ upward (`C3′-endo`) makes stubby **A-DNA**. Normally bases point away from the sugar (`anti`), but in **Z-DNA** every purine twists inward (`syn`), reversing the spiral to left-handed!',
    examTrap:
      'Watch out for **Hoogsteen vs. Watson–Crick** (G-quadruplex uses Hoogsteen!) and **C2′-endo (B-DNA) vs. C3′-endo (A-DNA / RNA)**.',
    moduleSlug: 'nucleic-acids',
    loCode: 'LO 6.3–6.4',
  },
  {
    id: 'mem-rep-order',
    hotspotId: 'nucleic',
    title: 'DNA Replication Enzyme Sequence & Supercoiling (Lk = Tw + Wr)',
    pastPaperProof: '2025 Q20 · 2023 Q13 & Q15 · 2022 Q16',
    recallPrompt: 'Give the exact 6-enzyme order of prokaryotic DNA replication and the rule for changing Linking Number (Lk).',
    mustRemember: [
      '**Exact Replication Order:** (1) **Helicase** (unzips dsDNA) → (2) **SSB proteins** (prevent re-annealing) → (3) **Primase** (lays short **RNA** primer) → (4) **DNA Pol III** (main 5′→3′ synthesizer) → (5) **DNA Pol I** (removes RNA primers & fills DNA) → (6) **DNA Ligase** (seals final phosphodiester nick).',
      '**Topoisomerase / DNA Gyrase:** Cuts & rejoins strands to relieve supercoiling tension ahead of the fork.',
      '**Topology Rule (`Lk = Tw + Wr`):** In covalently closed circular DNA, **`Lk` NEVER changes unless a strand is cut** (by topoisomerase)! Twisting changes trade 1-for-1 with Writhe.',
    ],
    mnemonicTitle: '“He Sees Prime Polishes Polish Lines”',
    mnemonic:
      '**He**licase → **S**SB → **Prime**ase → **Pol** III (main builder) → **Pol** I (primer cleaner) → **Li**gase (glue!). For topology: **No Cut = No Change in Lk!**',
    plainEnglish:
      'DNA polymerases have one quirky rule: they can ONLY extend an existing `3′-OH`—they can’t start from thin air! That’s why **Primase** must drop a tiny RNA starter strip first, **Pol III** races along copying DNA, **Pol I** swaps the temporary RNA strips for real DNA, and **Ligase** glues the final crack shut.',
    examTrap:
      'Don’t confuse **DNA Pol III** (main elongator) with **DNA Pol I** (primer remover), and remember **Primase makes an RNA primer**, NOT a DNA primer!',
    moduleSlug: 'nucleic-acids',
    loCode: 'LO 6.6 & 6.8',
  },
  {
    id: 'mem-mrna-anticodon',
    hotspotId: 'nucleic',
    title: 'mRNA Processing, Ribozyme & The 5′-CAU-3′ Anticodon Trap',
    pastPaperProof: '2025 Q17 & Q18 · 2024 Q14 · 2023 Q14 & Q50 · 2022 Q13 · 2021 Q11',
    recallPrompt: 'What 3 edits modify eukaryotic pre-mRNA, what catalyzes peptide bonds in the ribosome, and what codon pairs with anticodon 5′-CAU-3′?',
    mustRemember: [
      '**Eukaryotic mRNA Processing (3 edits):** **5′ 7-methylguanosine (`m⁷G`) cap**, **3′ Poly(A) tail**, and **splicing** (removes **introns**, joins **exons**).',
      '**Peptidyl Transferase:** Catalyzes peptide bond formation on the ribosome — it is an **rRNA ribozyme** (catalytic RNA, NOT a protein!) in the large subunit.',
      '**Reverse Transcriptase:** Copies **mRNA → cDNA** (used by retroviruses & RT-PCR).',
      '**Antiparallel Base-Pairing Rule:** Always flip `5′↔3′`! Anticodon `5′-CAU-3′` reads `3′-UAC-5′` against mRNA → pairs with codon **`5′-AUG-3′` (Met)**!',
    ],
    mnemonicTitle: '“Cap the 5′ Head · Wag the 3′ Tail · Flip Before Looking Up the Codon!”',
    mnemonic:
      'Never pair `5′-CAU-3′` straight across into `GUA`! Write it backwards (`3′-UAC-5′`), then pair underneath: **`5′-AUG-3′` (Start / Met)**! Remember: **Introns stay IN the nucleus; Exons EXit!**',
    plainEnglish:
      'DNA and RNA strands only zip together **head-to-toe (antiparallel)**—like two lanes of traffic going opposite directions. Because genetic code tables ALWAYS list mRNA codons in the `5′ → 3′` direction, you MUST flip any `5′ → 3′` template strand or tRNA anticodon end-for-end before reading the amino acid.',
    examTrap:
      'The `5′-CAU-3′` anticodon question appeared **4 different years** (`2023, 2022, 2021, 2019`) specifically to catch students who forget to reverse `5′→3′`!',
    moduleSlug: 'nucleic-acids',
    loCode: 'LO 6.7',
  },

  // ==================== 3. LAB PRACTICALS ====================
  {
    id: 'mem-lab-extract',
    hotspotId: 'labs',
    title: 'Lab 1: DNA Extraction’s 3 Magic Reagents (SDS · Na⁺ · Ethanol)',
    pastPaperProof: '2025 Q11 & Q12 · 2024 Q36 & Q37 · 2022 Q41 & Q44',
    recallPrompt: 'State the exact chemical job of 1% SDS, Na⁺ (salt), and Cold Ethanol during genomic DNA extraction.',
    mustRemember: [
      '**1% SDS (Detergent):** Dissolves phospholipid cell & nuclear **membranes** (lysis) and denatures proteins.',
      '**Na⁺ ions (NaCl):** Shield/neutralize the **negatively charged phosphate backbone** of DNA so strands stop repelling each other.',
      '**Cold Ethanol / Isopropanol:** Lowers the dielectric constant of water → **reduces DNA solubility** so DNA precipitates out as visible white threads!',
    ],
    mnemonicTitle: '“Soap Pops → Salt Hugs → Cold Alcohol Drops”',
    mnemonic:
      '**S**DS = **S**oap (pops oily membranes). **Na⁺** = positive shield hugging negative `PO₄⁻` DNA. **Cold Ethanol** = pushes DNA out of water so it clumps!',
    plainEnglish:
      'DNA is trapped inside fatty cell walls and hates clumping together because every phosphate along its spine carries a negative charge (`−` repels `−`). Soap (`SDS`) breaks open the fatty walls, positively charged salt (`Na⁺`) wraps around the negative spine to calm the repulsion, and cold alcohol strips away the water jacket so pure DNA drops out of solution.',
    examTrap:
      'Ethanol does **NOT** “dissolve DNA” or “break membranes”—it **reduces DNA solubility** to precipitate it! And **SDS** (not ethanol) lyses the cell membrane.',
    moduleSlug: 'lab-practicals',
    loCode: 'LO 10.1',
  },
  {
    id: 'mem-lab-pcr',
    hotspotId: 'labs',
    title: 'Lab 1: PCR 3 Temperatures, Ingredients & Exponential Math',
    pastPaperProof: '2025 Q13 · 2024 Q15, Q38 & Q39 · 2022 Q43 · 2021 Q45 · 2020 Q30',
    recallPrompt: 'Name the 3 PCR temperatures & events, what primers are made of, why Taq is used, and duplex vs. strand counts after n cycles.',
    mustRemember: [
      '**Step 1 · Denaturation (~95°C):** Breaks H-bonds to unzip dsDNA into single strands.',
      '**Step 2 · Annealing (~50–65°C):** Short **single-stranded DNA primers** (NOT RNA!) bind flanking the target.',
      '**Step 3 · Extension (~72°C):** Heat-stable ***Taq* DNA polymerase** (+ dNTPs + **Mg²⁺**) extends 5′→3′.',
      '**Exponential Count:** Starting from 1 duplex, after `n` cycles = **`2ⁿ` double-stranded copies** = **`2ⁿ⁺¹` single strands** *(Cycle 1 makes 2 new strands = 4 total strands!)*.',
    ],
    mnemonicTitle: '“95° Melt · 55° Stick · 72° Copy” (Hot → Cool → Warm)',
    mnemonic:
      'Think of PCR like a tiny thermal photocopier: **95°** unzips the book, **55°** puts **ssDNA** bookmarks on the exact page, and **72°** lets heat-proof ***Taq*** copy it! Watch **duplexes (`2ⁿ`) vs. single strands (`2ⁿ⁺¹`)**!',
    plainEnglish:
      'Normal human DNA polymerase would cook like egg whites at 95°C! *Taq* polymerase comes from a hot-spring bacterium (*Thermus aquaticus*), so it survives 30+ boiling cycles without dying—letting you turn 1 molecule of DNA into over a billion copies (`2³⁰`) in two hours.',
    examTrap:
      'In cells, Primase makes **RNA** primers. In **PCR**, we add synthetic **single-stranded DNA primers** (`2022 Q43`)! Also check whether the question asks for *new strands*, *total single strands*, or *dsDNA copies*!',
    moduleSlug: 'lab-practicals',
    loCode: 'LO 10.2',
  },
  {
    id: 'mem-lab-str-gel',
    hotspotId: 'labs',
    title: 'Lab 1: Forensic STR / VNTR & Agarose Gel Electrophoresis',
    pastPaperProof: '2025 Q14 · 2024 Q41 · 2023 Q46 · 2022 Q46 · 2021 Q44 · 2020 Q28 & Q29',
    recallPrompt: 'What are STR/VNTR loci, how many bands does a heterozygote show, and which electrode does DNA run toward?',
    mustRemember: [
      '**STR / VNTR:** **Non-coding repetitive** DNA regions where people differ in repeat copy number (length polymorphism).',
      '**Band Count:** You inherit 1 allele from Mom + 1 from Dad → **Heterozygote = 2 bands**; **Homozygote = 1 thick band**. Every child band MUST come from either Mom or Dad!',
      '**Gel Migration:** Negative phosphate backbone pulls DNA toward the **positive (`+`) anode (red)**; **smaller fragments run faster/farther**!',
    ],
    mnemonicTitle: '“Run to Red (+) · Small = Fast · 2 Different Alleles = 2 Bands”',
    mnemonic:
      'DNA is **negative** (`PO₄⁻`), so it always **Runs to Red (`+` anode)**! In paternity gels, cross off Mom’s matching band in the child—the **leftover band MUST match the biological father**!',
    plainEnglish:
      'Agarose gel is a microscopic jungle gym of tangled sugar fibers. When electricity pulls negatively charged DNA toward the `+` pole, short pieces squeeze through the mesh effortlessly and race to the bottom, while long pieces get tangled near the top wells.',
    examTrap:
      'Forensic STRs sit in **non-coding** DNA (NOT protein-coding exons!), because non-coding repeat counts mutate freely without harming the person—creating unique genetic fingerprints.',
    moduleSlug: 'lab-practicals',
    loCode: 'LO 10.3',
  },
  {
    id: 'mem-lab-elisa',
    hotspotId: 'labs',
    title: 'Lab 3: Direct vs. Indirect vs. Sandwich ELISA & Blocking/TMB',
    pastPaperProof: '2025 Q15 & Q16 · 2024 Q40 · 2023 Q48 & Q49 · 2022 Q47 & Q49 · 2020 Q32',
    recallPrompt: 'Explain Blocking, Chromogen (TMB), and the exact architectural difference between Direct, Indirect, and Sandwich ELISA.',
    mustRemember: [
      '**Blocking (BSA / Skim Milk):** Coats empty sticky plastic well spots to prevent **non-specific antibody binding** (stops false positives!).',
      '**Direct ELISA:** Enzyme (HRP) is linked directly to the **Primary (1°) Antibody** (fast, less sensitive).',
      '**Indirect ELISA:** Unlabeled **1° Ab** binds antigen, then **enzyme-linked 2° Ab** binds 1° Ab → **SIGNAL AMPLIFICATION** (multiple 2° Abs bind each 1° Ab!).',
      '**Sandwich ELISA:** Plate is pre-coated with **unconjugated Capture Antibody** → traps antigen → detection Ab binds on top (like a burger!).',
      '**Chromogen (e.g. TMB):** Colorless substrate converted by HRP enzyme into a **colored product** measured by absorbance.',
    ],
    mnemonicTitle: '“Block Blank Plastic · Indirect = 2° Amplifier · Sandwich = Capture Bottom Bun”',
    mnemonic:
      '**Direct** = 1 antibody wearing the lamp. **Indirect** = 2° antibodies gang up on 1° Ab to **amplify brightness**. **Sandwich** = **unconjugated capture Ab** sits on the bottom plastic bun!',
    plainEnglish:
      'ELISA plates are made of sticky plastic designed to grab proteins. If you forget to **block** the empty plastic with cheap harmless protein (milk/BSA), your enzyme-tagged antibody will stick straight to the bare plastic and glow brightly even when ZERO disease antigen is present (false positive!).',
    examTrap:
      '2025 Q15–16 & 2024 Q40 love testing **WHY we use a secondary antibody in Indirect ELISA** (signal amplification + one universal 2° Ab works for many 1° Abs!) and **what Blocking does**.',
    moduleSlug: 'lab-practicals',
    loCode: 'LO 10.4',
  },

  // ==================== 4. AMINO ACIDS & PROTEINS ====================
  {
    id: 'mem-aa-codes',
    hotspotId: 'proteins',
    title: 'All 20 Amino Acid 1-Letter Codes & Charge Groups at pH 7',
    pastPaperProof: '2025 Q22 & Q31 · 2024 Q10 & Q11 · 2022 Q10 · 2021 Q16 · 2020 Q1 & Q40',
    recallPrompt: 'Decode the 9 tricky 1-letter codes (D, E, K, R, N, Q, F, Y, W) and state which 5 AAs carry charge at pH 7.',
    mustRemember: [
      '**Positive (+1) at pH 7 (Basic):** **K** (Lys, `pKa ~10.5`), **R** (Arg, `pKa ~12.5`); **H** (His, `pKa ~6.0` → mostly **0** at pH 7, **+1** at pH 5!).',
      '**Negative (−1) at pH 7 (Acidic):** **D** (Asp, `pKa ~3.9`), **E** (Glu, `pKa ~4.1`).',
      '**The 9 Weird 1-Letter Codes:** **D** = Asp, **E** = Glu, **K** = Lys, **R** = Arg, **N** = Asn, **Q** = Gln, **F** = Phe, **Y** = Tyr, **W** = Trp.',
      '**pI Shortcut:** Average the **two `pKa` values flanking the ZERO-charge zwitterion** (for acidic D/E = average the two low `pKa`s; for basic K/R/H = average the two high `pKa`s!).',
    ],
    mnemonicTitle: 'Sound-Alike 1-Letter Decoder + “K-R-H = Basic · D-E = Acidic”',
    mnemonic:
      '**aRginine (`R`)** · **asparDic (`D`)** · **glutamEte (`E`)** · **asparagiNe (`N`)** · **Q-tamine (`Q`)** · **Fenylalanine (`F`)** · **tYrosine (`Y`)** · **tWiptophan (`W`, double ring!)** · **`K` is right next to `L` for Lysine!**',
    plainEnglish:
      'Think of every amino acid’s `pKa` as its “proton-dropping pH.” Whenever the surrounding pH is **BELOW** a group’s `pKa` (acidic, swimming in extra `H⁺`), the group stays **protonated** (`–COOH` = 0, `–NH₃⁺` = +1). Whenever pH is **ABOVE** `pKa`, it loses its proton (`–COO⁻` = −1, `–NH₂` = 0)!',
    examTrap:
      'Watch **Histidine (`pKa ~6.0`)**! At pH 7 it is mostly neutral (`0`), NOT `+1`—but at **pH 5** (`2019 Q39`) it flips to **`+1`**! And in `S-T-R-E-E-T` at pH 7, don’t forget N-term (`+1`) and C-term (`−1`) cancel each other out!',
    moduleSlug: 'amino-acids',
    loCode: 'LO 4.2–4.3',
  },
  {
    id: 'mem-aa-exceptions',
    hotspotId: 'proteins',
    title: 'The 4 Famous Amino Acid Exceptions + Collagen & PKU',
    pastPaperProof: '2025 Q30, Q31 & Q32 · 2024 Q2, Q7, Q8 & Q16 · 2023 Q1 & Q2 · 2022 Q2 & Q9',
    recallPrompt: 'Name the achiral AA, the two 2-chiral-center AAs, the helix-breaker/cis-bond AA, the D-AA neurotransmitter, collagen’s repeat, and PKU.',
    mustRemember: [
      '**Glycine (G):** ONLY **achiral** AA (`R = H`), **most** Ramachandran freedom, allows **left-handed** helices.',
      '**Isoleucine (I) & Threonine (T):** ONLY two AAs with **2 chiral centers** (Cα + Cβ).',
      '**Proline (P):** Rigid ring → **least** Ramachandran freedom, **α-helix breaker**, **~10% cis peptide bond** exception, preferred at **Position 2 of β-turns**.',
      '**D-Serine:** Physiological **D-amino acid neurotransmitter** (co-agonist at NMDA receptors).',
      '**Collagen:** Repeating **`Gly–X–Y` (`Gly–Pro–4-Hyp`)** triple helix; **post-translational hydroxylation** of Pro requires **Vitamin C**!',
      '**PKU (Phenylketonuria):** Defective phenylalanine hydroxylase cannot convert **Phe → Tyr**.',
    ],
    mnemonicTitle: '“G = Ghost Chiral · I & T = Twin Chirals · P = Party-Pooper”',
    mnemonic:
      '**G**ly = **0** chiral Cs (fits tight **G**ly-Pro-Hyp collagen core!). **I**le & **T**hr = **2** chiral Cs (**“IT has Two!”**). **P**ro = **P**arty-pooper (breaks helices, bends **β-turn Pos 2**, allows **10% cis**).',
    plainEnglish:
      'Every normal amino acid has 4 different groups attached to `Cα`, making it left-handed (`L-form`, CORN rule). Glycine’s side chain is a second `H`, so it’s symmetric (achiral) and super flexible—whereas Proline’s side chain loops back and handcuffs its own backbone nitrogen, locking it rigid and stealing the `N–H` hydrogen needed for α-helix H-bonds!',
    examTrap:
      'Remember **10% cis peptide bonds occur PRECEDING Proline (`X–Pro`)** (`2023 Q2`), and collagen’s **4-hydroxyproline** is a **post-translational modification** (`2025 Q32`), NOT genetically encoded by a codon!',
    moduleSlug: 'protein-structure',
    loCode: 'LO 4.1 & 5.8',
  },
  {
    id: 'mem-helix-angles',
    hotspotId: 'proteins',
    title: 'Backbone Angles (φ, ψ, ω) & Exact Helix Ruler Numbers',
    pastPaperProof: '2025 Q19, Q21 & Q29 · 2024 Q3 & Q4 · 2023 Q4–Q8 · 2022 Q5–Q8 · 2021 Q6–Q9',
    recallPrompt: 'Define φ, ψ, and ω bonds, right-handed α-helix pitch/residues/angles/H-bonds, 3₁₀-helix H-bonds, and helical wheel same-face spacing.',
    mustRemember: [
      '**Backbone Bonds:** **`φ` = `N–Cα`** (`C′–N–Cα–C′`), **`ψ` = `Cα–C′`** (`N–Cα–C′–N`), **`ω` = `C′–N`** (rigid planar peptide bond, `180°` trans).',
      '**Peptide Bonds in n Residues:** Always **`n − 1`**.',
      '**Right-Handed α-Helix:** **`3.6` residues/turn**, **`1.5 Å` rise/res**, **`5.4 Å` pitch**, Ramachandran **`(−60°, −45° to −60°)`** (bottom-left quadrant!).',
      '**Helix H-Bonds:** α-helix links **`C=O` of `i` → `N–H` of `i+4`** (**`n − 4`** H-bonds); **`3₁₀`-helix** links `i → i+3` (**`n − 3`** H-bonds, *2025 Q29*!).',
      '**Same Face of Amphipathic Helix:** Residues spaced **`+3, +4, +7`** sit on the same side! (Amphipathic **β-strand** alternates every 2nd residue: hydrophobic–polar–hydrophobic!).',
    ],
    mnemonicTitle: '“Alphabetical N–Cα–C′ = φ then ψ” · “3.6 × 1.5 = 5.4 Å”',
    mnemonic:
      'Walk N→C across `Cα`: **Φ (`N–Cα`) comes before Ψ (`Cα–C′`)** alphabetically! For H-bonds: **α-helix (`3.6₁₃`) = `i → i+4` (`n − 4`)**; **`3₁₀`-helix = `i → i+3` (`n − 3`)**!',
    plainEnglish:
      'Because the `C′–N` peptide bond has partial double-bond character, it acts like a flat stiff playing card (`ω = 180°`). The entire protein chain only bends at the two single-bond swivels flanking each `Cα` (`φ` before `Cα`, `ψ` after `Cα`). A Ramachandran plot simply maps which `(φ, ψ)` swivel combos avoid slamming atoms into each other!',
    examTrap:
      'In **2025 Q29**, students memorized `n − 4` blindly and missed that the question asked about a **`3₁₀`-helix (`n − 3`)**! Also check Newman projections (`2025 Q21`, `2024 Q4`): look down `N→Cα` = **φ**, look down `Cα→C′` = **ψ**!',
    moduleSlug: 'protein-structure',
    loCode: 'LO 5.2–5.5',
  },

  // ==================== 5. CARBOHYDRATES ====================
  {
    id: 'mem-carb-chiral',
    hotspotId: 'carbs',
    title: 'Cyclic Chiral Center Counts (+1 Rule) & Stereoisomer Pairs',
    pastPaperProof: '2025 Q33, Q34 & Q37 · 2024 Q21 & Q22 · 2023 Q33 · 2020 Q16',
    recallPrompt: 'How many chiral centers are in cyclic glucose vs. cyclic fructose? What turns a D-sugar into its L-enantiomer? How are Mannose & Galactose related?',
    mustRemember: [
      '**Chiral Center +1 Rule on Cyclization:** Open-chain aldohexose (Glucose/Mannose) has **4** → **Cyclic = 5**! Open-chain ketohexose (Fructose) has **3** → **Cyclic = 4**!',
      '**Enantiomer (D ↔ L):** Mirror image — MUST flip **EVERY SINGLE** chiral center (`2025 Q34, 2024 Q22`)!',
      '**Epimers vs. Diastereomers:** Differ at **only 1** chiral C = **Epimers** (Glucose & Mannose at C2; Glucose & Galactose at C4). Differ at **≥ 2** chiral Cs = **Diastereomers** (**Mannose & Galactose** differ at C2 AND C4 → diastereomers, NOT epimers!).',
      '**Anomers (`α` vs. `β`):** Differ ONLY at the new **anomeric carbon** (C1 in aldoses, C2 in ketoses). **Pyranose** = 6-membered ring; **Furanose** = 5-membered ring.',
    ],
    mnemonicTitle: '“Closing the Ring Adds +1 Chiral Carbon” · “Enantiomer = Flip ALL!”',
    mnemonic:
      '**Aldohexose: 4 → 5**; **Ketohexose: 3 → 4**! To spot **L-Fructose** from **D-Fructose** on a Fischer diagram, flip **EVERY** horizontal `–OH` left↔right (never just the bottom one!).',
    plainEnglish:
      'In open-chain glucose, Carbon 1 is a flat `C=O` aldehyde (only 3 partners → NOT chiral). The moment the chain curls up into a ring, Carbon 1 grabs an `–OH` and gains **4 different partners**—creating a brand-new 5th chiral center (the **anomeric carbon**) that can point either down (`α`) or up (`β`)!',
    examTrap:
      'Students often think flipping ONLY the C5 `–OH` makes the L-enantiomer—WRONG! Flipping only 1 carbon creates an **epimer**, NOT an enantiomer. Enantiomers flip **every** chiral carbon!',
    moduleSlug: 'carbohydrates',
    loCode: 'LO 7.1',
  },
  {
    id: 'mem-carb-links',
    hotspotId: 'carbs',
    title: 'Non-Reducing Disaccharides & Polysaccharide Linkages',
    pastPaperProof: '2025 Q35 & Q36 · 2024 Q23 & Q24 · 2022 Q28 · 2021 Q29 · 2020 Q11 & Q12',
    recallPrompt: 'Which two disaccharides are NON-REDUCING (and why)? State the exact linkages of Starch, Glycogen, Cellulose, and Chitin.',
    mustRemember: [
      '**Non-Reducing Sugars (BOTH anomeric carbons locked!):** **Sucrose** (`Glc α1 ↔ β2 Fru`) and **Trehalose** (`Glc α1 ↔ α1 Glc`) — tested **2025 Q36 & 2024 Q24**!',
      '**Reducing Disaccharides (1 free anomeric carbon):** **Maltose** (`α1→4`) and **Lactose** (`β1→4`). *(Ketoses like fructose also reduce in base by tautomerizing into an **aldehyde**!)*',
      '**Energy Storage (`α`):** **Starch** (amylose `α1→4`; amylopectin `α1→4` + `α1→6`) & **Glycogen** (`α1→4` + frequent `α1→6` branches).',
      '**Structural Fibers (`β`):** **Cellulose** (Glc `β1→4` straight rods held by inter-chain H-bonds) & **Chitin** (GlcNAc `β1→4`).',
    ],
    mnemonicTitle: '“Head-to-Head = Locked Shut (Non-Reducing!)” · “α = Edible · β = Beams”',
    mnemonic:
      '**S**ucrose (`1↔2`) & **T**rehalose (`1↔1`) lock **BOTH** anomeric heads together → **S**hut **T**ight = **Non-Reducing**! **α** = soft coiled **A**ppetite (starch/glycogen); **β** = straight **B**uilding **B**eams (cellulose/chitin).',
    plainEnglish:
      'A sugar is called “reducing” if its ring can pop back open into a free **aldehyde (`–CHO`)** capable of donating electrons (reducing `Cu²⁺`). Only an **unlocked anomeric carbon** (a hemiacetal) can pop open. When two sugars weld their two anomeric carbons directly head-to-head (`1↔1` Trehalose or `1↔2` Sucrose), neither ring can open!',
    examTrap:
      'HKU loves **Trehalose (`α1↔α1`)** (`2025 Q36` & `2024 Q24`) because textbooks emphasize Sucrose and students forget Trehalose is ALSO non-reducing!',
    moduleSlug: 'carbohydrates',
    loCode: 'LO 7.2',
  },
  {
    id: 'mem-glycoconj',
    hotspotId: 'carbs',
    title: 'Glycoproteins (N- vs. O-Linked), GAGs & Lectins (P-Selectin)',
    pastPaperProof: '2025 Q46 · 2024 Q25 & Q27 · 2023 Q37',
    recallPrompt: 'Which amino acids receive N-linked vs. O-linked sugars? What are GAGs and Lectins (P-selectin)?',
    mustRemember: [
      '**N-Linked Glycoproteins:** Sugar attaches to the amide **N** of **Asparagine (Asn)**.',
      '**O-Linked Glycoproteins:** Sugar attaches to the hydroxyl **–OH** of **Serine (Ser)** or **Threonine (Thr)**.',
      '**Glycosaminoglycans (GAGs):** Long, negatively charged repeating disaccharides in the **extracellular matrix (ECM)** (cartilage, lubrication, shock absorption).',
      '**Lectins (e.g. P-Selectin):** Sugar-binding proteins that read cell-surface glycan barcodes — **P-selectin** slows white blood cells (**leukocyte rolling**) at inflammation sites.',
    ],
    mnemonicTitle: '“N is in AsN · O is on OH (Ser/Thr)” · “Lectins Read Sugar Barcodes”',
    mnemonic:
      '**N**-linked → **AsN** (literally ends in **N**!). **O**-linked → **Ser / Thr** (the two **OH** amino acids!). **GAGs** = **G**ooey **A**nionic **G**el in ECM. **Selectins** = immune **velcro** for rolling white blood cells.',
    plainEnglish:
      'Cells coat their outer membranes with branched sugar trees (glycoconjugates) like molecular ID tags. Proteins called **lectins** act as barcode scanners—for example, when tissue gets injured, blood-vessel **P-selectin** grabs sugar tags on passing white blood cells so they roll to a stop and squeeze into the wound.',
    examTrap:
      'Don’t confuse **peptidoglycan** (bacterial cell walls) with **GAGs / proteoglycans** (animal extracellular matrix — `2024 Q25`)!',
    moduleSlug: 'carbohydrates',
    loCode: 'LO 7.3',
  },

  // ==================== 6. LIPIDS & THE 2 BUFFER FACTS ====================
  {
    id: 'mem-essential-fa',
    hotspotId: 'lipids-buffers',
    title: 'Essential Fatty Acids, Δ-Notation & The Arachidonic Spelling Trap',
    pastPaperProof: '2025 Q39, Q40 & Q41 · 2024 Q17 & Q18 · 2023 Q28 & Q29 · 2022 Q17',
    recallPrompt: 'Name the 2 essential fatty acids with their exact Δ-notation, plus Arachidonic acid vs. Arachidic acid, and EPA.',
    mustRemember: [
      '**Linoleic Acid (LA · ω-6 · ESSENTIAL):** **`18:2 (Δ⁹,¹²)`** — 18 carbons, 2 *cis* double bonds at C9 & C12.',
      '**α-Linolenic Acid (ALA · ω-3 · ESSENTIAL):** **`18:3 (Δ⁹,¹²,¹⁵)`** — 18 carbons, 3 *cis* double bonds at C9, C12, C15.',
      '**Arachidonic Acid (ω-6 · eicosanoid precursor):** **`20:4 (Δ⁵,⁸,¹¹,¹⁴)`** — watch the spelling trap vs. saturated **Arachidic acid (`20:0`)**!',
      '**EPA (ω-3 · fish oil):** **`20:5 (Δ⁵,⁸,¹¹,¹⁴,¹⁷)`**.',
      '**Melting Point Rule:** More ***cis* kinks** → looser packing → **LOWER melting point** (liquid oil). **Trans** fats stay straight like saturated fats → raise LDL, lower HDL (cardiovascular risk).',
    ],
    mnemonicTitle: '“Humans Stop at Δ⁹ → Must Eat 18:2 & 18:3” · “ArachidONic = 4 Bonds ON!”',
    mnemonic:
      'Count in **+3 steps**! **LA = 18:2 (`9, 12`)**, **ALA = 18:3 (`9, 12, 15`)**; **Arachidonic = 20:4 (`5, 8, 11, 14`)**, **EPA = 20:5 (`5, 8, 11, 14, 17`)**! **ArachidONic** (*ON* fire with 4 double bonds) ≠ **ArachIDic** (20:0 plain saturated!).',
    plainEnglish:
      'Delta (`Δ`) counts carbons starting from the **`–COOH` head (`C1`)**, while Omega (`ω`) counts backward from the **`–CH₃` tail** (`18 − 12 = ω-6`; `18 − 15 = ω-3`). Humans lack enzymes to insert double bonds past C9, so we literally cannot make LA or ALA and must eat them in plant oils, nuts, or fish!',
    examTrap:
      'In **2024 Q17**, **Arachidic acid** (`20:0`, NOT essential!) was planted as a 1-letter spelling trap next to **Arachidonic acid** (`20:4`)! Always read every syllable!',
    moduleSlug: 'lipids',
    loCode: 'LO 8.1',
  },
  {
    id: 'mem-special-lipids',
    hotspotId: 'lipids-buffers',
    title: 'Named Membrane & Signaling Lipids + Glycerol → Glycolysis',
    pastPaperProof: '2024 Q20 & Q26 · 2022 Q20 · 2021 Q37 · 2020 Q23 & Q26',
    recallPrompt: 'Identify the myelin sphingolipid, the ether phospholipid signal, cholesterol’s dual fluidity role, and which TAG product enters glycolysis.',
    mustRemember: [
      '**Galactocerebroside (Sphingolipid):** Major glycosphingolipid insulating the **myelin sheath** of nerves (`2021 Q37`).',
      '**Platelet-Activating Factor (PAF):** Potent signaling **ether phospholipid** (ether bond at C1 instead of ester — `2024 Q26`).',
      '**Cholesterol:** **Bidirectional fluidity buffer** — prevents membranes from **freezing solid when cold** AND prevents them from **melting too runny when hot**!',
      '**Triacylglycerol (TAG) Hydrolysis:** **Lipase** splits TAG → **3 Fatty Acids + Glycerol**. **Glycerol** enters **glycolysis** directly (via DHAP — `2020 Q26`)!',
    ],
    mnemonicTitle: '“Galacto-Cerebro = Brain Cable · PAF = Ether · Cholesterol = Thermostat”',
    mnemonic:
      '**Cerebro**side = **Cerebr**al/nerve **myelin**! **PAF** = the famous **Ether** phospholipid! **Cholesterol** = **Membrane Thermostat** (keeps fluidity right in the middle at BOTH cold & hot temperatures!).',
    plainEnglish:
      'Picture fatty acid tails like spaghetti strands in a bilayer. At low temperatures, bulky flat **cholesterol** wedges between the tails so they can’t pack into a rigid crystal; at high temperatures, that same stiff cholesterol ring holds nearby floppy tails still so the membrane doesn’t fall apart!',
    examTrap:
      'Fatty acids broken down to Acetyl-CoA can NEVER build net glucose in humans—ONLY the **glycerol** backbone of TAGs enters glycolysis/gluconeogenesis!',
    moduleSlug: 'lipids',
    loCode: 'LO 8.2–8.3',
  },
  {
    id: 'mem-buffers-thermo',
    hotspotId: 'lipids-buffers',
    title: 'The Only 2 Must-Memorize Facts from Modules 1–3 (Buffers & Math Shortcuts)',
    pastPaperProof: '2025 Q6 & Q10 · 2024 Q49 · 2023 Q27 · 2022 Q35 & Q37 · 2021 Q20 · 2019 Q45',
    recallPrompt: 'Name the main blood vs. intracellular buffers, phosphate’s 3 pKa values (and species at pH 7.4), and the two fast log/ΔG shortcuts.',
    mustRemember: [
      '**Main Blood Buffer:** **Bicarbonate (`H₂CO₃ / HCO₃⁻`)**. **Main Intracellular Buffer:** **Phosphate (`H₂PO₄⁻ / HPO₄²⁻`)**.',
      '**Phosphoric Acid (`H₃PO₄`) 3 pKa Steps:** **`2.1` → `7.2` → `12.4`** (`H₃PO₄` → `H₂PO₄⁻` → **`HPO₄²⁻`** → `PO₄³⁻`). At physiological **pH 7.4** (> 7.2), **`HPO₄²⁻`** is the dominant species! (At pH 2.9, `H₂PO₄⁻` wins!).',
      '**Best Buffer Rule:** Always pick the acid whose **`pKa` is within ±1 of target pH** (closest to target pH wins!).',
      '**Two 1-Second Mental Math Constants:** **`−5.7 kJ/mol = 10× K′eq`** at 25°C; **`log₁₀(2) ≈ 0.30`**; **`(µg/mL) ÷ kDa = µM`**!',
    ],
    mnemonicTitle: '“B for Blood = Bicarbonate · Cell = Phosphate (2 – 7 – 12)”',
    mnemonic:
      'Remember phosphate’s staircase by the easy numbers **`2.1 · 7.2 · 12.4`** (add ~5 each jump!). Since blood/cell pH (`7.4`) sits **just above `7.2`**, the second-deprotonated ion **`HPO₄²⁻`** wins!',
    plainEnglish:
      'Every time the pH crosses a `pKa` threshold going upward, the molecule loses one more `H⁺`. Cross `2.1` → loses 1st H (`H₂PO₄⁻`); cross `7.2` → loses 2nd H (`HPO₄²⁻`); cross `12.4` → loses 3rd H (`PO₄³⁻`). That 3-step ladder solves 4 different HKU past-paper questions in under 5 seconds!',
    examTrap:
      'In Henderson–Hasselbalch (`pH = pKa + log([A⁻]/[HA])`), `2022 Q36` deliberately asked for the **flipped ratio `[HA]/[A⁻]` (`[H₂PO₄⁻]/[HPO₄²⁻]`)** — always check which species is on top!',
    moduleSlug: 'water-ph-buffers',
    loCode: 'LO 3.6–3.7',
  },
];
