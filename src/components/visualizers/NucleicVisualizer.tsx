'use client';

import { useState } from 'react';

type DnaForm = 'B' | 'A' | 'Z';
type MutationMode = 'none' | 'silent' | 'missense' | 'nonsense' | 'frameshift';

const CODON_TABLE: Record<string, string> = {
  AUG: 'Met (Start)',
  UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', AGU: 'Ser', AGC: 'Ser',
  CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  UAU: 'Tyr', UAC: 'Tyr',
  UAA: 'STOP', UAG: 'STOP', UGA: 'STOP',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
  UGU: 'Cys', UGC: 'Cys', UGG: 'Trp',
  CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg', AGA: 'Arg', AGG: 'Arg',
  GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

const COMP_DNA: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };

const MUTATIONS: Record<
  MutationMode,
  {
    label: string;
    codingDna: string; // 5'->3'
    changedIndex: number | null;
    summary: string;
    examWhy: string;
  }
> = {
  none: {
    label: 'Original (Wild-Type)',
    codingDna: 'ATGAAAGACTTC',
    changedIndex: null,
    summary: 'Normal reading frame: 4 intact amino acids (Met–Lys–Asp–Phe).',
    examWhy: 'Notice the rule: the 5′→3′ coding DNA strand has the EXACT same sequence as 5′→3′ mRNA, just with T instead of U! The 3′→5′ template strand is its antiparallel mirror.',
  },
  silent: {
    label: 'Silent (AAA → AAG)',
    codingDna: 'ATGAAGGACTTC',
    changedIndex: 5,
    summary: 'Base 6 changes A → G, so codon 2 changes AAA → AAG. BOTH code for Lysine!',
    examWhy: 'Because the genetic code is degenerate (redundant), wobble changes at the 3rd codon position often leave the amino acid completely unchanged.',
  },
  missense: {
    label: 'Missense (GAC → GGC)',
    codingDna: 'ATGAAAGGCTTC',
    changedIndex: 7,
    summary: 'Base 8 changes A → G, turning Asp (acidic, −1) into Gly (tiny, neutral)!',
    examWhy: 'A single base swap changes one amino acid to a different one — just like Sickle Cell Anemia (Glu → Val in hemoglobin).',
  },
  nonsense: {
    label: 'Nonsense (AAA → TAA)',
    codingDna: 'ATGTAAGACTTC',
    changedIndex: 3,
    summary: 'Base 4 changes A → T, creating mRNA codon UAA (STOP) at position 2!',
    examWhy: 'Translation halts early, producing a shortened, usually broken protein. Remember the 3 stop codons: UAA, UAG, UGA.',
  },
  frameshift: {
    label: 'Frameshift (+1 G insertion)',
    codingDna: 'ATGAAAGACTTCG',
    changedIndex: 6,
    summary: 'Inserting 1 extra base shifts EVERY downstream triplet (shown here by inserting G before GAC → GGAC...)',
    examWhy: 'Because codons are read in non-overlapping groups of 3, inserting or deleting 1 or 2 bases scrambles every amino acid after the mutation!',
  },
};

const DNA_FORMS: Record<
  DnaForm,
  {
    title: string;
    handedness: string;
    bpPerTurn: string;
    sugarPucker: string;
    glycosidic: string;
    grooves: string;
    diameter: string;
    plainStory: string;
    examCallout: string;
  }
