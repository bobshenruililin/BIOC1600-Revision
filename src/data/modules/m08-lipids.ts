import type { ModuleData } from '@/types/atlas';

export const module08Lipids: ModuleData = {
  slug: 'lipids',
  number: 8,
  title: 'Lipids, Membranes & Lipid Signalling',
  shortTitle: 'Lipids & Membranes',
  lecturer: 'Dr. Bonny B. H. Yuen',
  track: 'yuen',
  examWeight: '~4–6 Qs / exam',
  estimatedMinutes: 45,
  tagline: 'Decode Δ vs. ω fatty acid names, essential & trans fats, triacylglycerol fuel math, membrane bilayers, sphingolipids, PAF, eicosanoids & Vitamin D.',
  bigPicture:
    'Unlike proteins, DNA, and sugars, lipids are NOT repeating polymers—they are grouped by one shared personality trait: huge oily, water-hating hydrocarbon regions. That oily chemistry lets them do four indispensable jobs: pack >2× more energy per gram than carbs, build every cell’s waterproof bilayer wall, fire local and long-distance hormone signals, and supply fat-soluble cofactors.',
  prerequisiteReset: [
    {
      term: 'Fatty acid',
      plainMeaning: 'A long hydrocarbon chain (C4 to C36, usually even-numbered) capped at one end by a carboxylic acid group (–COOH).',
    },
    {
      term: 'Saturated vs. Unsaturated',
      plainMeaning: 'Saturated = NO C=C double bonds (every carbon is “saturated” with hydrogens → straight chain, packs tight like solid butter). Unsaturated = ≥1 C=C double bond (natural cis kinks prevent tight packing → liquid oil).',
    },
    {
      term: 'Amphipathic',
      plainMeaning: 'A two-faced molecule with a water-loving (hydrophilic) polar head AND water-hating (hydrophobic) oily tails. Throw amphipathic lipids into water and they automatically form bilayers!',
    },
    {
      term: 'Ester vs. Ether bond',
      plainMeaning: 'Ester = –C(=O)–O– (used in triacylglycerols, waxes, and regular glycerophospholipids). Ether = –C–O–C– (no carbonyl! Used in Platelet-Activating Factor, PAF!).',
    },
    {
      term: 'Desaturase enzyme',
      plainMeaning: 'An enzyme that inserts a C=C double bond into a fatty acid chain. Humans LACK Δ¹² and Δ¹⁵ desaturases, which is why we MUST eat ω-6 and ω-3 essential fatty acids!',
    },
  ],
  visualizerTitle: 'Fatty Acid Δ / ω Nomenclature Decoder & Live Bilayer Fluidity Lab',
  visualizerSubtitle:
    'Inspect Palmitic, Oleic, Linoleic, α-Linolenic (ALA), Arachidonic (AA), and EPA with live carbon numbering from BOTH ends (C1 carboxyl Δ vs. methyl ω), then adjust cis-unsaturation, trans fats, temperature, and cholesterol on a dynamic membrane bilayer!',
  visualizerChallenges: [
    {
      prompt: 'Load α-Linolenic acid (18:3 Δ⁹,¹²,¹⁵, 2025 Q40) and EPA (20:5 Δ⁵,⁸,¹¹,¹⁴,¹⁷, 2024 Q18) in the decoder. Subtract the LAST Δ number from the total carbon count—what omega family are both?',
      reveal:
        'ALA: 18 − 15 = 3 → ω-3! EPA: 20 − 17 = 3 → ω-3! And try Linoleic acid (18:2 Δ⁹,¹²): 18 − 12 = 6 → ω-6! Formula: ω = (Total C) − (highest Δ position)!',
    },
    {
      prompt: 'In the Bilayer Simulator, slide cis-unsaturation from 0% to 75%, then toggle Cholesterol at low vs. high temperature. How does cholesterol affect membrane behavior?',
      reveal:
        'Cholesterol’s rigid 4-ring core acts as a bidirectional fluidity buffer: at warm body temperature it restrains tail motion and increases membrane rigidity/stability (2022 Q20), while at cold temperatures it blocks tight crystalline packing!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm8-lo1',
      code: 'LO 8.1',
      officialText: 'Understand the general structures of different types of lipids',
      sourceSlide: 'Lipids · Slides 3–4, 11–13, 18–26, 33',
      zeroPrereqIntuition:
        'Sort every lipid in BIOC1600 by its backbone: 3 fatty acids on glycerol = fat storage (TAG); 2 fatty acids + phosphate head on glycerol = cell membrane (glycerophospholipid); sphingosine backbone with NO glycerol = nerve membranes & blood groups (sphingolipid); 4 fused rigid rings = cholesterol & steroids!',
      keyIdeas: [
        {
          heading: 'Fatty Acids: Packing, Melting Point & Trans Fats',
          body: '• Functional group: **carboxyl (–COOH)** + hydrocarbon chain (2025 Q38!).\n• Longer chain → lower water solubility, higher melting point. More **cis C=C** double bonds → kinked chains → poorer packing → higher fluidity & **LOWER melting point** (oils at room temp; mixing unsaturated into saturated FAs lowers the melting point, 2020 Q24!).\n• **Trans fats** (made artificially by **partial hydrogenation** of liquid oils to make them solid/shelf-stable; also naturally in ruminants): straight chains like saturated fats → raise blood TAGs, **↑ LDL (“bad” cholesterol)**, **↓ HDL (“good” cholesterol)**, ↑ inflammation → **cardiovascular disease** (2025 Q41!).',
        },
        {
          heading: 'Storage Lipids: Triacylglycerols (TAGs) & Waxes',
          body: '• **Triacylglycerols (triglycerides)**: 1 glycerol + **3 fatty acids** via **ester bonds** (nonpolar, hydrophobic; stored as **lipid droplets in adipocytes** in vertebrates and in plant seeds — 2022 Q18!).\n• **Waxes**: esters of long-chain (C14–C36) fatty acids + long-chain (C16–C30) alcohols → higher melting point than TAGs, water-repellent.',
        },
        {
          heading: 'Membrane Lipids: Glycerophospholipids, Sphingolipids & Sterols',
          body: '• **Glycerophospholipids**: glycerol + 2 fatty acids (C1 usually C16/C18 saturated, C2 usually C18/C20 unsaturated) via ester bonds + C3 polar/charged head via phosphodiester linkage.\n• **Sphingolipids**: built on **sphingosine** (18-carbon amino alcohol — contains **NO glycerol**!) + 1 fatty acid (amide link) + head group. Prominent in **neuron plasma membranes & myelin sheath** (sphingomyelin, cerebrosides like **galactocerebroside** 2021 Q37, and gangliosides). Also determine **human ABO blood groups**! Lysosomal enzyme defects cause ganglioside buildup (e.g. **Tay-Sachs disease** = β-hexosaminidase A deficiency → GM2 accumulation).\n• **Sterols (Cholesterol)**: **4 fused rings**, almost planar & rigid + polar –OH; major sterol in animal membranes (increases rigidity/modulates fluidity, 2022 Q20!).',
        },
      ],
      comparisonTable: {
        title: 'Major Lipid Classes at a Glance',
        headers: ['Lipid Class', 'Backbone', 'Tails & Bonds', 'Key Biological Role'],
        rows: [
          ['Triacylglycerol (TAG)', 'Glycerol', '3 FAs via ester bonds (nonpolar)', 'Long-term energy storage (adipocytes) & insulation'],
          ['Biological Wax', 'Long-chain alcohol', '1 long-chain FA via ester bond', 'Water-repellent coating, high melting point'],
          ['Glycerophospholipid', 'Glycerol', '2 FAs (ester) + PO₄–head (amphipathic)', 'Major structural lipid of cell bilayers'],
          ['Sphingolipid', 'Sphingosine (NO glycerol!)', '1 FA (amide) + head/sugar (amphipathic)', 'Neurons/myelin (galactocerebroside), ABO recognition'],
          ['Sterol (Cholesterol)', '4 fused carbon rings', 'Tiny –OH head + hydrocarbon tail', 'Membrane rigidity/fluidity buffer; hormone/bile/Vit D precursor'],
        ],
      },
      examTraps: [
        '2025 Q38: Fatty acids contain a **CARBOXYL** functional group (NOT aldehyde, ether, or ketone).',
        '2025 Q41: **Trans** configuration of unsaturated fatty acids is linked to cardiovascular disease (↑ LDL, ↓ HDL).',
        'Sphingolipids contain **NO glycerol**! They use sphingosine (an 18C amino alcohol).',
      ],
      memoryHook: 'TAG = 3 FAs on glycerol (fuel); Phospholipid = 2 FAs + PO₄ (membrane); Sphingolipid = NO glycerol (neurons); Sterol = 4 fused rings.',
      linkedQuestionIds: ['2025-q38', '2025-q41', '2022-q18', '2022-q20', '2021-q37', '2020-q23', '2020-q24'],
    },
    {
      id: 'm8-lo2',
      code: 'LO 8.2',
      officialText: 'Nomenclature of lipids (fatty acid Δ and ω systems and essential fatty acids)',
      sourceSlide: 'Lipids · Slides 5–10',
      zeroPrereqIntuition:
        'Biochemists name fatty acids like street addresses: total carbons, colon, number of double bonds, and where each double bond starts. Δ counts starting from the –COOH end (C1); ω counts backward from the –CH₃ tail end!',
      keyIdeas: [
        {
          heading: 'Delta (Δ) vs. Omega (ω) Numbering (GUARANTEED EXAM Q!)',
          body: '• **Δ (Delta) system**: Count **C1 at the –COOH carboxyl carbon**! Format: `TotalC : DoubleBonds (Δ positions)`. Natural PUFAs have a methylene (–CH₂–) separating double bonds (spaced by 3 carbons: e.g. 9, 12, 15 or 5, 8, 11, 14, 17) and are almost always ***cis***!\n• **ω (Omega / n) system**: Count from the far **methyl (–CH₃) end** to the FIRST double bond. Shortcut: **ω number = Total Carbons − LAST Δ position**!',
          formula: 'ω = (Total Carbons) − (Highest Δ Position)',
        },
        {
          heading: 'Essential Fatty Acids & The Arachidic/Arachidonic Trap!',
          body: 'Humans **lack Δ¹² and Δ¹⁵ desaturases**, so we cannot make ω-6 or ω-3 fatty acids from scratch—we MUST eat them!\n• **ω-6 PUFAs**: **Linoleic acid (LA)** = `18:2(Δ⁹,¹²)` (essential); **Arachidonic acid (AA)** = `20:4(Δ⁵,⁸,¹¹,¹⁴)` (essential / conditionally essential from LA).\n• **ω-3 PUFAs**: **α-Linolenic acid (ALA)** = `18:3(Δ⁹,¹²,¹⁵)` (all cis-9,12,15-octadecatrienoic acid — 2025 Q40!); converted to **EPA** `20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷)` (2024 Q18!) and **DHA** `22:6(Δ⁴,⁷,¹⁰,¹³,¹⁶,¹⁹)`.',
        },
      ],
      comparisonTable: {
        title: 'Must-Know Fatty Acids & Exact Nomenclature',
        headers: ['Common Name', 'Formula / Δ Notation', 'ω Family', 'Essential?'],
        rows: [
          ['Palmitic acid', '16:0 (saturated)', '—', 'No (synthesized in body)'],
          ['Stearic acid', '18:0 (saturated)', '—', 'No'],
          ['Arachidic acid (TRAP!)', '20:0 (saturated!)', '—', 'NO! (Do NOT confuse with Arachidonic!)'],
          ['Oleic acid', '18:1(Δ⁹) cis-9-octadecenoic', 'ω-9', 'No (humans have Δ⁹ desaturase)'],
          ['Linoleic acid (LA)', '18:2(Δ⁹,¹²) cis,cis-9,12-octadecadienoic', 'ω-6', 'YES (Essential! 2025 Q39)'],
          ['α-Linolenic acid (ALA)', '18:3(Δ⁹,¹²,¹⁵) all cis-9,12,15-octadecatrienoic', 'ω-3', 'YES (Essential! 2025 Q40)'],
          ['Arachidonic acid (AA)', '20:4(Δ⁵,⁸,¹¹,¹⁴)', 'ω-6', 'YES (2024 Q17, 2023 Q29)'],
          ['EPA', '20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷)', 'ω-3', 'From ALA / fish oil (2024 Q18)'],
        ],
      },
      workedExample: {
        title: 'Decoding Any Skeletal Fatty Acid in 15 Seconds (2025 Q40 & 2024 Q18)',
        problem: 'A skeletal drawing shows an 18-carbon fatty acid with 3 cis double bonds starting at carbons 9, 12, and 15 (counting COOH as C1). Write its shorthand Δ notation, ω family, and full IUPAC name.',
        steps: [
          'Step 1 — Count ALL carbons starting at –COOH = C1 → 18 carbons (= octadeca-).',
          'Step 2 — Count C=C double bonds = 3 (-trienoic), all bent in cis geometry → Δ⁹,¹²,¹⁵ → shorthand 18:3 (Δ⁹,¹²,¹⁵)!',
          'Step 3 — Find the ω family using our 1-second formula: ω = Total C − Highest Δ = 18 − 15 = 3 → ω-3 essential fatty acid (α-Linolenic acid, ALA)!',
          'Step 4 — Assemble the IUPAC name: all cis-9,12,15-octadecatrienoic acid!',
        ],
        answer: '18:3(Δ⁹,¹²,¹⁵) · ω-3 · all cis-9,12,15-octadecatrienoic acid (ALA)',
        takeaway: 'ALWAYS count –COOH as C1! Then check ω = Total C − Last Δ (and double-check ArachidONic 20:4 vs. ArachIDic 20:0!).',
      },
      examTraps: [
        '2024 Q17 CLASSIC TRAP: **Arachidic acid (20:0)** is a saturated non-essential fat; **Arachidonic acid (20:4 ω-6)** is the essential PUFA!',
        '2025 Q40: α-linolenic acid has **18 carbons (octadeca-)** and **3 cis double bonds (-trienoic)** at **9, 12, 15** → `all cis-9,12,15-octadecatrienoic acid` (Option C)!',
        '2024 Q18: When counting carbons on a skeletal fatty acid drawing, ALWAYS include the –COOH carbon itself as **C1**!',
      ],
      memoryHook: 'Humans lack Δ12 & Δ15 desaturases → ω-6 (LA 18:2, AA 20:4) & ω-3 (ALA 18:3, EPA 20:5) are essential! C1 = COOH.',
      linkedQuestionIds: ['2025-q39', '2025-q40', '2024-q17', '2024-q18', '2023-q28', '2023-q29', '2022-q17'],
    },
    {
      id: 'm8-lo3',
      code: 'LO 8.3',
      officialText: 'Explain the various functions of lipids: as fuels, in membrane structure, in cell signaling, and as cofactors',
      sourceSlide: 'Lipids · Slides 14–17, 21, 27–38',
      zeroPrereqIntuition:
        'Lipids pull quadruple duty in the body: (1) compact waterproof fuel tanks (TAGs), (2) flexible selective cell barriers (bilayers), (3) local & systemic chemical messengers (PIP, PAF, eicosanoids, steroid hormones), and (4) digestive detergents & hormone precursors (bile acids, Vitamin D₃).',
      keyIdeas: [
        {
          heading: '1. Fuels & Insulation (TAGs & Lipases)',
          body: '• Why TAGs beat glycogen for long-term storage (~4,000 kJ vs. ~1,760 kJ per 100 g — >2× energy!): (a) fatty acid carbons are **more reduced** (more C–H bonds → bigger oxidation payoff), and (b) TAGs are **hydrophobic/anhydrous** (zero heavy water hydration shell; minimal osmotic effect!). Also insulate polar & hibernating animals.\n• **Lipases** hydrolyze stored TAGs into **glycerol** (can enter glycolysis! 2020 Q26) + **free fatty acids** (2024 Q20!). Regulated by cAMP (starvation/exercise/catecholamines ↑ cAMP → ↑ lipolysis; insulin/feeding ↓ cAMP → ↓ lipolysis).',
        },
        {
          heading: '2. Membrane Structure & 3. Cell Signalling (PIP, PAF, Eicosanoids, Steroids)',
          body: '• **Phosphatidylinositol (PI → PIP)** via PI-kinase/phosphatase regulates cell growth, survival, and membrane trafficking.\n• **Platelet-Activating Factor (PAF)** (2024 Q26!): a specific **phospholipid** that is an **ETHER lipid** (NOT an ester lipid at C1!), secreted by WBCs/platelets/endothelial cells → stimulates platelet aggregation, **inflammation**, and allergic responses.\n• **Eicosanoids** (20-carbon PUFA hormones from **arachidonate 20:4 ω-6**): **Prostaglandins** (uterus contraction, wake-sleep, ↑ fever/inflammation/pain — blocked by NSAIDs), **Thromboxanes** (blood clotting), **Leukotrienes** (lung airway constriction), **Lipoxins** (anti-inflammatory).\n• **Steroid hormones** (from cholesterol: cortisol, aldosterone, testosterone, estradiol, progesterone): ride protein carriers in blood → bind nuclear receptors → alter gene expression.',
        },
        {
          heading: '4. Cofactors & Precursors (Bile Acids & Vitamin D₃ → Calcitriol)',
          body: '• **Bile acids** (cholesterol derivatives, e.g. taurocholic acid): amphipathic detergents that **emulsify** dietary fats into tiny droplets/micelles for pancreatic lipase.\n• **Vitamin D / Calcitriol (2023 Q30, 2022 Q30!)**: Skin converts **7-dehydrocholesterol** + **UVB light** → Vitamin D₃ (cholecalciferol) → Liver hydroxylates to 25(OH)D → Kidney hydroxylates to active **1α,25-dihydroxyvitamin D₃ (calcitriol)**, which regulates Ca²⁺ uptake in intestine, kidney & bone (deficiency → rickets!).',
        },
      ],
      workedExample: {
        title: 'Dissecting Lipid Functions: TAG Lipolysis (2024 Q20) & PAF Trap (2024 Q26)',
        problem: '(A) Lipase hydrolyzes a triacylglycerol during fasting—which product can enter glycolysis directly? (B) Which statement about Platelet-Activating Factor (PAF) is TRUE: ester lipid, anti-inflammatory, secreted by RBCs, or ether phospholipid?',
        steps: [
          '(A) Lipase cleaves 3 ester bonds to yield 3 Fatty Acids + 1 Glycerol. Fatty acids convert to Acetyl-CoA (cannot enter glycolysis or make net glucose), whereas 3-carbon GLYCEROL converts to DHAP and jumps straight into glycolysis!',
          '(B) Eliminate the 3 classic PAF traps: PAF is an ETHER lipid at C1 (NOT ester!), is PRO-inflammatory (NOT anti-inflammatory!), and is secreted by WBCs/platelets/endothelial cells (NOT RBCs!) → it IS an ether phospholipid!',
        ],
        answer: '(A) Glycerol (via DHAP)  |  (B) PAF is an ether phospholipid',
        takeaway: 'Remember two unique lipid facts: ONLY Glycerol from TAGs enters glycolysis, and PAF is the famous ETHER phospholipid!',
      },
      examTraps: [
        '2024 Q26 (PAF): PAF IS a phospholipid (Option B), is PRO-inflammatory (NOT anti-inflammatory!), is an **ETHER** lipid (NOT ester!), and is secreted by WBCs/platelets/endothelial cells (NOT RBCs!).',
        '2024 Q20: **Lipase** catalyzes triacylglycerol hydrolysis (releases glycerol + 3 fatty acids). And **glycerol** (NOT acetyl-CoA!) is the TAG hydrolysis product that enters glycolysis (2020 Q26)!',
        '2023 Q30: Direct precursor to calcitriol = **7-dehydrocholesterol** (Vitamin D pathway!).',
      ],
      memoryHook: 'TAG = >2× energy (reduced + dry), cut by Lipase; PAF = ether phospholipid (inflammation); 7-dehydrocholesterol → Skin(UVB) → Liver → Kidney(Calcitriol).',
      linkedQuestionIds: ['2024-q20', '2024-q26', '2023-q30', '2023-q31', '2022-q30', '2020-q26'],
    },
  ],
  oneMinuteRecall: [
    'Fatty acids have a carboxyl group; cis C=C kinks lower melting point; trans fats (partial hydrogenation) ↑ LDL, ↓ HDL → CVD.',
    'Δ counts from C1 (–COOH); ω = Total C − last Δ. Humans lack Δ12 & Δ15 desaturases → Linoleic (18:2 ω-6), ALA (18:3 ω-3), Arachidonic (20:4 ω-6) are essential (NOT saturated Arachidic 20:0!).',
    'TAGs (3 FAs + glycerol, ester bonds) store >2× energy/g (more reduced + anhydrous), hydrolyzed by Lipase (glycerol enters glycolysis).',
    'Sphingolipids have NO glycerol (sphingosine; neurons/myelin/ABO). Cholesterol = 4 rigid fused rings (rigidity/fluidity buffer + precursor to bile salts, steroids, Vit D).',
    'PAF = ether phospholipid (pro-inflammatory, platelet aggregation); Eicosanoids from arachidonate (PG, TX, LT, Lipoxins); 7-dehydrocholesterol → calcitriol.',
  ],
};
