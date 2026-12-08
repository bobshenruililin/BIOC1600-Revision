import type { ModuleData } from '@/types/atlas';

export const module09Metabolism: ModuleData = {
  slug: 'metabolism-vitamins',
  number: 9,
  title: 'Metabolism, Cellular Respiration & Vitamins',
  shortTitle: 'Metabolism & Vitamins',
  lecturer: 'Dr. Bonny B. H. Yuen',
  track: 'yuen',
  examWeight: '~7–9 Qs / exam (highest single-deck yield!)',
  estimatedMinutes: 60,
  tagline: 'Follow glucose through all 10 steps of glycolysis, PDH regulation, TCA cycle, ETC chemiosmosis, lactate fermentation, gluconeogenesis bypasses & vitamin classes.',
  bigPicture:
    'Everything you learned about thermodynamics, ATP, carbohydrates, and lipids comes together right here! Cells burn fuel in controlled bite-sized steps—glycolysis (cytosol) → PDH link → TCA cycle (mitochondrial matrix) → Electron Transport Chain & chemiosmosis (inner mitochondrial membrane)—harvesting ~30–36 ATP per glucose, reversing course in the liver during fasting (gluconeogenesis), and relying on vitamins as essential non-caloric coenzymes and hormones.',
  prerequisiteReset: [
    {
      term: 'Catabolism vs. Anabolism',
      plainMeaning: 'Catabolism = BREAKING DOWN food (exergonic, releases energy, makes ATP & NADH). Anabolism = BUILDING UP biomolecules (endergonic, spends ATP & NADPH).',
    },
    {
      term: 'Oxidation vs. Reduction (OIL RIG)',
      plainMeaning: 'Oxidation Is Loss of electrons; Reduction Is Gain of electrons. NAD⁺ and FAD are “electron taxis”: empty taxis (NAD⁺, FAD) pick up electrons from food to become loaded taxis (NADH, FADH₂) headed for the ETC!',
    },
    {
      term: 'Substrate-Level Phosphorylation vs. Chemiosmosis',
      plainMeaning: 'Substrate-level = an enzyme directly hands a phosphate from a high-energy substrate (1,3-BPG or PEP) onto ADP (small ATP yield: 2 in glycolysis, 2 in TCA). Chemiosmosis = ETC pumps H⁺ protons across the inner mitochondrial membrane, and protons rushing back through ATP synthase spin out ~26–32 ATP!',
    },
    {
      term: 'Kinase vs. Phosphatase',
      plainMeaning: 'Kinase = transfers a phosphate group FROM ATP onto a target. Phosphatase = chops a phosphate group OFF using water (hydrolysis).',
    },
    {
      term: 'Vitamin',
      plainMeaning: 'An essential, NON-CALORIC organic nutrient needed in tiny (µg–mg) dietary amounts. Vitamins DO contain chemical bond energy, but humans lack enzymes to burn them for calories—we use them as coenzymes, antioxidants, and hormone precursors!',
    },
  ],
  visualizerTitle: 'Cellular Respiration, Gluconeogenesis & Vitamin Transport Atlas',
  visualizerSubtitle:
    'Switch between Aerobic Respiration, Hypoxic / Red Blood Cell Fermentation, and Fasting Gluconeogenesis; click any of the 10 glycolysis steps to see its enzyme, ΔG°′, ATP/NADH balance, and the 4 gluconeogenesis bypass enzymes; toggle Insulin vs. Glucagon on PDH; and compare Fat-Soluble vs. Water-Soluble Vitamins.',
  visualizerChallenges: [
    {
      prompt: 'Toggle “Hypoxic / RBC Mode” in the Metabolism Visualizer (2025 Q49, 2024 Q34). Why MUST pyruvate be reduced to lactate when oxygen runs out?',
      reveal:
        'Without O₂, the ETC halts and NADH piles up, starving Step 6 (GAPDH) of NAD⁺! Converting pyruvate → lactate uses up NADH to regenerate **NAD⁺** so glycolysis can keep making 2 net ATP per glucose!',
    },
    {
      prompt: 'Toggle “Fasting / Gluconeogenesis Mode” (2025 Q47, 2024 Q31). Which 3 irreversible glycolysis enzymes cannot run backwards, and which 4 unique gluconeogenesis enzymes bypass them?',
      reveal:
        'The 3 irreversible glycolysis enzymes are **Hexokinase (Step 1), PFK-1 (Step 3), and Pyruvate kinase (Step 10)**. Gluconeogenesis bypasses them using **4 unique enzymes**: Glucose 6-phosphatase (Step 1), Fructose 1,6-bisphosphatase (Step 3), and Pyruvate carboxylase + PEP carboxykinase (Step 10)!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm9-lo1',
      code: 'LO 9.1',
      officialText: 'Understand the relationship between catabolism and anabolism, and connect this knowledge to thermodynamics',
      sourceSlide: 'Metabolisms and Vitamins · Slides 3–4, 7, 40',
      zeroPrereqIntuition:
        'Catabolism and anabolism are the two halves of a rechargeable battery loop: catabolism breaks down carbs, fats, and proteins (downhill, −ΔG) to recharge ADP → ATP, and anabolism drains ATP → ADP to power uphill (+ΔG) cell construction!',
      keyIdeas: [
        {
          heading: 'The Catabolism–Anabolism Energy Cycle (2025 Q48!)',
          body: '• **Catabolism** (complex → simple, exergonic ΔG < 0): converts **ADP → ATP** (and NAD⁺ → NADH) while releasing some heat.\n• **Anabolism** (simple → macromolecules, endergonic ΔG > 0): consumes **ATP → ADP** (and NADPH → NADP⁺).\n• **Thermodynamic comparison**: Glycolysis alone releases only ΔG°′ = **−146 kJ/mol** (~5% of glucose’s energy), whereas full aerobic oxidation (Glycolysis + TCA + ETC with 6 O₂) releases **−2,840 kJ/mol** (~39% captured as ATP, rest heat)!',
        },
        {
          heading: 'The Metabolic Pool & TCA Hub (2024 Q33, 2023 Q42, 2021 Q42!)',
          body: 'Dietary polysaccharides → sugars, fats → glycerol + fatty acids, proteins → amino acids. Sugars & glycerol enter **Glycolysis** → Pyruvate → **Acetyl-CoA** (fatty acids & amino acids also feed Acetyl-CoA) → **Citric Acid (TCA) Cycle** connects carbohydrate, lipid, and protein metabolism → electrons feed the **Electron Transport Chain** → ATP!',
        },
      ],
      examTraps: [
        '2025 Q48: In the Catabolism (top, left→right) / Anabolism (bottom, right→left) cycle diagram, Catabolism turns **Label A (ADP)** into **Label B (ATP)**, and Anabolism turns **Label B (ATP)** back into **Label A (ADP)**!',
        '2021 Q42 / 2020 Q21 / 2019 Q26: Which metabolic cycle connects the catabolism of carbohydrates, proteins, and lipids? The **TCA (Citric Acid) cycle**!',
      ],
      memoryHook: 'Catabolism = Cut down (ADP→ATP); Anabolism = Assemble up (ATP→ADP); TCA Cycle = central roundabout for carbs, fats & proteins!',
      linkedQuestionIds: ['2025-q48', '2024-q33', '2021-q42', '2019-q24'],
    },
    {
      id: 'm9-lo2',
      code: 'LO 9.2',
      officialText: 'Understand how glycolysis, the citric acid cycle, and the electron transport chain contribute to ATP production',
      sourceSlide: 'Metabolisms and Vitamins · Slides 5–22, 30–39',
      zeroPrereqIntuition:
        'Aerobic respiration is a 3-stage power plant: Stage 1 (Glycolysis in the cytoplasm) splits 6C glucose into two 3C pyruvates for a tiny 2 ATP spark; Stage 2 (PDH + TCA inside the mitochondrial matrix) strips all remaining carbon electrons onto NADH & FADH₂ taxis; Stage 3 (ETC on the inner mitochondrial membrane) cashes in those electrons via a proton waterfall (chemiosmosis) for the massive ~26–32 ATP jackpot!',
      keyIdeas: [
        {
          heading: 'Stage 1 — Glycolysis (Cytoplasm, Aerobic OR Anaerobic, 10 Steps)',
          body: '• **Location**: **Cytoplasm / cytosol** (2024 Q30!). Red blood cells lack mitochondria so they make ATP ONLY via glycolysis!\n• **Preparatory Phase (Steps 1–5 — invests 2 ATP)**:\n  1. **Hexokinase** (Irreversible, −1 ATP, ΔG°′ = −16.7): Glucose → G6P.\n  2. Phosphohexose isomerase: G6P → F6P (2020 Q18!).\n  3. **Phosphofructokinase-1 (PFK-1)** (Irreversible, −1 ATP, ΔG°′ = −14.2, highly regulated **COMMITTED STEP / point of no return** → produces **Fructose 1,6-bisphosphate**, 2023 Q38, 2021 Q40!).\n  4. Aldolase: splits 6C F1,6-BP → 3C DHAP + 3C G3P.\n  5. Triose phosphate isomerase: DHAP → G3P (now TWO G3P molecules!).\n• **Payoff Phase (Steps 6–10 — yields 4 ATP + 2 NADH)**:\n  6. GAPDH: 2 G3P → 2 (1,3-BPG) + **2 NADH** (first energy-yielding redox step!).\n  7. Phosphoglycerate kinase: 2 (1,3-BPG) → 2 (3-PG) + **2 ATP** (substrate-level phosphorylation).\n  8. Phosphoglycerate mutase: 3-PG → 2-PG.\n  9. Enolase: dehydration of 2-PG → 2 PEP.\n  10. **Pyruvate kinase** (Irreversible, ΔG°′ = −31.4): 2 PEP + 2 ADP → **2 Pyruvate + 2 ATP** (phosphorylates ADP! 2020 Q20!).\n• **NET PRODUCTS of Glycolysis (2025 Q45!)**: **2 Pyruvate, 2 net ATP (4 gross − 2 used), 2 NADH**!',
          formula: 'Glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 Pyruvate + 2 NADH + 2 H⁺ + 2 ATP',
        },
        {
          heading: 'Link Reaction — Pyruvate Dehydrogenase Complex (PDC / PDH) Regulation (2025 Q44, 2024 Q28!)',
          body: 'Converts 2 Pyruvate → **2 Acetyl-CoA + 2 CO₂ + 2 NADH** inside the mitochondrial matrix.\n• **CRITICAL REGULATION RULE**:\n  – **DEPHOSPHORYLATED PDH = ACTIVE** (catalyzed by **PD phosphatase**, stimulated by **Insulin** & Ca²⁺ → ↑ Acetyl-CoA!).\n  – **PHOSPHORYLATED PDH (PDH-P) = INACTIVE** (catalyzed by **PD kinase**, stimulated by high Acetyl-CoA, high NADH, ATP, and indirectly by **Glucagon** during fasting → ↓ Acetyl-CoA!).',
        },
        {
          heading: 'Stage 2 — Citric Acid / TCA / Krebs Cycle (Mitochondrial Matrix)',
          body: '• **Per ONE Acetyl-CoA (1 round — 2024 Q32, 2023 Q41!)**: produces **3 NADH, 1 FADH₂, 1 GTP (≈ ATP), 2 CO₂**!\n• **Per ONE Glucose (2 rounds = 2 Acetyl-CoA)**: 6 NADH, 2 FADH₂, 2 GTP/ATP, 4 CO₂.\n• **Total NADH per Glucose (Slide Clicker Q16!)**: 2 (glycolysis) + 2 (PDH) + 6 (TCA) = **10 NADH** (+ 2 FADH₂)!',
          formula: '1 Acetyl-CoA → 3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂',
        },
        {
          heading: 'Stage 3 — Electron Transport Chain & Chemiosmosis (Inner Mitochondrial Membrane)',
          body: '• Outer mitochondrial membrane is permeable via porins; **inner membrane is impermeable to ions (including H⁺)**—which lets the ETC build a **proton (H⁺) gradient**!\n• NADH and FADH₂ donate electrons to respiratory complexes (NADH reductase, Cytochrome reductase, Cytochrome oxidase) → **O₂** is the final electron acceptor (2020 Q19!) → reduced to H₂O.\n• **Chemiosmosis (2025 Q50, 2024 Q35!)**: H⁺ ions flow back down their **hydrogen ion (proton) gradient** through **ATP synthase** to generate ~26–32 ATP (overall glucose yield ~30–32 or 36 ATP, ~39% efficiency).',
        },
      ],
      comparisonTable: {
        title: 'Complete Aerobic Respiration Scorecard (Per 1 Glucose)',
        headers: ['Stage', 'Location', 'Direct ATP/GTP', 'Electron Carriers', 'CO₂'],
        rows: [
          ['Glycolysis', 'Cytoplasm', '2 net ATP (SLP)', '2 NADH', '0'],
          ['PDH Link (×2)', 'Mitochondrial matrix', '0', '2 NADH', '2 CO₂'],
          ['TCA Cycle (×2)', 'Mitochondrial matrix', '2 GTP/ATP (SLP)', '6 NADH + 2 FADH₂', '4 CO₂'],
          ['ETC + Chemiosmosis', 'Inner mito membrane', '~26–32 ATP (H⁺ gradient)', 'Uses 10 NADH, 2 FADH₂ + O₂', '0 (makes H₂O)'],
        ],
      },
      workedExample: {
        title: 'TCA 1-Round Math (2024 Q32) & Broken PDH Phosphatase Reasoning (2025 Q44 & 2020 Q22)',
        problem: '(A) How many NADH, FADH₂, GTP, and CO₂ are produced by ONE turn of the TCA cycle (1 Acetyl-CoA) vs. 1 full Glucose? (B) A patient has a loss-of-function mutation in PDH Phosphatase. What happens to PDH phosphorylation state and aerobic ATP yield?',
        steps: [
          '(A) Lock in the 3-1-1-2 phone number for 1 Acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂! For 1 full glucose (= 2 Acetyl-CoA), double every number: 6 NADH, 2 FADH₂, 2 GTP, 4 CO₂ (+ 2 NADH from glycolysis + 2 from PDH = 10 total NADH!).',
          '(B1) Recall the golden PDH switch: PDH–P (Phosphorylated) = PARKED (OFF!); Dephosphorylated PDH = ON!',
          '(B2) PDH Phosphatase normally REMOVES the phosphate to turn PDH ON. If the phosphatase is broken, PD kinase keeps PDH permanently phosphorylated (OFF) → LESS Acetyl-CoA enters TCA → LESS aerobic ATP production!',
        ],
        answer: '(A) 1 Acetyl-CoA = 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂  |  (B) PDH stays phosphorylated (OFF) → lower Acetyl-CoA & energy',
        takeaway: 'Always check “1 Acetyl-CoA (3-1-1-2)” vs “1 Glucose (double it)”, and remember P = PARKED on PDH!',
      },
      examTraps: [
        '2025 Q44 & 2024 Q28 (PDH): **Phosphorylated = OFF (inactive)**; **Dephosphorylated = ON (active)**! Insulin activates PDH; **Glucagon indirectly INHIBITS PDH** (to save pyruvate for gluconeogenesis during fasting!).',
        '2024 Q32: Read carefully—it asks for **ONE round** of TCA (1 Acetyl-CoA) → **1 GTP, 2 CO₂, 1 FADH₂, 3 NADH** (NOT 2 rounds!).',
        '2025 Q47: Glycolysis-specific irreversible enzymes = **Hexokinase, PFK-1, Pyruvate kinase** (Option D). Do NOT include phosphatases or carboxylases—those belong to gluconeogenesis!',
        '2025 Q43: **Kinase** transfers a phosphoryl group from ATP. **Pyruvate kinase** phosphorylates **ADP** (NOT pyruvate! 2020 Q20!).',
      ],
      memoryHook: 'Glycolysis = Cytosol (HK, PFK-1, PK → 2 Pyr, 2 ATP, 2 NADH). PDH = Dephosphorylated/Insulin ON, Phosphorylated/Glucagon OFF. TCA (×1) = 3-1-1-2. Chemiosmosis = H⁺ gradient!',
      linkedQuestionIds: ['2025-q43', '2025-q44', '2025-q45', '2025-q47', '2025-q50', '2024-q28', '2024-q30', '2024-q32', '2024-q35', '2023-q38', '2023-q44', '2020-q18', '2020-q19', '2020-q20', '2020-q22'],
    },
    {
      id: 'm9-lo3',
      code: 'LO 9.3',
      officialText: 'Explain the significance of lactic acid fermentation and gluconeogenesis',
      sourceSlide: 'Metabolisms and Vitamins · Slides 24–29',
      zeroPrereqIntuition:
        'When your sprinting muscles run low on O₂, the mitochondrial power plant shuts down—so lactic acid fermentation steps in as an emergency NAD⁺ recycler just to keep glycolysis alive. Meanwhile, when you haven’t eaten for hours, your liver spends extra ATP to run gluconeogenesis so your glucose-hungry brain and red blood cells never starve!',
      keyIdeas: [
        {
          heading: 'Lactic Acid Fermentation (Hypoxia / Exercise / RBCs — TESTED EVERY YEAR!)',
          body: '• Occurs under limited O₂ (sprinting muscle) or in cells with **no mitochondria (red blood cells)**.\n• Lactate dehydrogenase reduces **Pyruvate → Lactate**, oxidizing **NADH → NAD⁺**.\n• **THE TRUE PURPOSE (2025 Q49, 2024 Q34, 2023 Q43, 2022 Q29, 2021 Q39!)**: **Regenerate cytosolic NAD⁺** so glycolysis can continue generating ATP without O₂! (Humans do NOT do alcoholic fermentation—that’s yeast!)',
        },
        {
          heading: 'Gluconeogenesis (Liver & Kidneys — Expensive but Lifesaving!)',
          body: '• Synthesizes NEW glucose from non-sugar precursors (pyruvate, lactate, glycerol, amino acids). **CRITICAL NOTE**: Mammals can burn fatty acids for energy, but **CANNOT convert fatty acids into glucose**!\n• **Physiologically vital** because **neurons** poorly metabolize other sugars and **RBCs** rely solely on glycolysis.\n• **Expensive Net Stoichiometry (2024 Q29!)**: Costs 4 ATP + 2 GTP + 2 NADH to build 1 Glucose from 2 Pyruvate — so the net PRODUCTS are **1 Glucose, 4 ADP, 2 GDP, 6 Pi, and 2 NAD⁺** (see the visual equation breakdown below!).\n• **4 Unique Bypass Enzymes (2024 Q31, 2023 Q40, 2022 Q31!)**: Bypasses the 3 irreversible glycolysis steps:\n  – Step 1 (Hexokinase) ← **Glucose 6-phosphatase**\n  – Step 3 (PFK-1) ← **Fructose 1,6-bisphosphatase**\n  – Step 10 (Pyruvate kinase) ← **Pyruvate carboxylase** (Pyr → Oxaloacetate) + **PEP carboxykinase / PEPCK** (Oxaloacetate → PEP).',
          formula: '2 Pyruvate + 4 ATP + 2 GTP + 2 NADH → Glucose + 4 ADP + 2 GDP + 6 Pi + 2 NAD⁺',
        },
      ],
      workedExample: {
        title: 'Spotting Gluconeogenesis Bypasses & Net Products (2024 Q29 & Q31)',
        problem: '(A) Which enzyme set belongs ONLY to gluconeogenesis? (B) Identify the NET PRODUCTS (right side of arrow) when 2 Pyruvate are converted into 1 Glucose.',
        steps: [
          '(A) Reject ANY option containing Hexokinase, PFK-1, or Pyruvate Kinase (those are the 3 irreversible glycolysis gates!). Select ONLY the 4 bypasses: Pyruvate carboxylase + PEPCK (bypass Step 10), Fructose 1,6-bisphosphatase (bypass Step 3), and Glucose 6-phosphatase (bypass Step 1)!',
          '(B) Building glucose uphill COSTS 4 ATP, 2 GTP, and 2 NADH (left-hand inputs) — so the right-hand NET PRODUCTS are 1 Glucose + 4 ADP + 2 GDP + 6 Pi + 2 NAD⁺!',
        ],
        answer: '(A) PC, PEPCK, F1,6-BPase, G6Pase  |  (B) 1 Glucose, 4 ADP, 2 GDP, 6 Pi, 2 NAD⁺',
        takeaway: 'Phosphatases & carboxylases = Gluconeogenesis! And carefully distinguish what is SPENT (ATP/GTP/NADH) vs. PRODUCED (ADP/GDP/NAD⁺)!',
      },
      examTraps: [
        '2024 Q29 TRAP: Watch “net PRODUCTS” vs. “inputs” of gluconeogenesis! Gluconeogenesis CONSUMES 4 ATP, 2 GTP, 2 NADH and PRODUCES **1 glucose, 4 ADP, 2 GDP, 2 NAD⁺** (Option A, NOT B)!',
        '2024 Q31: Unique gluconeogenesis enzymes = **Glucose 6-phosphatase, Fructose 1,6-bisphosphatase, PEP carboxykinase, Pyruvate carboxylase** (all 4!). Reject any option containing PFK-1 or Hexokinase!',
        '2025 Q49: In HUMAN cells under hypoxia, **Lactate fermentation** regenerates NAD⁺ (NOT alcoholic fermentation!).',
      ],
      memoryHook: 'Lactate fermentation = recycles NAD⁺! Gluconeogenesis = 4 bypasses (G6Pase, F1,6BPase, Pyruvate carboxylase, PEPCK) costing 4 ATP + 2 GTP + 2 NADH.',
      linkedQuestionIds: ['2025-q49', '2024-q29', '2024-q31', '2024-q34', '2023-q40'],
    },
    {
      id: 'm9-lo4',
      code: 'LO 9.4',
      officialText: 'Recognise the importance of vitamins and their classification',
      sourceSlide: 'Metabolisms and Vitamins · Slides 41–49',
      zeroPrereqIntuition:
        'Solubility predicts EVERYTHING about a vitamin! Water-soluble vitamins (B’s & C) swim straight into your blood and flush right out in urine (so you need them often and rarely overdose). Fat-soluble vitamins (A, D, E, K) need bile salts & chylomicrons to ride through lymph and stockpile in your liver and fat—so taking too much can turn toxic!',
      keyIdeas: [
        {
          heading: 'Fat-Soluble (A, D, E, K) vs. Water-Soluble (B-Complex & C)',
          body: '• **Fat-soluble (A, D, E, K)**: Need **bile salts** & micelles → packaged into **chylomicrons** → absorbed into **lymphatic system** (2020 Q25!); carried by carrier proteins; **stored in liver & adipose tissue** (Vit A mainly liver; E/K partially liver; D mainly fat & muscle); **HIGH risk of hypervitaminosis/toxicity** if overdosed (especially **Vitamin A**, 2024 Q19!).\n• **Water-soluble (B-complex, C)**: Absorbed **directly into the portal vein / blood** from upper small intestine (2023 Q32! Exception: **Vitamin B12** absorbed in ileum & stored in liver); travel freely without carriers (except B12); surplus **excreted in urine** → deficiency more common (need intake every ~1–3 days); toxicity rare (except mega-doses of B3/B6). Most B vitamins act as **coenzymes** in energy pathways!',
        },
        {
          heading: 'Two Must-Know Spotlight Vitamins: Folate (B9) & Vitamin D₃',
          body: '• **Vitamin B9 (Folate / synthetic Folic acid)** (2025 Q42, 2019 Q27!): Coenzyme required for **DNA synthesis** & neurotransmitter formation. Deficiency in embryos causes **Neural Tube Defects (NTDs)** (spina bifida, anencephaly); flour fortification cuts NTDs by ~50%!\n• **Vitamin D₃**: Cholesterol → **7-dehydrocholesterol** in skin + **UVB light** → Cholecalciferol (Vit D₃) → **Liver** hydroxylates to 25(OH)D₃ → **Kidney** hydroxylates to active **1α,25-dihydroxyvitamin D₃ (calcitriol)** → ↑ Ca²⁺/Pi gut absorption, bone mineralization, immune differentiation (deficiency → rickets).',
        },
      ],
      comparisonTable: {
        title: 'Fat-Soluble vs. Water-Soluble Vitamins (Dr. Yuen’s Exam Table)',
        headers: ['Property', 'Fat-Soluble (A, D, E, K)', 'Water-Soluble (B-Complex, C)'],
        rows: [
          ['Absorption route', 'Bile salts + micelles → Chylomicrons → Lymph', 'Direct into Portal Vein / Blood (B12 in ileum)'],
          ['Transport', 'Carrier proteins & receptors', 'Travels freely in blood (except B12)'],
          ['Storage', 'Stored in liver & fat/muscle tissues', 'Not stored (except B12 in liver)'],
          ['Excretion', 'Stored instead of excreted', 'Surplus removed in urine'],
          ['Toxicity risk', 'HIGH — causes hypervitaminosis (e.g. Vit A!)', 'Rare (exceptions: very high B3 & B6)'],
          ['Deficiency onset', 'Slower (weeks, due to body stores)', 'Faster (~1–3 days, needs regular intake)'],
        ],
      },
      workedExample: {
        title: '3-Second Vitamin Triage (2025 Q42, 2024 Q19 & 2023 Q32)',
        problem: 'From the list [Vitamin A, Vitamin C, Vitamin E, Vitamin K, Folate (B9)], answer instantly: (1) Which enters the hepatic portal vein directly? (2) Which risks hypervitaminosis toxicity? (3) Which prevents neural tube defects?',
        steps: [
          'Step 1 — Split into 2 buckets immediately: Fat-Soluble = A, D, E, K (Lymph/Chylomicrons, Stored, Toxic); Water-Soluble = B-complex & C (Portal vein, Urine, Rare toxicity).',
          'Step 2 — Portal vein direct blood absorption = Water-Soluble → Vitamin C (2023 Q32) & Folate!',
          'Step 3 — Hypervitaminosis toxicity = Fat-Soluble stored in liver → Vitamin A (2024 Q19)!',
          'Step 4 — Neural Tube Defects (spina bifida in pregnancy) → Folate / Vitamin B9 (“B9 = Baby’s Spine”, 2025 Q42)!',
        ],
        answer: '(1) Vitamin C / Folate (Water-Soluble)  |  (2) Vitamin A (Fat-Soluble)  |  (3) Folate (B9)',
        takeaway: 'Simply knowing ADEK = Fat (Lymph + Toxic) vs. B/C = Water (Portal vein + Urine) solves 90% of BIOC1600 vitamin MCQs on sight!',
      },
      examTraps: [
        '2025 Q42: **Folate (Vitamin B9)** deficiency → neural tube defects during pregnancy!',
        '2024 Q19: Most likely to cause hypervitaminosis → **Vitamin A** (the ONLY fat-soluble option among Folate, Riboflavin, Vit A, Vit C)!',
        '2023 Q32: Absorbed directly into portal vein → **Vitamin C** (the ONLY water-soluble option among A, C, E, K)!',
        '2020 Q25: Lipid-soluble vitamins are absorbed via **Chylomicrons** (NOT HDL/LDL/VLDL)!',
      ],
      memoryHook: 'Fat-soluble = ADEK (Chylomicrons → Lymph → Stored → Toxic Vit A!). Water-soluble = B & C (Portal vein → Urine; B9 Folate prevents NTDs!).',
      linkedQuestionIds: ['2025-q42', '2024-q19', '2023-q32', '2020-q25', '2019-q29'],
    },
  ],
  oneMinuteRecall: [
    'Catabolism (ADP→ATP, exergonic) powers Anabolism (ATP→ADP, endergonic); TCA cycle integrates carbs, fats, and proteins.',
    'Glycolysis (cytosol): 3 irreversible steps = Hexokinase, PFK-1 (committed → F1,6-BP), Pyruvate kinase; net = 2 Pyruvate, 2 ATP, 2 NADH.',
    'PDH: Dephosphorylated (Insulin/PD phosphatase) = ACTIVE; Phosphorylated (Glucagon/high Acetyl-CoA/PD kinase) = INACTIVE.',
    'TCA (1 round/Acetyl-CoA) = 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ (10 NADH total/glucose). ETC + Chemiosmosis uses H⁺ gradient & O₂ → ~30–36 ATP.',
    'Hypoxia/RBCs: Lactate fermentation regenerates NAD⁺. Gluconeogenesis (liver) costs 4 ATP + 2 GTP + 2 NADH via 4 bypasses (G6Pase, F1,6BPase, PC, PEPCK).',
    'Vitamins = non-caloric organic nutrients: ADEK (fat-soluble, chylomicrons, stored, hypervitaminosis Vit A) vs. B/C (water-soluble, portal vein, urine; B9 Folate → NTDs).',
  ],
};