> = {
  B: {
    title: 'B-DNA (Normal hydrated cell DNA)',
    handedness: 'Right-handed',
    bpPerTurn: '10.5 bp / turn',
    sugarPucker: "C2'-endo",
    glycosidic: 'All anti (bases point away from sugar)',
    grooves: 'Wide major groove, narrow minor groove',
    diameter: '~20 Å (2.0 nm)',
    plainStory: 'The classic Watson–Crick double helix found in watery cells. Proteins read DNA sequences by slipping into its wide major groove.',
    examCallout: '2024 Q9: Structure B is C2′-endo (characteristic of B-DNA)!',
  },
  A: {
    title: 'A-DNA (Dehydrated DNA & dsRNA / RNA–DNA hybrids)',
    handedness: 'Right-handed (shorter & fatter)',
    bpPerTurn: '11 bp / turn',
    sugarPucker: "C3'-endo",
    glycosidic: 'All anti',
    grooves: 'Deep & narrow major groove, wide shallow minor groove',
    diameter: '~23 Å (wider)',
    plainStory: "When DNA dries out—or whenever RNA forms a double helix—the extra 2′-OH on ribose bumps into B-form geometry and forces the ring into C3′-endo A-form!",
    examCallout: '2024 Q9: Structure A is C3′-endo (characteristic of A-DNA and dsRNA)!',
  },
  Z: {
    title: 'Z-DNA (Zigzag alternating GC-rich DNA)',
    handedness: 'LEFT-handed!',
    bpPerTurn: '12 bp / turn',
    sugarPucker: "Alternating C2'-endo (C) / C3'-endo (G)",
    glycosidic: 'Purines (G/A) are SYN; Pyrimidines (C/T) are anti',
    grooves: 'Flat major groove, very deep narrow minor groove',
    diameter: '~18 Å (tall & skinny)',
    plainStory: 'Because purines flip into the unusual syn position (sitting directly on top of the sugar ring), the phosphate backbone bends into a left-handed zigzag!',
    examCallout: '2025 Q26: A purine base sitting directly over its sugar ring is in the SYN conformation — unique to Z-form DNA!',
  },
};

