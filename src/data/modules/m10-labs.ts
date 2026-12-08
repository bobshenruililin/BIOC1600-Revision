import type { ModuleData } from '@/types/atlas';

export const module10Labs: ModuleData = {
  slug: 'lab-practicals',
  number: 10,
  title: 'Laboratory Practicals: DNA Extraction, PCR & ELISA',
  shortTitle: 'Lab Practicals',
  lecturer: 'Dr. B. B. H. Yuen · Dr. J. W. Y. Ho · Prof. G. S. Ling',
  track: 'labs',
  examWeight: '~6–10 Qs / exam (easiest high-yield marks!)',
  estimatedMinutes: 45,
  tagline: 'Turn Lab 1 (Cheek DNA Extraction, PCR, Gel Electrophoresis, STR Forensics) and Lab 3 (Quantitative Indirect & Sandwich ELISA) into automatic exam points.',
  bigPicture:
    'Many students forget to revise their lab manuals—and leave 6 to 10 straightforward MCQs on the table every single year! Nearly every lab question asks the EXACT chemical purpose of one reagent or step: Why 1% SDS? Why cold ethanol? What temperature does Taq work at? Which direction does DNA migrate? Why do we block ELISA wells? And which antibody carries the enzyme?',
  prerequisiteReset: [
    {
      term: 'Lysis (SDS detergent)',
      plainMeaning: 'Popping cells open! SDS is a negatively charged soap molecule that dissolves fatty cell membranes and unfolds proteins so DNA spills out.',
    },
    {
      term: 'PCR (Polymerase Chain Reaction)',
      plainMeaning: 'A molecular photocopier in a test tube: repeats 3 temperature steps (Heat to split → Cool for primers to stick → Warm for Taq polymerase to copy) to double DNA every cycle (2ⁿ copies!).',
    },
    {
      term: 'Anode (+) vs. Cathode (−)',
      plainMeaning: 'In gel electrophoresis, DNA’s phosphate backbone is NEGATIVELY charged (−), so it always swims toward the POSITIVE Anode (+). Remember: “Run to Red (+)”!',
    },
    {
      term: 'Antigen vs. Antibody',
      plainMeaning: 'Antigen = the target foreign molecule (e.g., HIV protein or SARS-CoV-2 spike RBD). Antibody = a Y-shaped immune protein whose tips (variable region) lock specifically onto one antigen!',
    },
    {
      term: 'Chromogen (TMB)',
      plainMeaning: 'A colorless chemical substrate that turns bright blue when an enzyme (Horseradish Peroxidase, HRP) oxidizes it—letting a microplate reader measure how much antigen or antibody was present!',
    },
  ],
  visualizerTitle: 'PCR Thermal Cycler, STR Paternity Gel & Quantitative ELISA Lab',
  visualizerSubtitle:
    'Step through Cheek DNA Extraction reagent by reagent, run an interactive PCR Thermal Cycler watching 2ⁿ strand amplification across 95°C / 55°C / 72°C, solve live STR paternity/crime-scene gels, and build Indirect vs. Sandwich ELISAs with an interactive OD standard curve!',
  visualizerChallenges: [
    {
      prompt: 'In the PCR Cycler, advance from Cycle 0 (1 dsDNA = 2 strands) through Cycle 1 and Cycle 2 (2020 Q30 & 2021 Q45). How many TOTAL strands exist after 2 cycles?',
      reveal:
        'Start: 1 duplex (2 strands). After Cycle 1: 2 new strands synthesized → 2 duplexes (4 total strands). After Cycle 2: 4 duplexes = **8 total DNA strands**!',
    },
    {
      prompt: 'Switch to the ELISA Workbench and toggle “Skip Blocking Step” (2025 Q15). What happens to the negative control well?',
      reveal:
        'Without blocking (Tween-20, BSA, or gelatin), primary or HRP-secondary antibodies stick non-specifically to bare polystyrene plastic! When TMB substrate is added, even negative wells turn blue → FALSE POSITIVE background!',
    },
  ],
  learningOutcomes: [
    {
      id: 'm10-lo1',
      code: 'LO 10.1',
      officialText: 'Explain the biochemical purpose of every reagent and step in genomic DNA extraction (Lab 1 Stage II)',
      sourceSlide: 'Lab 1 Workbook · Pages 4–5',
      zeroPrereqIntuition:
        'DNA is trapped inside two oily bags (cell membrane & nuclear membrane) wrapped around proteins, and loves dissolving in water. To scoop it out clean, we dissolve the bags (SDS), chop up the proteins (protease), neutralize DNA’s negative charges (salt Na⁺), and kick it out of water using ice-cold alcohol!',
      keyIdeas: [
        {
          heading: 'Every Extraction Reagent & Its Exact Exam Answer',
          body: '• **Lysis buffer = 1% SDS in 50 mM Tris pH 8.0**: **SDS** (anionic detergent) **breaks down / lyses phospholipid plasma membranes** and denatures proteins (2025 Q11, 2024 Q36, 2023 Q45, 2019 Q49!). **Tris pH 8.0** keeps DNA stable and prevents acid degradation.\n• **Protease / Proteinase K (incubated at 50–55°C)**: Digests cellular proteins (histones, nucleases) so they don’t contaminate or chew up DNA (2021 Q46!).\n• **Salt (Na⁺ ions)**: Positively charged **Na⁺ neutralizes the negative phosphate charges** on DNA’s backbone so DNA strands can clump together (2022 Q44!).\n• **Ice-cold 95–100% Ethanol**: **Reduces the solubility of DNA** (strips its water hydration shell), forcing uncharged DNA to **precipitate** at the ethanol/aqueous interphase (2025 Q12, 2024 Q37, 2020 Q31!). Cold ethanol minimizes nuclease activity and further lowers solubility.\n• **Where do carbohydrates & degraded proteins stay?** They remain dissolved in the **aqueous (water) phase** (2022 Q41!).',
        },
        {
          heading: 'Check Your DNA vs. mRNA Concept (Workbook p5!)',
          body: 'Cheek cell DNA DOES contain liver-specific genes (every nucleated cell has the SAME genome!), whereas cheek/saliva mRNA does NOT contain liver-specific mRNA (different tissues express different genes!).',
        },
      ],
      examTraps: [
        '2025 Q11 & 2024 Q36: SDS **breaks down / lyses plasma membranes** (and denatures proteins, 2023 Q45)—it NEVER stabilizes DNA or amplifies PCR!',
        '2025 Q12 & 2024 Q37: Ethanol **reduces the solubility of DNA** to facilitate precipitation (NOT increases solubility, NOT crosslinks DNA!).',
        '2022 Q44: **Na⁺** neutralizes DNA’s negative phosphate charges (NOT Cl⁻ or H⁺).',
      ],
      memoryHook: 'SDS = Soap pops membranes; Protease (50–55°C) = eats proteins; Na⁺ = shields (−) DNA; Cold Ethanol = lowers solubility → precipitates DNA!',
      linkedQuestionIds: ['2025-q11', '2025-q12', '2024-q36', '2024-q37', '2022-q41', '2022-q44'],
    },
    {
      id: 'm10-lo2',
      code: 'LO 10.2',
      officialText: 'Explain the components, 3 thermal cycling phases, exponential amplification, and RT-PCR variant of PCR (Lab 1 Stage I)',
      sourceSlide: 'Lab 1 Background & PCR Article · Pages 1–5',
      zeroPrereqIntuition:
        'PCR needs just 5 ingredients in a tiny tube—template DNA, two single-stranded DNA primers acting as start/stop bookends, dNTP building blocks, heat-proof *Taq* DNA polymerase, and Mg²⁺ buffer—cycled 25–35 times through Hot (unzip) → Cool (stick primers) → Warm (copy)!',
      keyIdeas: [
        {
          heading: 'The 5 PCR Ingredients',
          body: '1) **Template DNA** (tiny crime-scene trace). 2) **2 short ssDNA primers** (forward & reverse, flanking the target locus — **single-stranded DNA**, NOT RNA! 2022 Q43!). 3) **dNTPs** (dATP, dGTP, dTTP, dCTP). 4) **Thermostable *Taq* DNA polymerase** (from hot-spring bacterium *Thermus aquaticus* — survives 95°C; synthesizes new DNA strands 5′→3′; lacks proofreading!). 5) **Reaction buffer with MgCl₂** (Mg²⁺ cofactor required by *Taq*).',
        },
        {
          heading: 'The 3 Sequential Thermal Steps (TESTED EVERY SINGLE YEAR!)',
          body: '1. **Denaturation (~94–95°C)**: Disrupts **hydrogen bonds** to separate dsDNA into single strands (2024 Q39, 2019 Q48!).\n2. **Primer Annealing (~50–65°C, typically 55°C)**: Cooled so ssDNA primers hybridize to complementary flanking sites on the template (lowest dip on PCR temp graph, 2024 Q15!).\n3. **Extension / Elongation (72°C)**: Optimal working temperature of ***Taq* DNA polymerase** to replicate and synthesize new DNA strands (2025 Q13, 2024 Q38, 2022 Q45!).',
        },
        {
          heading: 'Exponential Math & RT-PCR',
          body: '• Each cycle doubles target DNA: 1 duplex (2 strands) → Cycle 1 synthesizes **2 new strands** (4 total strands, 2020 Q30) → Cycle 2 = **8 total strands** (2021 Q45) → 35 cycles = 2³⁵ copies!\n• **RT-PCR**: Starts with **mRNA** and uses **Reverse Transcriptase** to synthesize complementary DNA (**cDNA**) first before PCR (2023 Q50!).',
        },
      ],
      comparisonTable: {
        title: 'PCR Thermal Cycle Cheat Table',
        headers: ['Step', 'Temperature', 'What Happens Chemically'],
        rows: [
          ['1. Denaturation', '~94–95°C (highest peak)', 'Breaks H-bonds between base pairs → dsDNA separates into ssDNA'],
          ['2. Annealing', '~50–65°C (lowest dip)', 'Short ssDNA primers bind complementary sequences flanking target'],
          ['3. Extension', '72°C (middle plateau)', 'Taq polymerase actively adds dNTPs 5′→3′ to build new DNA strands'],
        ],
      },
      workedExample: {
        title: 'PCR Exponential Strand vs. Duplex Math (2020 Q30 & 2021 Q45)',
        problem: 'You begin PCR with 1 single double-stranded DNA molecule (2 original strands). After (A) 1 cycle and (B) 2 cycles, how many dsDNA duplexes, total single strands, and NEW strands exist?',
        steps: [
          'Start (Cycle 0): 1 dsDNA duplex = 2 original single strands.',
          '(A) After Cycle 1: Each original strand serves as a template → 2 NEW strands are synthesized! Total = 2 duplexes (2¹) = 4 total single strands (2²)!',
          '(B) After Cycle 2: All 4 strands get copied → 4 duplexes (2²) = 8 total single strands (2³) = 6 newly synthesized strands!',
        ],
        answer: '(A) Cycle 1: 2 duplexes / 4 total strands (2 new)  |  (B) Cycle 2: 4 duplexes / 8 total strands',
        takeaway: 'Read the exact noun in the stem! Duplexes = 2ⁿ; Total single strands = 2ⁿ⁺¹; New strands in Cycle 1 = 2!',
      },
      examTraps: [
        '2025 Q13: *Taq* polymerase is actively involved during **Extension at 72°C** (NOT 95°C denaturation, NOT 55°C annealing!).',
        '2024 Q15: On the temperature-vs-time PCR graph, (i)=25°C start, (ii)=95°C denaturation, **(iii)=50°C primer annealing**, (iv)=72°C extension!',
        '2022 Q43: PCR primers are **single-stranded DNA** (whereas in vivo replication primase makes RNA primers!).',
      ],
      memoryHook: 'D-A-E = 95°C (Denature H-bonds) → 55°C (Anneal ssDNA primers) → 72°C (Extend with Taq)!',
      linkedQuestionIds: ['2025-q13', '2024-q15', '2024-q38', '2024-q39', '2023-q50', '2022-q43', '2021-q45', '2020-q30'],
    },
    {
      id: 'm10-lo3',
      code: 'LO 10.3',
      officialText: 'Explain agarose gel electrophoresis and interpret STR/VNTR DNA profiling results (Lab 1 Stage I)',
      sourceSlide: 'Lab 1 Background Info · Pages 2–3, 6 & Genetic ID Review',
      zeroPrereqIntuition:
        'Agarose gel is like a microscopic obstacle course filled with tiny mesh pores. Flip on the power: negatively charged DNA races toward the positive anode, and short DNA fragments zip right through the pores far faster than bulky long fragments!',
      keyIdeas: [
        {
          heading: 'Electrophoresis Physics',
          body: '• DNA migrates toward the **positive anode (+)** because of its negatively charged **phosphate groups** (2023 Q46, 2020 Q29!).\n• Migration speed depends on **molecular size and shape** (smaller fragments travel FASTER and further down the gel; higher % agarose = smaller pores; 2021 Q43!).\n• An **Allele Ladder** (DNA size marker) in Lane 1 lets you identify exact allele repeat sizes (e.g., BXP007 locus).',
        },
        {
          heading: 'Forensic & Paternity STR / VNTR Matching',
          body: '• Uses highly polymorphic **non-coding repetitive regions** — **STRs** (2–6 bp microsatellites, work even on degraded DNA!) and **VNTRs** (9–100 bp minisatellites) — where variability is **allelic variation in repeat copy numbers** (2025 Q14, 2024 Q41!).\n• A **heterozygote** at one locus shows **2 bands** (2021 Q44). In crime-scene matching, a suspect’s genotype must match ALL crime-scene bands; in paternity tests, every child band not from Mom MUST come from the biological father (2020 Q28!).',
        },
      ],
      examTraps: [
        '2023 Q46: DNA migrates toward the **ANODE (+)** (NOT cathode −!). Remember: ANions (−) go to the ANode (+)!',
        '2020 Q29: Which part of DNA gives it negative charge for electrophoresis? **Phosphate group**!',
      ],
      memoryHook: 'Phosphate (−) pulls DNA to the Positive Anode (+); smaller = faster; STRs = non-coding repeat copy numbers.',
      linkedQuestionIds: ['2025-q14', '2024-q41', '2023-q46', '2021-q44', '2020-q28', '2020-q29'],
    },
    {
      id: 'm10-lo4',
      code: 'LO 10.4',
      officialText: 'Explain the molecular principles, reagents, controls, and quantitative standard curve of Indirect and Sandwich ELISA (Lab 3 Bio-Detection)',
      sourceSlide: 'Lab 3 Manual (Quantitative ELISA) · Pages 1–11',
      zeroPrereqIntuition:
        'ELISA turns invisible molecules (like HIV viral antigen or anti-SARS-CoV-2 antibodies) into a measurable splash of blue color! It stacks specific antibodies like Velcro, blocks bare plastic so nothing sticks by accident, and attaches an enzyme (HRP) to the top antibody so one bound target converts thousands of colorless TMB molecules into bright blue dye.',
      keyIdeas: [
        {
          heading: 'Indirect ELISA vs. Sandwich (Antigen-Capture) ELISA (TESTED EVERY YEAR!)',
          body: '• **Indirect ELISA** (used in Lab 3 & 2020 COVID exam case): (1) **Antigen** adsorbs to polystyrene plastic well via hydrophobic interaction → (2) Wash & **Blocking** (Tween-20 detergent, BSA, or gelatin coats bare plastic to **prevent non-specific binding of antibodies to the wells**! 2025 Q15!) → (3) **Primary antibody (1° Ab)** binds specifically to the target antigen → (4) Wash → (5) **Enzyme-linked Secondary antibody (2° Ab, conjugated to HRP on its constant/Fc region)** binds the **constant (Fc) region of the 1° Ab** to **amplify the signal** (2025 Q16, 2024 Q40, 2022 Q48, Q50!) → (6) Wash → (7) Add colorless **chromogenic substrate (TMB)** → HRP oxidizes TMB (+ H₂O₂) into **blue color** (read absorbance on microplate reader at 655 nm or 450 nm; 2022 Q49, 2023 Q49!).\n• **Sandwich ELISA (2022 Q47, 2021 Q49!)**: Plate is coated FIRST with an **unconjugated capture antibody**, which traps the antigen, then a second detection antibody sandwiches the antigen!',
        },
        {
          heading: 'Quantitative Standard Curve & Controls',
          body: '• Serial 2-fold dilutions of known antigen/antibody concentration generate a **standard curve** (OD absorbance vs. concentration on semi-log scale) to calculate unknown patient sample concentrations (2020 Q33–36!).\n• **Positive control**: confirms all assay reagents work (no false negative). **Negative control** (omits antigen or 1° Ab): sets background baseline & detects non-specific binding / contamination (false positives).',
        },
      ],
      comparisonTable: {
        title: 'ELISA Components & Exact Exam Answers',
        headers: ['ELISA Component / Step', 'Exact Function Tested in BIOC1600'],
        rows: [
          ['Blocking (Tween-20 / BSA)', 'Prevents non-specific binding of antibodies to bare plastic wells (2025 Q15)'],
          ['Wash buffer (PBS-Tween)', 'Removes unbound antigen or unbound antibodies between steps'],
          ['Primary Antibody (1° Ab)', 'Binds specifically to the target antigen (2023 Q48)'],
          ['Secondary Antibody (2° Ab)', 'Carries the conjugated enzyme (HRP) on its Fc region; binds 1° Ab Fc & amplifies signal (2025 Q16, 2024 Q40)'],
          ['Sandwich ELISA plate coating', 'Coated with UNCONJUGATED capture antibody (2022 Q47, 2021 Q49)'],
          ['Substrate / Chromogen (TMB)', 'Converted by HRP enzyme into visible blue pigment whose color intensity gives the signal (2023 Q49, 2022 Q49)'],
        ],
      },
      workedExample: {
        title: 'Troubleshooting ELISA Controls & Reading Standard Curves (2025 Q15–16 & 2020 Q35)',
        problem: '(A) A student skips the BSA/Tween-20 blocking step in an Indirect ELISA and sees bright blue color in the negative control well (no antigen). Why? (B) On a quantitative standard curve, a 1:10 diluted patient serum reads OD = 0.80, matching 15 ng/mL on the curve. What is the original undiluted concentration?',
        steps: [
          '(A) Without blocking, bare polystyrene plastic non-specifically adsorbs the 1° Ab or HRP-2° Ab directly onto the well wall → HRP still turns TMB blue even with ZERO antigen → FALSE POSITIVE!',
          '(B1) Read directly across from OD = 0.80 to the standard curve → diluted well concentration = 15 ng/mL.',
          '(B2) Multiply back by the dilution factor (×10) to recover the original patient serum concentration: 15 ng/mL × 10 = 150 ng/mL!',
        ],
        answer: '(A) Non-specific antibody binding to unblocked plastic (False Positive)  |  (B) 150 ng/mL',
        takeaway: 'Never confuse Blocking (stops plastic sticking) with Washing (rinses free liquid Ab), and ALWAYS multiply standard-curve readings back by the dilution factor!',
      },
      examTraps: [
        '2025 Q15: Blocking prevents **non-specific binding of antibodies to the wells** (washing removes unbound antibodies—don’t swap blocking and washing!).',
        '2025 Q16 & 2024 Q40: In an **indirect ELISA**, the enzyme (HRP) is conjugated to the **SECONDARY antibody** (its constant region), which binds the **constant region** of the primary antibody (NOT the variable region!) and **amplifies the signal**!',
        '2022 Q47: A **sandwich ELISA** plate is coated with an **unconjugated antibody** (whereas an indirect ELISA plate is coated with the antigen!).',
      ],
      memoryHook: 'Indirect ELISA: Antigen → Block (stop plastic sticking) → 1° Ab → HRP-2° Ab (amplifies!) → Chromogen TMB (turns blue!). Sandwich starts with unconjugated capture Ab.',
      linkedQuestionIds: ['2025-q15', '2025-q16', '2024-q40', '2023-q48', '2023-q49', '2022-q47', '2022-q49', '2020-q32', '2020-q35'],
    },
  ],
  oneMinuteRecall: [
    'DNA extraction: 1% SDS lyses membranes/denatures proteins; protease (50–55°C) digests proteins; Na⁺ shields (−) DNA; cold ethanol lowers solubility → precipitates DNA; carbs stay in aqueous phase.',
    'PCR: 94–95°C Denature (breaks H-bonds) → ~55°C Anneal (ssDNA primers) → 72°C Extend (Taq polymerase). Doubles every cycle; RT-PCR uses reverse transcriptase for cDNA.',
    'Electrophoresis: (−) phosphate pulls DNA toward (+) anode; smaller moves faster. STRs/VNTRs = non-coding tandem repeat copy numbers.',
    'ELISA: Blocking stops non-specific well binding; Indirect ELISA links HRP enzyme to 2° Ab constant region to amplify signal; Sandwich coats unconjugated Ab; TMB chromogen produces color.',
  ],
};
