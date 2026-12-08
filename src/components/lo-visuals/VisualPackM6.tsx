'use client';

import { useState } from 'react';

// ============================================================================
// LO 6.1: Interactive Nucleotide Atom-Clicker (Purine N9 vs Pyrimidine N1 & DNA vs RNA)
// ============================================================================
function M6LO1() {
  const [baseType, setBaseType] = useState<'purine' | 'pyrimidine'>('purine');
  const [sugar, setSugar] = useState<'dna' | 'rna'>('dna');
  const [spot, setSpot] = useState<'c1' | 'c2' | 'c3' | 'c5'>('c1');

  const SPOT_INFO = {
    c1:
      baseType === 'purine'
        ? 'C1′ → Purine N9 (β-N-glycosidic bond! 2025 Q23 & Q28): Big 2-ring Purine (A, G) uses Big Number N9!'
        : 'C1′ → Pyrimidine N1 (β-N-glycosidic bond!): Small 1-ring Pyrimidine (C, T, U) uses N1!',
    c2:
      sugar === 'dna'
        ? 'C2′ = –H (2′-Deoxyribose): Missing the reactive 2′–OH makes DNA chemically tough and alkaline-stable!'
        : 'C2′ = –OH (Ribose): That extra 2′–OH attacks the phosphate backbone in base (hydrolyzes RNA) & forces C3′-endo A-form!',
    c3: 'C3′ = Free 3′–OH Growing Hook: Every DNA and RNA polymerase attaches the next incoming nucleotide strictly onto this 3′–OH (5′ → 3′)!',
    c5: 'C5′ = Phosphate Attachment Site (2024 Q13, 2023 Q12): Adding phosphate here turns a Nucleoside into a Nucleotide!',
  }[spot];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setBaseType('purine')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${baseType === 'purine' ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Purine (A, G · 2 Rings · N9)
          </button>
          <button type="button" onClick={() => setBaseType('pyrimidine')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${baseType === 'pyrimidine' ? 'bg-[#6b3fa0] text-white border-[#6b3fa0]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            Pyrimidine (C, T, U · 1 Ring · N1)
          </button>
        </div>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setSugar('dna')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'dna' ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            DNA (2′–H)
          </button>
          <button type="button" onClick={() => setSugar('rna')} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${sugar === 'rna' ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            RNA (2′–OH!)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 600 156" className="w-full min-w-[460px] h-auto select-none" role="img" aria-label="Interactive nucleotide showing C1 to C5 attachments">
        {/* C5' Phosphate */}
        <g onClick={() => setSpot('c5')} style={{ cursor: 'pointer' }}>
          <circle cx="96" cy="54" r="24" fill={spot === 'c5' ? '#b85828' : '#fbf0e1'} stroke="#b85828" strokeWidth="2.4" />
          <text x="96" y="58" textAnchor="middle" fill={spot === 'c5' ? 'white' : '#b85828'} fontSize="12" fontWeight="800">PO₄⁻</text>
          <line x1="120" y1="54" x2="180" y2="54" stroke="#16333a" strokeWidth="2.6" />
          <line x1="180" y1="54" x2="196" y2="82" stroke="#16333a" strokeWidth="2.6" />
          <circle cx="178" cy="54" r="13" fill={spot === 'c5' ? '#b85828' : '#fffefa'} stroke="#b85828" strokeWidth="1.8" />
          <text x="178" y="58" textAnchor="middle" fill={spot === 'c5' ? 'white' : '#b85828'} fontSize="10.5" fontWeight="800">C5′</text>
        </g>

        {/* Pentose Sugar Ring */}
        <polygon points="244,66 292,94 274,136 214,136 196,94" fill={sugar === 'dna' ? '#ecf4f0' : '#fbf0e1'} stroke={sugar === 'dna' ? '#126d5f' : '#b85828'} strokeWidth="2.4" />
        <circle cx="244" cy="66" r="11" fill="#fffefa" />
        <text x="244" y="70" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="800">O</text>
        <text x="244" y="106" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">{sugar === 'dna' ? 'Deoxyribose' : 'Ribose'}</text>

        {/* Clickable C3' */}
        <g onClick={() => setSpot('c3')} style={{ cursor: 'pointer' }}>
          <circle cx="214" cy="136" r="13" fill={spot === 'c3' ? '#126d5f' : '#fffefa'} stroke="#126d5f" strokeWidth="1.8" />
          <text x="214" y="140" textAnchor="middle" fill={spot === 'c3' ? 'white' : '#126d5f'} fontSize="10.5" fontWeight="800">C3′</text>
          <text x="166" y="146" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">3′–OH Hook</text>
        </g>

        {/* Clickable C2' */}
        <g onClick={() => setSpot('c2')} style={{ cursor: 'pointer' }}>
          <circle cx="274" cy="136" r="13" fill={spot === 'c2' ? (sugar === 'rna' ? '#b85828' : '#126d5f') : '#fffefa'} stroke={sugar === 'rna' ? '#b85828' : '#126d5f'} strokeWidth="1.8" />
          <text x="274" y="140" textAnchor="middle" fill={spot === 'c2' ? 'white' : '#16333a'} fontSize="10.5" fontWeight="800">C2′</text>
          <text x="336" y="146" textAnchor="middle" fill={sugar === 'rna' ? '#b85828' : '#126d5f'} fontSize="11" fontWeight="800">
            {sugar === 'rna' ? '–OH (Reactive!)' : '–H (Stable DNA!)'}
          </text>
        </g>

        {/* Clickable C1' -> Base β-N-Glycosidic Bond */}
        <g onClick={() => setSpot('c1')} style={{ cursor: 'pointer' }}>
          <line x1="292" y1="94" x2="386" y2="62" stroke="#2d5986" strokeWidth="3.2" />
          <text x="342" y="94" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="800">β-N-Glycosidic</text>
          <circle cx="292" cy="94" r="13" fill={spot === 'c1' ? '#2d5986' : '#fffefa'} stroke="#2d5986" strokeWidth="1.8" />
          <text x="292" y="98" textAnchor="middle" fill={spot === 'c1' ? 'white' : '#2d5986'} fontSize="10.5" fontWeight="800">C1′</text>

          {baseType === 'purine' ? (
            <g>
              <polygon points="386,62 414,44 438,62 428,90 396,90" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
              <polygon points="438,62 470,46 502,62 502,90 470,106 438,90" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2.2" />
              <circle cx="394" cy="66" r="12" fill="#2d5986" />
              <text x="394" y="70" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">N9</text>
              <text x="470" y="80" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="800">Purine (A, G)</text>
              <text x="454" y="34" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">2 Rings · N9 → C1′!</text>
            </g>
          ) : (
            <g>
              <polygon points="388,62 422,42 456,62 456,94 422,112 388,94" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2.2" />
              <circle cx="394" cy="70" r="12" fill="#6b3fa0" />
              <text x="394" y="74" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">N1</text>
              <text x="430" y="82" textAnchor="middle" fill="#6b3fa0" fontSize="11.5" fontWeight="800">C, T, U</text>
              <text x="430" y="32" textAnchor="middle" fill="#6b3fa0" fontSize="11" fontWeight="700">1 Ring · N1 → C1′!</text>
            </g>
          )}
        </g>

        <text x="96" y="102" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">Click C1′, C2′, C3′, or C5′!</text>
      </svg>

      <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-xs text-[#16333a]">
        <strong className="text-[#2d5986]">Selected Atom:</strong> {SPOT_INFO}
      </div>
    </div>
  );
}

// ============================================================================
// LO 6.2: Multi-Lab Helix Studio (A/B/Z/G4 + Chargaff/Tm + Lk=Tw+Wr + Replication)
// ============================================================================
function M6LO2() {
  const [tab, setTab] = useState<'forms' | 'chargaff' | 'topo' | 'rep'>('forms');
  const [dnaForm, setDnaForm] = useState<'B' | 'A' | 'Z' | 'G4'>('Z');
  const [pctA, setPctA] = useState(30);
  const [unwoundBp, setUnwoundBp] = useState(0);
  const [repStep, setRepStep] = useState(0);

  const pctG = 50 - pctA;
  const pctGC = pctG * 2;
  const tm = Math.round(64 + pctGC * 0.41);

  // 2023 Q15 Plasmid: 5000 bp, Lk = 480, Tw0 = 500 -> Wr0 = -20
  const tw = 500 - unwoundBp / 10;
  const wr = 480 - tw;

  const FORM_INFO = {
    B: { title: 'B-DNA (Physiological)', badges: ['Right-handed', 'C2′-endo', 'All anti', '~10.5 bp/turn'], desc: 'Classic Watson–Crick double helix in aqueous cells; wide Major Groove for protein recognition.', col: '#126d5f' },
    A: { title: 'A-DNA & dsRNA (2024 Q9)', badges: ['Right-handed (Wide/Short)', 'C3′-endo', 'All anti', '~11 bp/turn'], desc: 'Dehydrated DNA or RNA duplexes (RNA’s 2′–OH sterically locks C3′-endo!).', col: '#2d5986' },
    Z: { title: 'Z-DNA Zig-Zag (2025 Q26!)', badges: ['LEFT-handed!', 'Purines = SYN!', 'Alternating GCGC', '12 bp/turn'], desc: 'Purines rotate over the sugar into SYN conformation (2025 Q26 diagram!) creating a left-handed zig-zag!', col: '#b85828' },
    G4: { title: 'G-Quadruplex (2025 Q25!)', badges: ['4 Guanines', 'Hoogsteen H-bonds', 'π-stacking + K⁺', 'Telomeres'], desc: 'G-rich repeats (TTAGGG) form stacked flat G-quartets held by Hoogsteen H-bonds + π-stacking around central K⁺!', col: '#6b3fa0' },
  }[dnaForm];

  const REP = [
    { name: '1. Helicase', desc: 'Unzips dsDNA H-bonds at the replication fork (Topoisomerase relieves supercoil tension ahead).' },
    { name: '2. Primase', desc: 'Synthesizes a short RNA primer with a free 3′–OH starting hook (DNA Pol cannot start from scratch!).' },
    { name: '3. DNA Polymerase', desc: 'Builds new DNA strictly 5′→3′ (continuous leading strand; discontinuous Okazaki fragments on lagging strand).' },
    { name: '4. Exonuclease', desc: 'Removes the temporary RNA primers BEFORE gaps can be sealed (2025 Q20 exact order!).' },
    { name: '5. DNA Ligase', desc: 'Forms the final phosphodiester bond to seal nicks between Okazaki fragments!' },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {[
          ['forms', '1. A/B/Z-DNA & G4'],
          ['chargaff', '2. Chargaff & Tm'],
          ['topo', '3. Lk = Tw + Wr (2023 Q15)'],
          ['rep', '4. Replication Order (2025 Q20)'],
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as typeof tab)}
            className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${
              tab === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'forms' ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(['B', 'A', 'Z', 'G4'] as const).map((k) => (
              <button key={k} type="button" onClick={() => setDnaForm(k)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${dnaForm === k ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                {k === 'G4' ? 'G-Quadruplex' : `${k}-DNA`}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-white border-l-4 p-3 space-y-1.5 text-xs" style={{ borderLeftColor: FORM_INFO.col }}>
            <div className="font-bold text-sm" style={{ color: FORM_INFO.col }}>{FORM_INFO.title}</div>
            <div className="flex flex-wrap gap-1.5 font-code text-[11px]">
              {FORM_INFO.badges.map((b) => (
                <span key={b} className="px-2 py-0.5 rounded bg-[#faf7f0] border border-[#dcd5c5] font-bold text-[#16333a]">{b}</span>
              ))}
            </div>
            <p className="text-[#50686d] leading-relaxed">{FORM_INFO.desc}</p>
          </div>
        </div>
      ) : tab === 'chargaff' ? (
        <div className="space-y-2 text-xs bg-white rounded-xl border border-[#e5dfd0] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 font-semibold text-[#16333a]">
              Slide %T (= %A):
              <input type="range" min={10} max={40} value={pctA} onChange={(e) => setPctA(Number(e.target.value))} className="w-32" />
            </label>
            <span className="font-code font-bold text-[#126d5f]">
              %A={pctA}% · %T={pctA}% · %G={pctG}% · %C={pctG}%  →  Tm ≈ {tm}°C
            </span>
          </div>
          <div className="h-5 rounded-full overflow-hidden flex border border-[#dcd5c5] font-code text-[10px] font-bold text-white">
            <div className="bg-[#2d5986] flex items-center justify-center" style={{ width: `${pctA * 2}%` }}>A=T ({pctA * 2}% · 2 H-bonds)</div>
            <div className="bg-[#b85828] flex items-center justify-center" style={{ width: `${pctGC}%` }}>G≡C ({pctGC}% · 3 H-bonds!)</div>
          </div>
          <div className="text-[#50686d]">
            Golden shortcut (2025 Q27, 2024 Q12): <strong>%G = 50% − %T</strong>! More G≡C pairs = 3 H-bonds + stronger stacking → higher Tm!
          </div>
        </div>
      ) : tab === 'topo' ? (
        <div className="space-y-2 text-xs bg-white rounded-xl border border-[#e5dfd0] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 font-semibold text-[#16333a]">
              Unwind bp (5,000 bp plasmid, Lk locked = 480):
              <input type="range" min={0} max={300} step={20} value={unwoundBp} onChange={(e) => setUnwoundBp(Number(e.target.value))} className="w-32" />
            </label>
            <span className="font-code font-bold text-[#16333a]">Unwound: {unwoundBp} bp</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-code">
            <div className="rounded-lg bg-[#faf7f0] border border-[#dcd5c5] p-2">
              <div className="text-[10px] text-[#50686d]">Lk (LOCKED!)</div>
              <div className="text-base font-extrabold text-[#16333a]">480</div>
            </div>
            <div className="rounded-lg bg-[#eaf0f7] border border-[#c7d8ea] p-2">
              <div className="text-[10px] text-[#2d5986]">Twist (Tw)</div>
              <div className="text-base font-extrabold text-[#2d5986]">{tw}</div>
            </div>
            <div className={`rounded-lg border p-2 ${wr > 0 ? 'bg-[#fbe9e4] border-[#9b3a24]' : wr === 0 ? 'bg-[#ecf4f0] border-[#126d5f]' : 'bg-[#fbf0e1] border-[#b85828]'}`}>
              <div className="text-[10px] font-bold">Writhe (Wr = Lk − Tw)</div>
              <div className="text-base font-extrabold">{wr > 0 ? `+${wr} (Positive!)` : wr === 0 ? '0 (Relaxed!)' : `${wr} (Negative)`}</div>
            </div>
          </div>
          <div className="text-[#50686d]">
            2023 Q15 proof: Drag to <strong>200 bp</strong> → Wr hits exactly <strong>0</strong>! Beyond 200 bp, positive supercoils appear unless Topoisomerase cuts a strand!
          </div>
        </div>
      ) : (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {REP.map((r, i) => (
              <button key={r.name} type="button" onClick={() => setRepStep(i)} className={`px-2 py-1.5 rounded-md font-bold border cursor-pointer ${repStep === i ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
                {r.name}
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-white border-l-4 border-[#2d5986] px-3 py-2 text-[#16333a]">
            <strong className="text-[#2d5986]">{REP[repStep].name}:</strong> {REP[repStep].desc}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// LO 6.3: Interactive Eukaryotic Pre-mRNA -> Mature mRNA Processing Switcher
// ============================================================================
function M6LO3() {
  const [capped, setCapped] = useState(true);
  const [spliced, setSpliced] = useState(true);
  const [tailed, setTailed] = useState(true);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5 text-xs">
        <button type="button" onClick={() => setCapped((v) => !v)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${capped ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          {capped ? '5′ m⁷G Cap: ON ✓' : 'Add 5′ Cap'}
        </button>
        <button type="button" onClick={() => setSpliced((v) => !v)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${spliced ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          {spliced ? 'Introns Spliced OUT ✓' : 'Splice Introns'}
        </button>
        <button type="button" onClick={() => setTailed((v) => !v)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${tailed ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
          {tailed ? '3′ Poly(A) Tail: ON ✓ (2025 Q18!)' : 'Add 3′ Poly(A) Tail'}
        </button>
      </div>

      <svg viewBox="0 0 600 94" className="w-full min-w-[460px] h-auto" role="img" aria-label="Interactive eukaryotic mRNA processing">
        <line x1="20" y1="46" x2="580" y2="46" stroke="#16333a" strokeWidth="3" />
        {/* 5' Cap */}
        {capped ? (
          <g>
            <circle cx="44" cy="46" r="22" fill="#2d5986" />
            <text x="44" y="44" textAnchor="middle" fill="white" fontSize="10" fontWeight="800">5′ Cap</text>
            <text x="44" y="56" textAnchor="middle" fill="#eaf0f7" fontSize="9">m⁷G</text>
          </g>
        ) : (
          <text x="36" y="38" fill="#9b3a24" fontSize="10.5" fontWeight="700">5′ bare</text>
        )}

        {/* Exons & Introns */}
        {spliced ? (
          <g>
            <rect x="112" y="28" width="96" height="36" rx="7" fill="#126d5f" />
            <text x="160" y="50" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Exon 1</text>
            <rect x="214" y="28" width="96" height="36" rx="7" fill="#126d5f" />
            <text x="262" y="50" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Exon 2</text>
            <rect x="316" y="28" width="96" height="36" rx="7" fill="#126d5f" />
            <text x="364" y="50" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Exon 3</text>
          </g>
        ) : (
          <g>
            <rect x="86" y="28" width="70" height="36" rx="7" fill="#126d5f" />
            <text x="121" y="50" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Exon 1</text>
            <rect x="162" y="32" width="62" height="28" rx="6" fill="#fbe9e4" stroke="#9b3a24" strokeDasharray="3 2" />
            <text x="193" y="50" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">Intron 1</text>
            <rect x="230" y="28" width="70" height="36" rx="7" fill="#126d5f" />
            <text x="265" y="50" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Exon 2</text>
            <rect x="306" y="32" width="62" height="28" rx="6" fill="#fbe9e4" stroke="#9b3a24" strokeDasharray="3 2" />
            <text x="337" y="50" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">Intron 2</text>
            <rect x="374" y="28" width="70" height="36" rx="7" fill="#126d5f" />
            <text x="409" y="50" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Exon 3</text>
          </g>
        )}

        {/* 3' Poly-A Tail */}
        {tailed ? (
          <g>
            <rect x="462" y="30" width="124" height="32" rx="16" fill="#b85828" />
            <text x="524" y="50" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">3′ AAAAAAA</text>
          </g>
        ) : (
          <text x="518" y="38" textAnchor="middle" fill="#9b3a24" fontSize="10.5" fontWeight="700">3′ exposed!</text>
        )}

        <text x="300" y="84" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">
          {capped && spliced && tailed
            ? 'Mature mRNA Ready for Nuclear Export & Translation! (Poly(A) tail stabilizes 3′ end — 2025 Q18)'
            : 'Pre-mRNA incomplete — toggle all 3 edits above to finish processing!'}
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// LO 6.4: Interactive Antiparallel Transcription + Ribosome A-P-E Slot Stepper
// ============================================================================
function M6LO4() {
  const [slot, setSlot] = useState<'A' | 'P' | 'E'>('P');
  const SLOT_INFO = {
    A: 'A-Site (Arrival): New aminoacyl-tRNA docks here, matching its anticodon antiparallel to the 5′→3′ mRNA codon.',
    P: 'P-Site (Peptide Bond · 2024 Q14!): Holds the growing N→C polypeptide while PEPTIDYL TRANSFERASE (an rRNA ribozyme!) forms the new peptide bond!',
    E: 'E-Site (Exit): Empty, discharged tRNA leaves the ribosome to get recharged with another amino acid.',
  }[slot];

  return (
    <div className="space-y-2.5">
      <div className="rounded-xl bg-white border border-[#e5dfd0] p-3 font-code text-xs space-y-1">
        <div className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#2d5986]">
          2025 Q17 Antiparallel Transcription Rule (Always Pair 3′↔5′ &amp; Never Put U in DNA!)
        </div>
        <div className="text-[#50686d]">Coding DNA:   5′- A G C G A C C A C T T G G G C -3′  (same as mRNA except T!)</div>
        <div className="text-[#2d5986] font-bold">Template DNA: 3′- T C G C T G G T G A A C C C G -5′  (RNA Pol reads 3′→5′)</div>
        <div className="text-[#126d5f] font-bold">New mRNA:     5′- A G C G A C C A C U U G G G C -3′  (Built 5′→3′!)</div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="font-bold text-[#16333a]">Inspect Ribosome Sites (builds N → C):</span>
        {(['A', 'P', 'E'] as const).map((s) => (
          <button key={s} type="button" onClick={() => setSlot(s)} className={`px-3 py-1 rounded-md font-bold border cursor-pointer ${slot === s ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            {s}-Site ({s === 'A' ? 'Arrive' : s === 'P' ? 'Peptide ★' : 'Exit'})
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] px-3 py-2 text-xs text-[#16333a]">
        {SLOT_INFO}
      </div>
    </div>
  );
}

// ============================================================================
// LO 6.5: Interactive 3-Step 5′-CAU-3′ Anticodon Double-Flip Trainer
// ============================================================================
function M6LO5() {
  const [step, setStep] = useState<1 | 2 | 3>(3);
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-[#9b3a24]">4-Year Repeat Trap (2023–2019): Given tRNA Anticodon 5′-CAU-3′ → Find the Amino Acid!</span>
        <div className="flex gap-1.5">
          {([1, 2, 3] as const).map((s) => (
            <button key={s} type="button" onClick={() => setStep(s)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${step === s ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
              Step {s}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 600 104" className="w-full min-w-[460px] h-auto" role="img" aria-label="Three-step antiparallel anticodon to codon double flip">
        {/* Step 1 */}
        <rect x="8" y="14" width="170" height="76" rx="10" fill={step === 1 ? '#fbf0e1' : '#fffefa'} stroke="#b85828" strokeWidth={step === 1 ? 2.4 : 1.5} />
        <text x="93" y="34" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">1. Start With tRNA</text>
        <text x="93" y="58" textAnchor="middle" fill="#16333a" fontSize="14" fontWeight="800">5′- C A U -3′</text>
        <text x="93" y="78" textAnchor="middle" fill="#9b3a24" fontSize="10">DON’T look this up!</text>

        <text x="194" y="56" textAnchor="middle" fill="#50686d" fontSize="16" fontWeight="800">→</text>

        {/* Step 2 */}
        <rect x="210" y="14" width="180" height="76" rx="10" fill={step === 2 ? '#eaf0f7' : '#fffefa'} stroke="#2d5986" strokeWidth={step === 2 ? 2.4 : 1.5} />
        <text x="300" y="34" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">2. Pair Antiparallel</text>
        <text x="300" y="58" textAnchor="middle" fill="#2d5986" fontSize="14" fontWeight="800">3′- G U A -5′</text>
        <text x="300" y="78" textAnchor="middle" fill="#50686d" fontSize="10">Still backwards (3′→5′)!</text>

        <text x="406" y="56" textAnchor="middle" fill="#50686d" fontSize="16" fontWeight="800">→</text>

        {/* Step 3 */}
        <rect x="422" y="14" width="170" height="76" rx="10" fill={step === 3 ? '#ecf4f0' : '#fffefa'} stroke="#126d5f" strokeWidth={step === 3 ? 2.6 : 1.5} />
        <text x="507" y="34" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">3. Flip to 5′→3′ Table!</text>
        <text x="507" y="58" textAnchor="middle" fill="#126d5f" fontSize="14" fontWeight="800">5′- A U G -3′</text>
        <text x="507" y="78" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">= Methionine (Met) ✓</text>
      </svg>
    </div>
  );
}

// ============================================================================
// LO 6.6: Interactive Mutation (<1%) vs SNP (>=1%) vs STR Repeat Counter
// ============================================================================
function M6LO6() {
  const [v, setV] = useState<'mut' | 'snp' | 'str'>('str');
  const DATA = {
    mut: { title: 'Disease Mutation (Rare · < 1%)', seq: 'GAG → GTG (Sickle Cell Glu6Val)', desc: 'Rare pathogenic change in coding/regulatory DNA causing major disease impact.', col: '#9b3a24' },
    snp: { title: 'SNP — Single Nucleotide Polymorphism (Common · ≥ 1%)', seq: 'C5 R885H (Single-letter drug response variant!)', desc: 'Common 1-base variation across the population — foundation of pharmacogenetics (e.g. Eculizumab response).', col: '#2d5986' },
    str: { title: 'STR / Microsatellite (2–6 bp Non-Coding Repeats · 2025 Q14!)', seq: 'Person A: [AGAT]×7   vs.   Person B: [AGAT]×12', desc: 'Non-coding stutter repeats varying widely in copy number between people → amplified by PCR & sized on gels for forensics!', col: '#126d5f' },
  }[v];

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {[
          ['mut', 'Mutation (<1%)'],
          ['snp', 'SNP (≥1% · 1 Letter)'],
          ['str', 'STR (2–6 bp Forensic Repeats)'],
        ].map(([id, lbl]) => (
          <button key={id} type="button" onClick={() => setV(id as typeof v)} className={`px-2.5 py-1.5 rounded-md font-bold border cursor-pointer ${v === id ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            {lbl}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-white border-l-4 p-3 space-y-1.5" style={{ borderLeftColor: DATA.col }}>
        <div className="font-bold text-sm" style={{ color: DATA.col }}>{DATA.title}</div>
        <div className="font-code font-bold bg-[#faf7f0] border border-[#e5dfd0] px-2.5 py-1.5 rounded text-[#16333a]">{DATA.seq}</div>
        <p className="text-[#50686d]">{DATA.desc}</p>
      </div>
    </div>
  );
}

// ============================================================================
// LO 6.7: Interactive Reading-Frame Sentence Simulator ("THE CAT ATE THE RAT")
// ============================================================================
function M6LO7() {
  const [m, setM] = useState<'wt' | 'silent' | 'missense' | 'nonsense' | 'inframe' | 'frameshift'>('frameshift');
  const CASES = {
    wt: { name: 'Normal', words: ['THE', 'CAT', 'ATE', 'THE', 'RAT'], badge: 'Wild-Type', desc: 'Clean 3-letter codons read in frame.', col: '#126d5f' },
    silent: { name: 'Silent', words: ['THE', 'KAT', 'ATE', 'THE', 'RAT'], badge: 'Same Meaning!', desc: 'Codon changes but specifies the EXACT SAME amino acid (genetic code degeneracy).', col: '#2d5986' },
    missense: { name: 'Missense', words: ['THE', 'BAT', 'ATE', 'THE', 'RAT'], badge: '1 AA Swapped (Sickle!)', desc: 'Swaps ONE amino acid — e.g. Sickle Cell (Glu6Val) or OI (Gly→Cys).', col: '#b85828' },
    nonsense: { name: 'Nonsense', words: ['THE', 'STOP.'], badge: 'Premature STOP!', desc: 'Turns an amino acid codon into UAA/UAG/UGA → truncated protein!', col: '#9b3a24' },
    inframe: { name: '3-bp In-Frame (CFTR)', words: ['THE', 'ATE', 'THE', 'RAT'], badge: '−1 AA · Frame OK!', desc: 'Deleting a MULTIPLE of 3 bp (CFTR F508del) removes 1 Phe WITHOUT shifting downstream codons!', col: '#6b3fa0' },
    frameshift: { name: 'Frameshift (BRCA1!)', words: ['THE', 'CAA', 'TET', 'HER', 'AT…'], badge: '1–2 bp Indel · Gibberish!', desc: 'Deleting 1 or 2 bp (BRCA1 185delAG!) scrambles EVERY downstream codon until a premature STOP!', col: '#9b3a24' },
  }[m];

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {(['wt', 'silent', 'missense', 'nonsense', 'inframe', 'frameshift'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setM(k)} className={`px-2.5 py-1 rounded font-bold border cursor-pointer ${m === k ? 'bg-[#16333a] text-white border-[#16333a]' : 'bg-white text-[#16333a] border-[#dcd5c5]'}`}>
            {k === 'wt' ? 'Normal' : k === 'inframe' ? '3-bp In-Frame (CFTR)' : k === 'frameshift' ? 'Frameshift (BRCA1)' : k.charAt(0).toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-white border-l-4 p-3 space-y-2" style={{ borderLeftColor: CASES.col }}>
        <div className="flex flex-wrap items-center gap-2 font-code text-sm font-extrabold">
          {CASES.words.map((w, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md border" style={{ borderColor: CASES.col, color: CASES.col, backgroundColor: '#faf7f0' }}>
              {w}
            </span>
          ))}
          <span className="ml-auto text-[11px] font-sans font-bold text-white px-2.5 py-1 rounded-full" style={{ backgroundColor: CASES.col }}>
            {CASES.badge}
          </span>
        </div>
        <div className="text-[#16333a]">{CASES.desc}</div>
      </div>
    </div>
  );
}

// ============================================================================
// LO 6.8: Interactive STR Paternity Gel Band Eliminator (2020 Q28!)
// ============================================================================
function M6LO8() {
  const [eliminated, setEliminated] = useState(false);

  const LANES = [
    { name: 'Mom', bands: [34, 62], col: '#2d5986' },
    { name: 'Child', bands: [34, 86], col: '#16333a' },
    { name: 'Dad 1', bands: [34, 54], col: '#50686d' },
    { name: 'Dad 2 ✓', bands: [48, 86], col: '#126d5f' },
    { name: 'Dad 3', bands: [62, 74], col: '#50686d' },
  ];

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[#50686d]">Every Child band MUST come from Mom OR Dad — click to solve 2020 Q28:</span>
        <button type="button" onClick={() => setEliminated((v) => !v)} className={`px-3 py-1 rounded-md font-bold cursor-pointer ${eliminated ? 'bg-[#126d5f] text-white' : 'bg-[#b85828] text-white'}`}>
          {eliminated ? 'Solved: Dad 2 Matches 250 bp ✓' : 'Step 1: Cross Off Mom’s Matching Band →'}
        </button>
      </div>

      <svg viewBox="0 0 560 124" className="w-full min-w-[440px] h-auto" role="img" aria-label="Interactive STR paternity agarose gel">
        <rect x="8" y="8" width="544" height="108" rx="10" fill="#faf7f0" stroke="#dcd5c5" />
        <text x="20" y="34" fill="#50686d" fontSize="9.5" fontWeight="700">Larger (−)</text>
        <text x="20" y="102" fill="#126d5f" fontSize="9.5" fontWeight="700">Smaller (+)</text>

        {LANES.map((lane, idx) => {
          const x = 96 + idx * 92;
          const isWinner = eliminated && idx === 3;
          return (
            <g key={lane.name}>
              <rect x={x} y="14" width="64" height="92" rx="6" fill={isWinner ? '#ecf4f0' : '#fffefa'} stroke={isWinner ? '#126d5f' : '#e5dfd0'} strokeWidth={isWinner ? 2 : 1} />
              <text x={x + 32} y="27" textAnchor="middle" fill={isWinner ? '#126d5f' : '#16333a'} fontSize="10.5" fontWeight="800">
                {idx === 3 && !eliminated ? 'Dad 2' : lane.name}
              </text>
              {lane.bands.map((by) => {
                const isMomMatch = eliminated && by === 34 && (idx === 0 || idx === 1);
                const isDadMatch = eliminated && by === 86 && (idx === 1 || idx === 3);
                return (
                  <rect
                    key={by}
                    x={x + 12}
                    y={by}
                    width="40"
                    height="7"
                    rx="3"
                    fill={isDadMatch ? '#126d5f' : isMomMatch ? '#cbd5e1' : lane.col}
                  />
                );
              })}
            </g>
          );
        })}
        {eliminated ? (
          <line x1="220" y1="89" x2="372" y2="89" stroke="#126d5f" strokeWidth="2" strokeDasharray="4 3" />
        ) : null}
      </svg>
    </div>
  );
}

export function renderM6Visual(loId: string) {
  switch (loId) {
    case 'm6-lo1': return <M6LO1 />;
    case 'm6-lo2': return <M6LO2 />;
    case 'm6-lo3': return <M6LO3 />;
    case 'm6-lo4': return <M6LO4 />;
    case 'm6-lo5': return <M6LO5 />;
    case 'm6-lo6': return <M6LO6 />;
    case 'm6-lo7': return <M6LO7 />;
    case 'm6-lo8': return <M6LO8 />;
    default: return null;
  }
}
