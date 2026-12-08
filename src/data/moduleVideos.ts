export interface CuratedVideo {
  title: string;
  channel: string;
  focus: string;
  url: string;
}

const ytSearch = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const MODULE_VIDEOS: Record<string, CuratedVideo[]> = {
  'amino-acids': [
    {
      title: 'Memorize the 20 Amino Acids — The Easy Way!',
      channel: 'The Organic Chemistry Tutor',
      focus: 'Groups all 20 AAs by polarity/charge with 1-letter code tricks.',
      url: ytSearch('The Organic Chemistry Tutor Memorize The 20 Amino Acids The Easy Way'),
    },
    {
      title: 'Memorize & Draw the 20 Amino Acids in 10 Minutes',
      channel: 'Leah4Sci',
      focus: 'Rapid mnemonics for the 9 tricky codes (D, E, K, R, N, Q, F, Y, W).',
      url: ytSearch('Leah4Sci Memorize and Draw the 20 Amino Acids in 10 Minutes'),
    },
    {
      title: 'How to Calculate the Isoelectric Point (pI) & Zwitterions',
      channel: 'The Organic Chemistry Tutor',
      focus: 'Step-by-step pI math for acidic (Glu — 2025 Q22) and basic AAs.',
      url: ytSearch('The Organic Chemistry Tutor Isoelectric Point of Amino Acids Zwitterions'),
    },
  ],
  'protein-structure': [
    {
      title: 'Protein Structure and Folding',
      channel: 'Amoeba Sisters',
      focus: '8-minute animated intuition for 1° → 4° structure, folding & denaturation.',
      url: ytSearch('Amoeba Sisters Protein Structure and Folding'),
    },
    {
      title: 'Understanding Phi (φ) & Psi (ψ) Angles and Ramachandran Plots',
      channel: 'Molecular Memory',
      focus: 'Makes N–Cα (φ), Cα–C′ (ψ), steric clashes & α/β quadrants click visually.',
      url: ytSearch('Molecular Memory Understanding PHI and PSI Angles Ramachandran Plots'),
    },
    {
      title: 'Ramachandran Plot & Glycine / Proline Regions',
      channel: "Shomu's Biology",
      focus: 'Clear whiteboard breakdown of allowed regions and why Gly/Pro are exceptions.',
      url: ytSearch("Shomu's Biology Ramachandran plot explained"),
    },
  ],
  'nucleic-acids': [
    {
      title: 'A-DNA, B-DNA & Z-DNA — Structure, Sugar Pucker & Differences',
      channel: 'Science is Interesting',
      focus: 'Covers C2′-endo vs C3′-endo puckers and left-handed syn Z-DNA (2025 Q26).',
      url: ytSearch('A-DNA B-DNA Z-DNA Structure Features Differences C2 endo C3 endo'),
    },
    {
      title: 'DNA Replication 3D Molecular Animation (Real Scale)',
      channel: 'WEHI (Drew Berry)',
      focus: 'Unforgettable 3D animation of Helicase, Primase & Polymerases in action.',
      url: ytSearch('WEHI Drew Berry DNA Replication 3D animation'),
    },
    {
      title: 'Nucleic Acids — RNA and DNA Structure (Biochemistry)',
      channel: 'The Organic Chemistry Tutor',
      focus: 'C1′–C5′ numbering, β-N-glycosidic bonds (N9/N1), and 5′→3′ antiparallel pairing.',
      url: ytSearch('The Organic Chemistry Tutor Nucleic Acids RNA and DNA Structure Biochemistry'),
    },
  ],
  carbohydrates: [
    {
      title: 'Carbohydrates & Monosaccharide Ring Structures',
      channel: 'Professor Dave Explains',
      focus: 'Fischer → Haworth ring closure, α/β anomers, and starch vs. cellulose.',
      url: ytSearch('Professor Dave Explains Carbohydrates Biochemistry'),
    },
    {
      title: 'Reducing vs. Non-Reducing Sugars (Hemiacetal vs. Acetal)',
      channel: 'Science Simplified / MCAT',
      focus: 'Why a free anomeric carbon reduces Cu²⁺ while Sucrose & Trehalose stay locked.',
      url: ytSearch('Reducing vs Non-Reducing Sugars Biochemistry hemiacetal acetal'),
    },
    {
      title: 'Epimers, Anomers, Diastereomers & Enantiomers Explained',
      channel: 'Biochemistry Review',
      focus: 'Tells D/L mirror flips apart from C2/C4 epimers (Glucose/Mannose/Galactose).',
      url: ytSearch('Biochemistry epimers anomers diastereomers enantiomers carbohydrates'),
    },
  ],
  lipids: [
    {
      title: 'Lipids — Fatty Acids, Triglycerides, Phospholipids & Steroids',
      channel: 'Professor Dave Explains',
      focus: 'Clean structural tour of cis kinks, trans fats, TAGs, and bilayers.',
      url: ytSearch('Professor Dave Explains Lipids Biochemistry'),
    },
    {
      title: 'Fatty Acid Nomenclature (Δ and ω Counting)',
      channel: 'AK Lectures',
      focus: 'Exact walkthrough of 18:2 (Δ⁹,¹²) / ω-3 vs ω-6 notation (2025 Q40, 2024 Q18).',
      url: ytSearch('AK Lectures Fatty Acid Nomenclature biochemistry'),
    },
    {
      title: 'Cholesterol & Fatty Acids in Membrane Fluidity',
      channel: 'AK Lectures',
      focus: 'Shows why cholesterol stops freezing when cold AND melting when hot.',
      url: ytSearch('AK Lectures Cholesterol and Fatty Acids Membrane Fluidity'),
    },
  ],
  'metabolism-vitamins': [
    {
      title: 'Glycolysis · Krebs Cycle · Gluconeogenesis (Whiteboard Series)',
      channel: 'Ninja Nerd',
      focus: 'Watch at 1.5× for the 3 irreversible gates, 4 bypasses, PDH switch & 3-1-1-2 yield.',
      url: ytSearch('Ninja Nerd Metabolism Glycolysis Krebs Cycle Gluconeogenesis'),
    },
    {
      title: 'ATP Synthase in 3D: The Rotary Motor & Chemiosmosis',
      channel: 'HHMI BioInteractive / Molecular 3D',
      focus: '3D rotary turbine showing H⁺ gradient powering ATP synthesis (2025 Q50).',
      url: ytSearch('ATP Synthase 3D animation rotary motor chemiosmosis HHMI'),
    },
    {
      title: 'Fat-Soluble (ADEK) vs. Water-Soluble (B, C) Vitamins',
      channel: 'Medicosis Perfectionalis',
      focus: 'Sticky mnemonics for lymph vs portal vein absorption, Vit A toxicity & Folate B9.',
      url: ytSearch('Medicosis Perfectionalis Fat Soluble vs Water Soluble Vitamins'),
    },
  ],
  'lab-practicals': [
    {
      title: 'PCR (Polymerase Chain Reaction) & Gel Electrophoresis',
      channel: 'Amoeba Sisters',
      focus: 'Clear 7-min animations of 95/55/72°C PCR, Taq, and negative DNA moving to (+).',
      url: ytSearch('Amoeba Sisters PCR Gel Electrophoresis'),
    },
    {
      title: 'ELISA Animation — Direct, Indirect & Sandwich Variants',
      channel: 'Bio-Rad Explorer',
      focus: 'Visualizes Blocking, Capture Ab, 2° Ab signal amplification & TMB color.',
      url: ytSearch('Bio-Rad ELISA animation Direct Indirect Sandwich'),
    },
    {
      title: 'DNA Extraction Protocol Explained (SDS, Salt & Cold Ethanol)',
      channel: 'Lab Biochemistry Visuals',
      focus: 'Why detergent lyses membranes, Na⁺ shields DNA, and ethanol precipitates it.',
      url: ytSearch('DNA extraction SDS salt ethanol precipitation mechanism animation'),
    },
  ],
};
