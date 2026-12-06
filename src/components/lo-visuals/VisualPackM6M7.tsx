'use client';

import { useState } from 'react';

// ===== MODULE 6 VISUALS =====
function M6LO1() {
  return (
    <svg viewBox="0 0 540 138" className="w-full h-auto" role="img" aria-label="Nucleotide anatomy showing C1 prime base attachment, C2 prime RNA vs DNA, C5 prime phosphate">
      <text x="12" y="18" fill="#2d5986" fontSize="11.5" fontWeight="700">NUCLEOTIDE ANATOMY: C1′ = BASE · C2′ = DNA/RNA · C3′ = EXTENDS · C5′ = PHOSPHATE!</text>
      {/* Phosphate */}
      <circle cx="64" cy="54" r="20" fill="#b85828" />
      <text x="64" y="58" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">PO₄⁻</text>
      <line x1="84" y1="54" x2="128" y2="62" stroke="#16333a" strokeWidth="2.8" />
      <text x="108" y="46" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">C5′ (2024 Q13)</text>
      {/* Sugar pentagon */}
      <polygon points="130,62 178,42 224,62 208,108 146,108" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.4" />
      <text x="178" y="80" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">Pentose</text>
      <text x="208" y="124" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">C2′: OH (RNA) / H (DNA)</text>
      <text x="116" y="124" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">C3′–OH</text>
      {/* Glycosidic bond to Base */}
      <line x1="224" y1="62" x2="278" y2="62" stroke="#2d5986" strokeWidth="3.2" />
      <text x="251" y="52" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">Glycosidic</text>
      <text x="251" y="78" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">(2025 Q23)</text>
      {/* Purine vs Pyrimidine box */}
      <rect x="282" y="30" width="246" height="94" rx="10" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.8" />
      <text x="405" y="50" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">Purine (2 rings: A, G) → N9–C1′ (2025 Q28)</text>
      <text x="405" y="72" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">Pyrimidine (1 ring: C, T, U) → N1–C1′</text>
      <text x="405" y="96" textAnchor="middle" fill="#50686d" fontSize="10">Nucleoside = Sugar + Base (no P)</text>
      <text x="405" y="112" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Chain link = 3′–5′ Phosphodiester bond!</text>
    </svg>
  );
}