export function NucleicVisualizer() {
  const [tab, setTab] = useState<'dogma' | 'forms' | 'topology'>('dogma');
  const [mutation, setMutation] = useState<MutationMode>('none');
  const [dnaForm, setDnaForm] = useState<DnaForm>('B');
  const [percentA, setPercentA] = useState(30);
  const [basePairs, setBasePairs] = useState(2100);
  const [wr, setWr] = useState(-5);

  const mInfo = MUTATIONS[mutation];
  const codingStr = mutation === 'frameshift' ? 'ATGAAAGGACTT' : mInfo.codingDna;
  const templateStr = codingStr
    .split('')
    .map((b) => COMP_DNA[b] || 'N')
    .join('');
  const mrnaStr = codingStr.replaceAll('T', 'U');
  const codons = [mrnaStr.slice(0, 3), mrnaStr.slice(3, 6), mrnaStr.slice(6, 9), mrnaStr.slice(9, 12)];
  const aminoAcids = codons.map((c) => CODON_TABLE[c] || '?');

  // Chargaff live math
  const percentT = percentA;
  const percentG = (100 - 2 * percentA) / 2;
  const percentC = percentG;

  // Topology live math
  const tw = Math.round(basePairs / 10.5);
  const lk = tw + wr;

  const formInfo = DNA_FORMS[dnaForm];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['dogma', '1. Transcription, Translation & Mutations'],
          ['forms', '2. A / B / Z-DNA & syn/anti Conformation'],
          ['topology', '3. Chargaff % & Supercoiling (Lk = Tw + Wr)'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as 'dogma' | 'forms' | 'topology')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
              tab === id
                ? 'bg-[#2d5986] text-white border-[#2d5986]'
                : 'bg-[#fffefa] text-[#16333a] border-[#dcd5c5] hover:bg-[#eaf0f7]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'dogma' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(MUTATIONS) as MutationMode[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMutation(k)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                    mutation === k
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#eaf0f7]'
                  }`}
                >
                  {MUTATIONS[k].label}
                </button>
              ))}
            </div>

            <div className="space-y-3 bg-[#fffefa] border border-[#e5dfd0] rounded-xl p-4 overflow-x-auto">
              {/* Coding DNA */}
              <div className="flex items-center gap-3 min-w-[520px]">
                <div className="w-36 shrink-0 text-xs font-bold text-[#50686d]">
                  Coding DNA <span className="font-code text-[#2d5986]">(5′→3′)</span>
                </div>
                <div className="flex gap-1.5 font-code text-sm font-bold">
                  {codingStr.split('').map((b, i) => (
                    <span
                      key={i}
                      className={`w-7 h-7 rounded flex items-center justify-center border ${
                        i === mInfo.changedIndex
                          ? 'bg-[#b85828] text-white border-[#b85828]'
                          : 'bg-[#eaf0f7] text-[#16333a] border-[#cbd8e6]'
                      } ${i % 3 === 2 ? 'mr-2' : ''}`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Template DNA */}
              <div className="flex items-center gap-3 min-w-[520px]">
                <div className="w-36 shrink-0 text-xs font-bold text-[#50686d]">
                  Template DNA <span className="font-code text-[#b85828]">(3′→5′)</span>
                </div>
                <div className="flex gap-1.5 font-code text-sm font-bold">
                  {templateStr.split('').map((b, i) => (
                    <span
                      key={i}
                      className={`w-7 h-7 rounded flex items-center justify-center border ${
                        i === mInfo.changedIndex
                          ? 'bg-[#fbf0e1] text-[#b85828] border-[#b85828]'
                          : 'bg-[#faf7f0] text-[#50686d] border-[#dcd5c5]'
                      } ${i % 3 === 2 ? 'mr-2' : ''}`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pl-36 text-[11px] font-semibold text-[#126d5f]">
                ↓ RNA Polymerase reads Template 3′→5′ and builds mRNA 5′→3′ (U replaces T)
              </div>

              {/* mRNA */}
              <div className="flex items-center gap-3 min-w-[520px]">
                <div className="w-36 shrink-0 text-xs font-bold text-[#126d5f]">
                  mRNA transcript <span className="font-code">(5′→3′)</span>
                </div>
                <div className="flex gap-1.5 font-code text-sm font-bold">
                  {mrnaStr.split('').map((b, i) => (
                    <span
                      key={i}
                      className={`w-7 h-7 rounded flex items-center justify-center border ${
                        i === mInfo.changedIndex
                          ? 'bg-[#b85828] text-white border-[#b85828]'
                          : 'bg-[#ecf4f0] text-[#126d5f] border-[#b8d8cc]'
                      } ${i % 3 === 2 ? 'mr-2' : ''}`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Protein */}
              <div className="flex items-center gap-3 min-w-[520px] pt-1">
                <div className="w-36 shrink-0 text-xs font-bold text-[#16333a]">
                  Polypeptide <span className="font-code">(N→C)</span>
                </div>
                <div className="flex gap-2">
                  {aminoAcids.map((aa, idx) => {
                    const isStop = aa === 'STOP';
                    const prevStopped = aminoAcids.slice(0, idx).includes('STOP');
                    return (
                      <div
                        key={idx}
                        className={`w-[100px] py-1.5 px-2 rounded-lg text-center text-xs font-bold border ${
                          isStop
                            ? 'bg-[#fbe9e4] text-[#9b3a24] border-[#d99582]'
                            : prevStopped
                            ? 'bg-[#f5f2ea] text-[#9aa8ab] border-dashed border-[#dcd5c5] line-through'
                            : 'bg-[#16333a] text-white border-[#16333a]'
                        }`}
                      >
                        <div>{aa}</div>
                        <div className="font-code text-[10px] opacity-80">{codons[idx]}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#2d5986]">What Just Happened?</div>
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{mInfo.label}</h4>
            <p className="text-sm text-[#16333a] leading-relaxed">{mInfo.summary}</p>
            <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-3.5 text-xs text-[#16333a] leading-relaxed">
              <strong className="text-[#b85828]">Exam Insight (2025 Q17):</strong> {mInfo.examWhy}
            </div>
            <div className="text-xs text-[#50686d] leading-relaxed">
              <strong className="text-[#16333a]">Remember the 3-step shortcut for 2025 Q17:</strong> Given 5′→3′ RNA, pair every A↔T, U↔A, G↔C, C↔G directly underneath — and label the result <strong>3′→5′</strong>!
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'forms' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 atlas-grid-canvas rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {(['B', 'A', 'Z'] as DnaForm[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setDnaForm(f)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    dnaForm === f
                      ? 'bg-[#16333a] text-white border-[#16333a]'
                      : 'bg-white text-[#16333a] border-[#dcd5c5] hover:bg-[#eaf0f7]'
                  }`}
                >
                  {f}-DNA {f === 'Z' ? '(Left-handed!)' : f === 'A' ? "(C3'-endo)" : "(C2'-endo)"}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 460 220" className="w-full h-auto" role="img" aria-label={`${dnaForm}-DNA sugar pucker and glycosidic angle schematic`}>
              {/* Left panel: Sugar pucker */}
              <g transform="translate(24,18)">
                <text x="95" y="14" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
                  RIBOSE RING PUCKER (2024 Q9)
                </text>
                {dnaForm === 'A' ? (
                  <g transform="translate(30,52)">
                    <polygon points="30,68 95,68 122,42 75,26 42,24" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.5" />
                    <circle cx="42" cy="24" r="7" fill="#b85828" />
                    <text x="42" y="10" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">C3′ UP (endo!)</text>
                    <text x="128" y="46" fill="#16333a" fontSize="11" fontWeight="700">C1′ → Base</text>
                    <text x="75" y="18" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">O4′</text>
                    <text x="20" y="84" fill="#16333a" fontSize="10" fontWeight="700">C4′</text>
                    <text x="95" y="84" fill="#16333a" fontSize="10" fontWeight="700">C2′</text>
                  </g>
                ) : (
                  <g transform="translate(30,52)">
                    <polygon points="24,52 60,72 104,34 128,50 76,28" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.5" />
                    <circle cx="104" cy="34" r="7" fill="#126d5f" />
                    <text x="108" y="20" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">C2′ UP (endo!)</text>
                    <text x="134" y="54" fill="#16333a" fontSize="11" fontWeight="700">C1′ → Base</text>
                    <text x="72" y="18" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">O4′</text>
                    <text x="16" y="64" fill="#16333a" fontSize="10" fontWeight="700">C4′</text>
                    <text x="58" y="88" fill="#16333a" fontSize="10" fontWeight="700">C3′</text>
                  </g>
                )}
                <text x="95" y="176" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">
                  {formInfo.sugarPucker}
                </text>
              </g>

              <line x1="226" y1="16" x2="226" y2="205" stroke="#dcd5c5" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Right panel: syn vs anti */}
              <g transform="translate(244,18)">
                <text x="100" y="14" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
                  BASE POSITION: {dnaForm === 'Z' ? 'SYN (OVER SUGAR!)' : 'ANTI (AWAY FROM SUGAR)'}
                </text>
                {/* Sugar pentagon */}
                <polygon points="64,132 114,132 128,104 89,84 50,104" fill="#faf7f0" stroke="#16333a" strokeWidth="2.2" />
                <text x="89" y="114" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">Ribose</text>
                <line x1="128" y1="104" x2="128" y2="66" stroke="#16333a" strokeWidth="2.5" />
                <text x="142" y="96" fill="#b85828" fontSize="10" fontWeight="700">N9–C1′</text>
                {dnaForm === 'Z' ? (
                  <g>
                    {/* Purine pointing LEFT over the sugar */}
                    <rect x="44" y="34" width="84" height="34" rx="6" fill="#fbe9e4" stroke="#b85828" strokeWidth="2.2" />
                    <text x="86" y="55" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Purine (syn!)</text>
                    <text x="100" y="176" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">
                      Ring hovers directly over sugar → Z-DNA
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* Purine pointing RIGHT away from sugar */}
                    <rect x="122" y="34" width="82" height="34" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2.2" />
                    <text x="163" y="55" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">Purine (anti)</text>
                    <text x="100" y="176" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">
                      Ring points away from sugar → less clash
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          <div className="lg:col-span-5 bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-3">
            <h4 className="font-editorial text-xl font-semibold text-[#16333a]">{formInfo.title}</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                <div className="text-[#50686d] font-semibold">Handedness</div>
                <div className="font-bold text-[#16333a] mt-0.5">{formInfo.handedness}</div>
              </div>
              <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                <div className="text-[#50686d] font-semibold">Bases / Turn</div>
                <div className="font-code font-bold text-[#2d5986] mt-0.5">{formInfo.bpPerTurn}</div>
              </div>
              <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                <div className="text-[#50686d] font-semibold">Sugar Pucker</div>
                <div className="font-code font-bold text-[#126d5f] mt-0.5">{formInfo.sugarPucker}</div>
              </div>
              <div className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                <div className="text-[#50686d] font-semibold">Glycosidic Bond</div>
                <div className="font-bold text-[#b85828] mt-0.5">{formInfo.glycosidic}</div>
              </div>
            </div>
            <p className="text-sm text-[#16333a] leading-relaxed">{formInfo.plainStory}</p>
            <div className="rounded-lg bg-[#fbf0e1] border border-[#e8cfa8] p-3 text-xs text-[#16333a]">
              <strong className="text-[#b85828]">Past-Paper Link:</strong> {formInfo.examCallout}
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'topology' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Chargaff */}
          <div className="bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#126d5f]">Chargaff’s Rule Calculator (2025 Q27, 2024 Q12)</div>
              <h4 className="font-editorial text-lg font-semibold text-[#16333a] mt-1">Slide %A (or %T) in Double-Stranded DNA</h4>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Adenine (%A) = Thymine (%T)</span>
                <span className="font-code text-[#126d5f]">{percentA}% each</span>
              </div>
              <input
                type="range"
                min={5}
                max={45}
                step={1}
                value={percentA}
                onChange={(e) => setPercentA(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                ['A (2 H-bonds)', percentA, '#126d5f'],
                ['T (2 H-bonds)', percentT, '#126d5f'],
                ['G (3 H-bonds)', percentG, '#2d5986'],
                ['C (3 H-bonds)', percentC, '#2d5986'],
              ].map(([base, val, color]) => (
                <div key={base as string} className="rounded-lg bg-[#faf7f0] border border-[#e5dfd0] p-2.5">
                  <div className="text-[10px] font-bold text-[#50686d]">{base}</div>
                  <div className="font-code text-xl font-bold mt-1" style={{ color: color as string }}>
                    {val}%
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-[#ecf4f0] p-3 text-xs text-[#16333a] leading-relaxed">
              <strong>Formula:</strong> Because A pairs with T and G pairs with C, <code>%A + %G = 50%</code> always! Higher GC% ({percentG + percentC}%) means more 3-H-bond G≡C pairs and stronger base stacking → <strong>higher melting temperature (Tₘ)</strong> (2025 Q24!).
            </div>
          </div>

          {/* Lk = Tw + Wr */}
          <div className="bg-[#fffefa] rounded-xl border border-[#dcd5c5] p-5 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2d5986]">Circular DNA Topology (LO 6.8 · 2023 Q15)</div>
              <h4 className="font-editorial text-lg font-semibold text-[#16333a] mt-1">Supercoiling: Lk = Tw + Wr</h4>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Circular DNA Length (B-DNA, 10.5 bp/turn)</span>
                  <span className="font-code text-[#2d5986]">{basePairs} bp → Tw = {tw}</span>
                </div>
                <input
                  type="range"
                  min={1050}
                  max={5250}
                  step={105}
                  value={basePairs}
                  onChange={(e) => setBasePairs(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Writhe (Wr — supercoils in space)</span>
                  <span className="font-code text-[#b85828]">{wr > 0 ? `+${wr} (overwound)` : wr < 0 ? `${wr} (underwound / negative)` : '0 (relaxed)'}</span>
                </div>
                <input
                  type="range"
                  min={-15}
                  max={15}
                  step={1}
                  value={wr}
                  onChange={(e) => setWr(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-[#eaf0f7] p-3">
                <div className="text-[11px] font-bold text-[#50686d]">Lk (Linking #)</div>
                <div className="font-code text-2xl font-bold text-[#2d5986]">{lk}</div>
              </div>
              <div className="rounded-lg bg-[#ecf4f0] p-3">
                <div className="text-[11px] font-bold text-[#50686d]">Tw (Twist)</div>
                <div className="font-code text-2xl font-bold text-[#126d5f]">{tw}</div>
              </div>
              <div className="rounded-lg bg-[#fbf0e1] p-3">
                <div className="text-[11px] font-bold text-[#50686d]">Wr (Writhe)</div>
                <div className="font-code text-2xl font-bold text-[#b85828]">{wr}</div>
              </div>
            </div>
            <p className="text-xs text-[#50686d] leading-relaxed">
              <strong className="text-[#16333a]">Plain English:</strong> In a closed circular DNA ring, <strong>Lk cannot change unless a topoisomerase cuts a strand!</strong> Cells keep DNA slightly <em>negatively supercoiled</em> (Wr &lt; 0, Lk &lt; Lk₀) so the two strands pop apart more easily for replication and transcription.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