function M6LO2() {
  const [view, setView] = useState<'forms' | 'gquad' | 'rep'>('forms');
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {[
          ['forms', 'A / B / Z-DNA (2024 Q9, 2025 Q26)'],
          ['gquad', 'G-Quadruplex (2025 Q25)'],
          ['rep', 'Replication Order (2025 Q20)'],
        ].map(([id, lbl]) => (
          <button key={id} type="button" onClick={() => setView(id as typeof view)} className={`px-2.5 py-1 rounded-md text-xs font-bold border cursor-pointer ${view === id ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            {lbl}
          </button>
        ))}
      </div>

      {view === 'forms' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] p-2.5 space-y-1">
            <div className="font-bold text-[#126d5f]">B-DNA (Normal Cell)</div>
            <div className="font-code text-[11px] font-bold">Right · C2′-endo · all anti</div>
            <div className="text-[11px] text-[#50686d]">10.5 bp/turn · Wide major groove</div>
          </div>
          <div className="rounded-lg bg-[#eaf0f7] border border-[#c4d5e8] p-2.5 space-y-1">
            <div className="font-bold text-[#2d5986]">A-DNA &amp; dsRNA</div>
            <div className="font-code text-[11px] font-bold">Right · C3′-endo · all anti</div>
            <div className="text-[11px] text-[#50686d]">11 bp/turn · Wider &amp; shorter</div>
          </div>
          <div className="rounded-lg bg-[#fbe9e4] border border-[#e4b6a7] p-2.5 space-y-1">
            <div className="font-bold text-[#9b3a24]">Z-DNA (Zigzag!)</div>
            <div className="font-code text-[11px] font-bold">LEFT-handed · Purine SYN!</div>
            <div className="text-[11px] text-[#50686d]">12 bp/turn · Base hovers OVER sugar!</div>
          </div>
        </div>
      ) : view === 'gquad' ? (
        <svg viewBox="0 0 540 112" className="w-full h-auto" role="img" aria-label="G-quadruplex Hoogsteen tetrad with K+ ion and pi stacking">
          <g transform="translate(88,56)">
            <rect x="-36" y="-36" width="24" height="24" rx="4" fill="#2d5986" />
            <rect x="12" y="-36" width="24" height="24" rx="4" fill="#2d5986" />
            <rect x="-36" y="12" width="24" height="24" rx="4" fill="#2d5986" />
            <rect x="12" y="12" width="24" height="24" rx="4" fill="#2d5986" />
            <text x="-24" y="-20" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">G</text>
            <text x="24" y="-20" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">G</text>
            <text x="-24" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">G</text>
            <text x="24" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">G</text>
            <line x1="-12" y1="-24" x2="12" y2="-24" stroke="#b85828" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-12" y1="24" x2="12" y2="24" stroke="#b85828" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-24" y1="-12" x2="-24" y2="12" stroke="#b85828" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="24" y1="-12" x2="24" y2="12" stroke="#b85828" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="0" cy="0" r="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
            <text x="0" y="4" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">K⁺</text>
          </g>
          <g transform="translate(170,22)" fontSize="11">
            <text y="12" fill="#2d5986" fontWeight="700">G-Quadruplex Stabilizers (2025 Q25!):</text>
            <text y="34" fill="#16333a">1. <tspan fontWeight="700" fill="#b85828">Hoogsteen Hydrogen Bonds</tspan> lock 4 Guanines into a flat square</text>
            <text y="56" fill="#16333a">2. <tspan fontWeight="700" fill="#126d5f">Aromatic π-Stacking</tspan> glues stacked G-tetrad layers vertically</text>
            <text y="78" fill="#50686d">3. Central K⁺ / Na⁺ ion sits in the middle neutralizing O6 dipoles</text>
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 540 94" className="w-full h-auto" role="img" aria-label="DNA replication enzyme sequence">
          {[
            { n: '1. Helicase', d: 'Unzips dsDNA', x: 6, col: '#b85828' },
            { n: '2. Primase', d: 'RNA primer', x: 112, col: '#2d5986' },
            { n: '3. DNA Pol', d: 'Builds 5′→3′', x: 218, col: '#126d5f' },
            { n: '4. Exonuclease', d: 'Cuts primers', x: 324, col: '#4a6b39' },
            { n: '5. Ligase', d: 'Seals nick!', x: 430, col: '#16333a' },
          ].map((st, i) => (
            <g key={st.n}>
              <rect x={st.x} y="16" width="96" height="58" rx="8" fill={st.col} />
              <text x={st.x + 48} y="40" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">{st.n}</text>
              <text x={st.x + 48} y="58" textAnchor="middle" fill="#ecf4f0" fontSize="9.5">{st.d}</text>
              {i < 4 ? <text x={st.x + 104} y="49" textAnchor="middle" fill="#50686d" fontSize="13" fontWeight="700">→</text> : null}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

function M6LO3() {
  return (
    <svg viewBox="0 0 540 108" className="w-full h-auto" role="img" aria-label="Central Dogma DNA to RNA to Protein plus Reverse Transcription">
      <rect x="20" y="22" width="110" height="50" rx="10" fill="#2d5986" />
      <text x="75" y="52" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">DNA</text>
      <line x1="134" y1="42" x2="208" y2="42" stroke="#126d5f" strokeWidth="3" className="bioc-flow" />
      <polygon points="208,36 220,42 208,48" fill="#126d5f" />
      <text x="176" y="32" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Transcription</text>
      {/* Reverse transcription return */}
      <line x1="216" y1="58" x2="142" y2="58" stroke="#b85828" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="142,53 132,58 142,63" fill="#b85828" />
      <text x="176" y="76" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">Rev. Transcr. (2023 Q50)</text>

      <rect x="224" y="22" width="110" height="50" rx="10" fill="#126d5f" />
      <text x="279" y="52" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">mRNA</text>
      <line x1="338" y1="47" x2="404" y2="47" stroke="#b85828" strokeWidth="3" className="bioc-flow" />
      <polygon points="404,41 416,47 404,53" fill="#b85828" />
      <text x="376" y="36" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Translation</text>

      <rect x="420" y="22" width="104" height="50" rx="10" fill="#b85828" />
      <text x="472" y="52" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Protein</text>
      <text x="270" y="98" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="600">
        Central Dogma (2019 Q14): Genetic sequence flows DNA → RNA → Protein (built N → C terminus!)
      </text>
    </svg>
  );
}

function M6LO4() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Eukaryotic mRNA 5 prime cap and 3 prime poly A tail plus Ribosome peptidyl transferase">
      <text x="12" y="18" fill="#126d5f" fontSize="11" fontWeight="700">1. MATURE EUKARYOTIC mRNA (2025 Q18: 3′ POLY(A) TAIL BOOSTS STABILITY!)</text>
      <rect x="14" y="28" width="66" height="28" rx="6" fill="#2d5986" />
      <text x="47" y="46" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">5′ Cap</text>
      <rect x="84" y="28" width="268" height="28" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
      <text x="218" y="46" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Spliced Exons (Introns removed)</text>
      <rect x="356" y="28" width="170" height="28" rx="6" fill="#b85828" />
      <text x="441" y="46" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">3′ Poly(A) Tail (AAAA...)</text>

      <text x="12" y="80" fill="#2d5986" fontSize="11" fontWeight="700">2. RIBOSOME TRANSLATION (2024 Q14 &amp; 2020 Q50)</text>
      <rect x="14" y="88" width="512" height="24" rx="6" fill="#faf7f0" stroke="#dcd5c5" />
      <text x="270" y="104" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
        Peptidyl Transferase (rRNA ribozyme!) builds peptide bonds N → C (C-term finishes first!)
      </text>
    </svg>
  );
}

function M6LO5() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Antiparallel DNA template to mRNA to tRNA anticodon alignment">
      <rect x="14" y="10" width="512" height="28" rx="6" fill="#eaf0f7" />
      <text x="270" y="28" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">Coding DNA (same as mRNA, T↔U):   5′ — A T G — G C C — 3′</text>
      <rect x="14" y="44" width="512" height="28" rx="6" fill="#fbf0e1" />
      <text x="270" y="62" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">Template DNA (antiparallel, 2025 Q17):   3′ — T A C — C G G — 5′</text>
      <rect x="14" y="78" width="512" height="32" rx="6" fill="#ecf4f0" stroke="#126d5f" />
      <text x="270" y="98" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">mRNA: 5′-AUG-3′ (Met)  ↔  tRNA: 3′-UAC-5′ = 5′-CAU-3′ (2023 Q14!)</text>
    </svg>
  );
}

function M6LO6() {
  return (
    <svg viewBox="0 0 540 112" className="w-full h-auto" role="img" aria-label="SNPs vs STR tandem repeat copy number variation">
      <rect x="8" y="12" width="236" height="88" rx="10" fill="#eaf0f7" stroke="#c4d5e8" />
      <text x="126" y="32" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">SNP (Single Base Swap)</text>
      <text x="126" y="56" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Person 1: A G <tspan fill="#b85828">C</tspan> T A</text>
      <text x="126" y="74" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Person 2: A G <tspan fill="#126d5f">T</tspan> T A</text>
      <text x="126" y="92" textAnchor="middle" fill="#50686d" fontSize="9.5">Same length (not separated by size!)</text>

      <rect x="256" y="12" width="276" height="88" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.8" />
      <text x="394" y="32" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">STR / VNTR (2025 Q14 &amp; 2024 Q41!)</text>
      <text x="394" y="54" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">Allele 1: [GATA][GATA][GATA] (3 repeats)</text>
      <text x="394" y="73" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Allele 2: [GATA][GATA][GATA][GATA][GATA] (5!)</text>
      <text x="394" y="92" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">Different repeat copy # → Different gel band sizes!</text>
    </svg>
  );
}

function M6LO7() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
      {[
        { t: 'Silent', ex: 'AAA → AAG', eff: 'Lys → Lys (No change!)', col: '#126d5f', bg: '#ecf4f0' },
        { t: 'Missense', ex: 'GAG → GUG', eff: 'Glu → Val (Sickle Cell!)', col: '#2d5986', bg: '#eaf0f7' },
        { t: 'Nonsense', ex: 'AAA → UAA', eff: 'Early STOP → Cut short!', col: '#b85828', bg: '#fbf0e1' },
        { t: 'Frameshift', ex: '+1 / −1 base', eff: 'Scrambles ALL downstream!', col: '#9b3a24', bg: '#fbe9e4' },
      ].map((m) => (
        <div key={m.t} className="rounded-lg p-2.5 border border-[#dcd5c5]" style={{ backgroundColor: m.bg }}>
          <div className="font-bold" style={{ color: m.col }}>{m.t}</div>
          <div className="font-code text-[11px] font-bold text-[#16333a] mt-0.5">{m.ex}</div>
          <div className="text-[11px] text-[#50686d] mt-1 leading-snug">{m.eff}</div>
        </div>
      ))}
    </div>
  );
}

function M6LO8() {
  return (
    <svg viewBox="0 0 540 100" className="w-full h-auto" role="img" aria-label="DNA profiling pipeline from sample to PCR to STR gel barcode">
      {[
        { s: '1. Extract DNA', d: 'Cheek / Crime swab', x: 8, col: '#4a6b39' },
        { s: '2. PCR STRs', d: 'Amplify 13+ loci', x: 142, col: '#2d5986' },
        { s: '3. Gel Run (−→+)', d: 'Short runs faster!', x: 276, col: '#126d5f' },
        { s: '4. Match Bands', d: 'Child = Mom + Dad', x: 410, col: '#b85828' },
      ].map((st, i) => (
        <g key={st.s}>
          <rect x={st.x} y="18" width="120" height="62" rx="10" fill={st.col} />
          <text x={st.x + 60} y="44" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{st.s}</text>
          <text x={st.x + 60} y="64" textAnchor="middle" fill="#ecf4f0" fontSize="10">{st.d}</text>
          {i < 3 ? <text x={st.x + 135} y="54" textAnchor="middle" fill="#50686d" fontSize="14" fontWeight="700">→</text> : null}
        </g>
      ))}
    </svg>
  );
}

// ===== MODULE 7 VISUALS =====
function M7LO1() {
  const [sugar, setSugar] = useState<'aldo' | 'keto'>('aldo');
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#50686d]">Compare ring closure chiral center count (2025 Q33 vs. 2024 Q21!):</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setSugar('aldo')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'aldo' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Aldohexose (Glc / Man → 5 Chiral!)
          </button>
          <button type="button" onClick={() => setSugar('keto')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'keto' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Ketohexose (Fructose → 4 Chiral!)
          </button>
        </div>
      </div>
      <svg viewBox="0 0 540 124" className="w-full h-auto" role="img" aria-label="Aldohexose 5 cyclic chiral centers vs Ketohexose 4 cyclic chiral centers">
        <rect x="8" y="8" width="256" height="108" rx="10" fill="#fffefa" stroke={sugar === 'aldo' ? '#126d5f' : '#b85828'} strokeWidth="2" />
        <text x="136" y="28" textAnchor="middle" fill={sugar === 'aldo' ? '#126d5f' : '#b85828'} fontSize="11.5" fontWeight="700">
          {sugar === 'aldo' ? 'Cyclic D-Mannose / D-Glucose (Pyranose)' : 'Cyclic α-D-Fructose (Furanose)'}
        </text>
        <text x="136" y="52" textAnchor="middle" fill="#16333a" fontSize="11">
          {sugar === 'aldo' ? 'Open chain: 4 chiral (C2,C3,C4,C5)' : 'Open chain: 3 chiral (C3,C4,C5)'}
        </text>
        <text x="136" y="74" textAnchor="middle" fill={sugar === 'aldo' ? '#126d5f' : '#b85828'} fontSize="12" fontWeight="700">
          {sugar === 'aldo' ? '+ New Anomeric C1 → 5 Chiral Centers!' : '+ New Anomeric C2 → 4 Chiral Centers!'}
        </text>
        <text x="136" y="98" textAnchor="middle" fill="#50686d" fontSize="10">
          {sugar === 'aldo' ? 'Only C6 (–CH₂OH) is achiral · 2025 Q33' : 'BOTH C1 & C6 (–CH₂OH) are achiral · 2024 Q21'}
        </text>

        <rect x="276" y="8" width="256" height="108" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
        <text x="404" y="28" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">3 STEREOISOMER RULES</text>
        <text x="290" y="50" fill="#16333a" fontSize="10.5"><tspan fontWeight="700" fill="#126d5f">• Enantiomer (D↔L):</tspan> Flips ALL chiral Cs!</text>
        <text x="290" y="70" fill="#16333a" fontSize="10.5"><tspan fontWeight="700" fill="#2d5986">• Epimer:</tspan> Flips ONLY ONE C (Man=C2, Gal=C4)</text>
        <text x="290" y="90" fill="#16333a" fontSize="10.5"><tspan fontWeight="700" fill="#b85828">• Anomer (D-sugar):</tspan> α = OH DOWN · β = OH UP!</text>
        <text x="290" y="108" fill="#50686d" fontSize="9.5">Trap: Man vs Gal differ at 2 Cs → Diastereomers!</text>
      </svg>
    </div>
  );
}

function M7LO2() {
  return (
    <svg viewBox="0 0 540 124" className="w-full h-auto" role="img" aria-label="Reducing vs non-reducing sugars and polysaccharide linkages">
      <rect x="8" y="8" width="256" height="108" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
      <text x="136" y="28" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">REDUCING (Free Anomeric C1–OH ✓)</text>
      <text x="136" y="50" textAnchor="middle" fill="#16333a" fontSize="11">Maltose (α1→4) · Lactose (β1→4) · Cellobiose</text>
      <text x="136" y="72" textAnchor="middle" fill="#50686d" fontSize="10">Right-hand ring pops open into an aldehyde</text>
      <text x="136" y="96" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Starch/Glycogen: α1→4 + α1→6 · Cellulose: β1→4!</text>

      <rect x="276" y="8" width="256" height="108" rx="10" fill="#fbe9e4" stroke="#b85828" strokeWidth="1.8" />
      <text x="404" y="28" textAnchor="middle" fill="#9b3a24" fontSize="11.5" fontWeight="700">NON-REDUCING (Locked Head-to-Head ✗)</text>
      <text x="404" y="54" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">Trehalose (α1 ↔ 1α) · 2025 Q36 &amp; 2024 Q24!</text>
      <text x="404" y="76" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">Sucrose (Glc α1 ↔ 2β Fru)</text>
      <text x="404" y="98" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="600">BOTH anomeric carbons welded — neither can open!</text>
    </svg>
  );
}

function M7LO3() {
  return (
    <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Carbohydrate roles: glycogen fuel, GAG extracellular matrix, O-linked Ser/Thr and P-selectin leukocyte rolling">
      <rect x="6" y="10" width="168" height="100" rx="10" fill="#ecf4f0" stroke="#b8d8cc" />
      <text x="90" y="28" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">1. Fuel &amp; Structure</text>
      <text x="90" y="50" textAnchor="middle" fill="#16333a" fontSize="10.5">Glycogen = Rapid fuel</text>
      <text x="90" y="68" textAnchor="middle" fill="#16333a" fontSize="10.5">Cellulose = β1→4 + H-bonds</text>
      <text x="90" y="90" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">GAGs = ECM Cushion (2024 Q25)</text>

      <rect x="184" y="10" width="170" height="100" rx="10" fill="#eaf0f7" stroke="#c4d5e8" />
      <text x="269" y="28" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2. Glycoprotein Links</text>
      <text x="269" y="54" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O-Linked → Ser/Thr –OH</text>
      <text x="269" y="70" textAnchor="middle" fill="#50686d" fontSize="9.5">(Exact 2025 Q46 answer!)</text>
      <text x="269" y="92" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">N-Linked → Asn amide N</text>

      <rect x="364" y="10" width="170" height="100" rx="10" fill="#fbf0e1" stroke="#e6c7a1" />
      <text x="449" y="28" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">3. Leukocyte Rolling</text>
      <circle cx="449" cy="58" r="16" fill="#2d5986" className="bioc-pulse" />
      <text x="449" y="62" textAnchor="middle" fill="white" fontSize="9" fontWeight="700">WBC</text>
      <line x1="382" y1="80" x2="516" y2="80" stroke="#b85828" strokeWidth="3" />
      <text x="449" y="98" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">P-Selectin grabs sugar! (2024 Q27)</text>
    </svg>
  );
}

export function renderM6M7Visual(loId: string) {
  switch (loId) {
    case 'm6-lo1': return <M6LO1 />;
    case 'm6-lo2': return <M6LO2 />;
    case 'm6-lo3': return <M6LO3 />;
    case 'm6-lo4': return <M6LO4 />;
    case 'm6-lo5': return <M6LO5 />;
    case 'm6-lo6': return <M6LO6 />;
    case 'm6-lo7': return <M6LO7 />;
    case 'm6-lo8': return <M6LO8 />;
    case 'm7-lo1': return <M7LO1 />;
    case 'm7-lo2': return <M7LO2 />;
    case 'm7-lo3': return <M7LO3 />;
    default: return null;
  }
}
