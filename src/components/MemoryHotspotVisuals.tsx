'use client';

import { useState } from 'react';
import type { MemoryHotspotId } from '@/data/memoryVault';

// ============================================================================
// 1. METABOLISM SWITCHBOARD: 3 Glycolysis Gates vs 4 Gluconeogenesis Bypasses + PDH
// ============================================================================
function MetabolismSwitchboardVisual() {
  const [state, setState] = useState<'fed' | 'fasting'>('fed');
  const fed = state === 'fed';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setState('fed')}
            className={`px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
              fed ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            Fed State (High Insulin)
          </button>
          <button
            type="button"
            onClick={() => setState('fasting')}
            className={`px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
              !fed ? 'bg-[#b85828] text-white border-[#b85828]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            Fasting State (High Glucagon)
          </button>
        </div>
        <span className="font-code font-bold text-[#16333a] bg-white px-2.5 py-1 rounded-md border border-[#dcd5c5]">
          {fed ? 'Glycolysis ON · PDH ON (Dephosphorylated!)' : 'Gluconeogenesis ON · PDH–P OFF (Parked!)'}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 680 236" className="w-full min-w-[560px] h-auto" role="img" aria-label="Glycolysis 3 irreversible gates vs Gluconeogenesis 4 bypasses and PDH switch">
          <defs>
            <marker id="ms-down" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#126d5f" />
            </marker>
            <marker id="ms-up" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#b85828" />
            </marker>
          </defs>

          {/* Left column header: Glycolysis (DOWN) */}
          <rect x="10" y="8" width="218" height="26" rx="7" fill={fed ? '#126d5f' : '#e5dfd0'} />
          <text x="119" y="25" textAnchor="middle" fill={fed ? 'white' : '#50686d'} fontSize="12" fontWeight="700">
            ↓ GLYCOLYSIS (3 One-Way Gates)
          </text>

          {/* Right column header: Gluconeogenesis (UP) */}
          <rect x="244" y="8" width="224" height="26" rx="7" fill={!fed ? '#b85828' : '#e5dfd0'} />
          <text x="356" y="25" textAnchor="middle" fill={!fed ? 'white' : '#50686d'} fontSize="12" fontWeight="700">
            ↑ GLUCONEOGENESIS (4 Bypasses)
          </text>

          {/* Gate 1: Hexokinase <-> G6Pase */}
          <rect x="14" y="44" width="210" height="44" rx="8" fill={fed ? '#ecf4f0' : '#faf7f0'} stroke={fed ? '#126d5f' : '#dcd5c5'} strokeWidth={fed ? 2 : 1.2} />
          <text x="119" y="62" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Step 1: Hexokinase</text>
          <text x="119" y="79" textAnchor="middle" fill="#50686d" fontSize="11">Glucose → G6P (uses 1 ATP)</text>

          <rect x="248" y="44" width="216" height="44" rx="8" fill={!fed ? '#fbf0e1' : '#faf7f0'} stroke={!fed ? '#b85828' : '#dcd5c5'} strokeWidth={!fed ? 2 : 1.2} />
          <text x="356" y="62" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Bypass 4: Glucose 6-phosphatase</text>
          <text x="356" y="79" textAnchor="middle" fill="#50686d" fontSize="11">G6P → Free Glucose (Liver!)</text>

          {/* Gate 2: PFK-1 <-> F1,6-BPase */}
          <rect x="14" y="98" width="210" height="44" rx="8" fill={fed ? '#ecf4f0' : '#faf7f0'} stroke={fed ? '#126d5f' : '#dcd5c5'} strokeWidth={fed ? 2 : 1.2} />
          <text x="119" y="116" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Step 3: PFK-1 (Committed!)</text>
          <text x="119" y="133" textAnchor="middle" fill="#50686d" fontSize="11">F6P → F1,6-BP (uses 1 ATP)</text>

          <rect x="248" y="98" width="216" height="44" rx="8" fill={!fed ? '#fbf0e1' : '#faf7f0'} stroke={!fed ? '#b85828' : '#dcd5c5'} strokeWidth={!fed ? 2 : 1.2} />
          <text x="356" y="116" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Bypass 3: Fructose 1,6-BPase</text>
          <text x="356" y="133" textAnchor="middle" fill="#50686d" fontSize="11">F1,6-BP → F6P</text>

          {/* Gate 3: Pyruvate Kinase <-> PC + PEPCK */}
          <rect x="14" y="152" width="210" height="50" rx="8" fill={fed ? '#ecf4f0' : '#faf7f0'} stroke={fed ? '#126d5f' : '#dcd5c5'} strokeWidth={fed ? 2 : 1.2} />
          <text x="119" y="171" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">Step 10: Pyruvate Kinase</text>
          <text x="119" y="189" textAnchor="middle" fill="#50686d" fontSize="11">PEP → Pyruvate (Makes ATP!)</text>

          <rect x="248" y="152" width="216" height="50" rx="8" fill={!fed ? '#fbf0e1' : '#faf7f0'} stroke={!fed ? '#b85828' : '#dcd5c5'} strokeWidth={!fed ? 2 : 1.2} />
          <text x="356" y="170" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">Bypasses 1 &amp; 2 (2 Enzymes!)</text>
          <text x="356" y="188" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="600">Pyruvate Carboxylase + PEPCK</text>

          {/* Net counts footer */}
          <text x="119" y="222" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">Net: 2 Pyr · 2 ATP · 2 NADH</text>
          <text x="356" y="222" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">Cost: 4 ATP · 2 GTP · 2 NADH</text>

          {/* Far Right: PDH Phosphorylation Switch + TCA 3-1-1-2 */}
          <rect x="484" y="8" width="186" height="122" rx="12" fill={fed ? '#ecf4f0' : '#fbe9e4'} stroke={fed ? '#126d5f' : '#9b3a24'} strokeWidth="2" />
          <text x="577" y="30" textAnchor="middle" fill={fed ? '#126d5f' : '#9b3a24'} fontSize="12.5" fontWeight="700">
            PDH LIGHT SWITCH
          </text>
          <rect x="502" y="42" width="150" height="34" rx="17" fill={fed ? '#126d5f' : '#9b3a24'} />
          <text x="577" y="63" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">
            {fed ? 'PDH (No P) = ON ✓' : 'PDH–P = PARKED ✗'}
          </text>
          <text x="577" y="96" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="600">
            {fed ? 'Insulin → PD Phosphatase' : 'Glucagon → PD Kinase'}
          </text>
          <text x="577" y="114" textAnchor="middle" fill="#50686d" fontSize="11">
            {fed ? 'Burns Pyr → Acetyl-CoA!' : 'Saves Pyr for Glucose!'}
          </text>

          <rect x="484" y="142" width="186" height="84" rx="12" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
          <text x="577" y="164" textAnchor="middle" fill="#2d5986" fontSize="12" fontWeight="700">TCA PER 1 ACETYL-CoA</text>
          <text x="577" y="187" textAnchor="middle" fill="#16333a" fontSize="15" fontWeight="800">3 – 1 – 1 – 2</text>
          <text x="577" y="209" textAnchor="middle" fill="#50686d" fontSize="11">3 NADH · 1 FADH₂ · 1 GTP · 2 CO₂</text>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 2. NUCLEIC ACIDS: 4 DNA FORMS + 6-STEP REPLICATION CONVEYOR
// ============================================================================
function DNAFormsAndReplicationVisual() {
  const [form, setForm] = useState<'B' | 'A' | 'Z' | 'G4'>('B');
  const [step, setStep] = useState(0);

  const FORMS = {
    B: {
      title: 'B-DNA (Normal Cellular Double Helix)',
      hand: 'Right-handed',
      pucker: 'C2′-endo',
      angle: 'All anti',
      note: '~10.5 bp/turn · Classic Watson–Crick pairing in aqueous cells.',
      col: '#126d5f',
    },
    A: {
      title: 'A-DNA (Dehydrated DNA & dsRNA / Hybrids)',
      hand: 'Right-handed (wider & shorter)',
      pucker: 'C3′-endo',
      angle: 'All anti',
      note: 'RNA’s extra 2′-OH sterically forces C3′-endo pucker → RNA duplexes ALWAYS adopt A-form! (2024 Q9)',
      col: '#2d5986',
    },
    Z: {
      title: 'Z-DNA (Alternating GCGC Zig-Zag)',
      hand: 'LEFT-handed!',
      pucker: 'Alternating C2′/C3′',
      angle: 'Purines = syn!',
      note: 'Purines rotate inward over the sugar into syn conformation, twisting the backbone zig-zag left! (2025 Q26)',
      col: '#b85828',
    },
    G4: {
      title: 'G-Quadruplex (Telomeres · Non-Canonical)',
      hand: '4-stranded G-quartet stack',
      pucker: 'Hoogsteen H-bonds!',
      angle: 'Stabilized by K⁺ / Na⁺',
      note: '4 Guanines form a flat square ring via Hoogsteen H-bonds around a central K⁺ cation! (2025 Q25)',
      col: '#6b3fa0',
    },
  };

  const REP_STEPS = [
    { name: '1. Helicase', job: 'Unzips the dsDNA double helix by breaking H-bonds between bases.' },
    { name: '2. SSB', job: 'Single-Strand Binding proteins coat exposed strands so they don’t snap back shut.' },
    { name: '3. Primase', job: 'Lays down a short RNA primer with a free 3′-OH starting hook.' },
    { name: '4. DNA Pol III', job: 'Main 5′→3′ builder — races along synthesizing leading & Okazaki DNA.' },
    { name: '5. DNA Pol I', job: 'Chews out temporary RNA primers and replaces them with real DNA.' },
    { name: '6. DNA Ligase', job: 'Seals the final sugar-phosphate nick to form an unbroken strand!' },
  ];

  const cur = FORMS[form];

  return (
    <div className="space-y-3">
      {/* Part A: 4 DNA Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(['B', 'A', 'Z', 'G4'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setForm(k)}
                className={`px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
                  form === k ? 'text-white' : 'bg-white text-[#16333a] border-[#dcd5c5]'
                }`}
                style={form === k ? { backgroundColor: FORMS[k].col, borderColor: FORMS[k].col } : undefined}
              >
                {k === 'G4' ? 'G-Quadruplex' : `${k}-DNA`}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white border-l-4 p-3 space-y-1.5 text-xs" style={{ borderLeftColor: cur.col }}>
            <div className="font-bold text-sm" style={{ color: cur.col }}>{cur.title}</div>
            <div className="flex flex-wrap gap-2 font-code text-[11px]">
              <span className="px-2 py-0.5 rounded bg-[#faf7f0] border border-[#dcd5c5] text-[#16333a] font-bold">{cur.hand}</span>
              <span className="px-2 py-0.5 rounded bg-[#faf7f0] border border-[#dcd5c5] font-bold" style={{ color: cur.col }}>{cur.pucker}</span>
              <span className="px-2 py-0.5 rounded bg-[#faf7f0] border border-[#dcd5c5] text-[#16333a] font-bold">{cur.angle}</span>
            </div>
            <p className="text-[#50686d] leading-relaxed">{cur.note}</p>
          </div>
        </div>

        {/* Crisp mini SVG silhouette for selected DNA form */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-[#e5dfd0] p-2">
          <svg viewBox="0 0 260 120" className="w-full h-auto" role="img" aria-label={`Visual comparison of ${cur.title}`}>
            {form === 'G4' ? (
              <g>
                {/* 4 Guanines in square + K+ in center */}
                <rect x="52" y="14" width="44" height="28" rx="7" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2" />
                <text x="74" y="33" textAnchor="middle" fill="#6b3fa0" fontSize="13" fontWeight="700">G</text>
                <rect x="164" y="14" width="44" height="28" rx="7" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2" />
                <text x="186" y="33" textAnchor="middle" fill="#6b3fa0" fontSize="13" fontWeight="700">G</text>
                <rect x="52" y="78" width="44" height="28" rx="7" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2" />
                <text x="74" y="97" textAnchor="middle" fill="#6b3fa0" fontSize="13" fontWeight="700">G</text>
                <rect x="164" y="78" width="44" height="28" rx="7" fill="#f3ecfa" stroke="#6b3fa0" strokeWidth="2" />
                <text x="186" y="97" textAnchor="middle" fill="#6b3fa0" fontSize="13" fontWeight="700">G</text>
                {/* Hoogsteen dashed bonds */}
                <line x1="96" y1="28" x2="164" y2="28" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="96" y1="92" x2="164" y2="92" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="74" y1="42" x2="74" y2="78" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="186" y1="42" x2="186" y2="78" stroke="#6b3fa0" strokeWidth="2" strokeDasharray="4 3" />
                {/* Central K+ ion */}
                <circle cx="130" cy="60" r="18" fill="#6b3fa0" />
                <text x="130" y="65" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">K⁺</text>
              </g>
            ) : form === 'Z' ? (
              <g>
                {/* Zig-zag left-handed backbone */}
                <polyline points="26,28 72,56 118,28 164,56 210,28 242,48" fill="none" stroke="#b85828" strokeWidth="3.5" />
                <polyline points="26,88 72,64 118,88 164,64 210,88 242,70" fill="none" stroke="#16333a" strokeWidth="3" strokeDasharray="5 3" />
                <text x="130" y="109" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">Left-Handed Zig-Zag · Purines = syn</text>
              </g>
            ) : form === 'A' ? (
              <g>
                {/* Shorter wider tilted A-DNA */}
                <path d="M 32,26 Q 74,10 116,44 Q 158,78 200,44 Q 220,28 234,34" fill="none" stroke="#2d5986" strokeWidth="3.5" />
                <path d="M 32,88 Q 74,104 116,70 Q 158,36 200,70 Q 220,86 234,80" fill="none" stroke="#126d5f" strokeWidth="3.5" />
                {[66, 94, 146, 174].map((x) => (
                  <line key={x} x1={x} y1="30" x2={x + 12} y2="86" stroke="#2d5986" strokeWidth="2" opacity="0.55" />
                ))}
                <text x="130" y="112" textAnchor="middle" fill="#2d5986" fontSize="11.5" fontWeight="700">Wide &amp; Tilted · C3′-endo (dsRNA)</text>
              </g>
            ) : (
              <g>
                {/* Classic sleek B-DNA */}
                <path d="M 16,36 Q 66,8 116,58 Q 166,104 216,58 Q 234,42 246,42" fill="none" stroke="#126d5f" strokeWidth="3.5" />
                <path d="M 16,80 Q 66,108 116,58 Q 166,12 216,58 Q 234,74 246,74" fill="none" stroke="#2d5986" strokeWidth="3.5" />
                {[50, 74, 152, 176].map((x) => (
                  <line key={x} x1={x} y1="28" x2={x} y2="88" stroke="#50686d" strokeWidth="2" opacity="0.5" />
                ))}
                <text x="130" y="112" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">Classic Watson–Crick · C2′-endo · anti</text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Part B: 6-Step Replication Order Conveyor */}
      <div className="rounded-xl bg-white border border-[#e5dfd0] p-3 space-y-2">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#2d5986]">
          2025 Q20 Exact DNA Replication Enzyme Order — Click Any Step (“He Sees Prime Polishes Polish Lines”)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5 text-xs">
          {REP_STEPS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setStep(i)}
              className={`px-2 py-1.5 rounded-lg font-bold border transition-all cursor-pointer text-center ${
                step === i ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-[#faf7f0] text-[#16333a] border-[#dcd5c5] hover:border-[#2d5986]'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="text-xs text-[#16333a] bg-[#eaf0f7] px-3 py-2 rounded-lg">
          <strong className="text-[#2d5986]">{REP_STEPS[step].name}:</strong> {REP_STEPS[step].job}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. LAB PRACTICALS: INTERACTIVE ELISA LAYER BUILDER + DNA EXTRACTION TUBE
// ============================================================================
function ElisaAndExtractionVisual() {
  const [variant, setVariant] = useState<'direct' | 'indirect' | 'sandwich'>('indirect');
  const [blocked, setBlocked] = useState(true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'direct' as const, label: 'Direct ELISA (1 Ab)' },
            { id: 'indirect' as const, label: 'Indirect ELISA (2° Amplifies!)' },
            { id: 'sandwich' as const, label: 'Sandwich ELISA (Capture Ab)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setVariant(b.id)}
              className={`px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
                variant === b.id ? 'bg-[#126d5f] text-white border-[#126d5f]' : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBlocked((v) => !v)}
          className={`px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
            blocked ? 'bg-[#2d5986] text-white border-[#2d5986]' : 'bg-[#9b3a24] text-white border-[#9b3a24]'
          }`}
        >
          {blocked ? 'BSA Blocking: ON ✓' : 'No Blocking: False Positive! ✗'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* ELISA Well Diagram */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-[#e5dfd0] p-2.5">
          <svg viewBox="0 0 420 226" className="w-full h-auto" role="img" aria-label={`ELISA well diagram showing ${variant} ELISA`}>
            {/* Top TMB Chromogen banner (completely clear above the well stack) */}
            <rect x="55" y="6" width="310" height="22" rx="11" fill="#ecf4f0" stroke="#126d5f" />
            <text x="210" y="21" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">
              Add TMB Chromogen → Enzyme Produces Color!
            </text>

            {/* Plastic Well U-shape */}
            <path d="M 24,38 L 24,194 Q 24,206 36,206 L 384,206 Q 396,206 396,194 L 396,38" fill="#faf7f0" stroke="#16333a" strokeWidth="3" />
            <text x="210" y="221" textAnchor="middle" fill="#50686d" fontSize="11" fontWeight="700">Sticky Polystyrene ELISA Well</text>

            {/* Blocking BSA proteins on bare well walls */}
            {blocked ? (
              <g>
                {[54, 84, 336, 366].map((cx) => (
                  <g key={cx}>
                    <circle cx={cx} cy="194" r="8.5" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.4" />
                    <text x={cx} y="197" textAnchor="middle" fill="#2d5986" fontSize="8" fontWeight="700">BSA</text>
                  </g>
                ))}
                <text x="69" y="177" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">Blocked ✓</text>
              </g>
            ) : (
              <g>
                <circle cx="69" cy="188" r="10.5" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="1.6" />
                <text x="69" y="192" textAnchor="middle" fill="#9b3a24" fontSize="9.5" fontWeight="700">HRP</text>
                <text x="69" y="159" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">Sticks to</text>
                <text x="69" y="171" textAnchor="middle" fill="#9b3a24" fontSize="10" fontWeight="700">bare wall!</text>
              </g>
            )}

            {/* Sandwich Capture Ab at bottom */}
            {variant === 'sandwich' ? (
              <g>
                <path d="M 210,202 L 210,184 M 210,184 L 196,173 M 210,184 L 224,173" stroke="#16333a" strokeWidth="3" fill="none" />
                <text x="234" y="185" fill="#16333a" fontSize="10.5" fontWeight="700">Capture Ab</text>
                <text x="234" y="197" fill="#50686d" fontSize="9.5" fontWeight="600">(Unconjugated)</text>
              </g>
            ) : null}

            {/* Target Antigen */}
            <circle cx="210" cy={variant === 'sandwich' ? 161 : 190} r={variant === 'sandwich' ? 12 : 13} fill="#b85828" />
            <text x="210" y={variant === 'sandwich' ? 165 : 194} textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">Ag</text>

            {/* Primary (1°) Antibody + optional 2° Amplifiers */}
            <g transform={`translate(0, ${variant === 'sandwich' ? -28 : 0})`}>
              <path d="M 210,176 L 210,156 M 210,156 L 194,142 M 210,156 L 226,142" stroke="#126d5f" strokeWidth="3.2" fill="none" />
              <text x="178" y="159" textAnchor="end" fill="#126d5f" fontSize="11" fontWeight="700">1° Ab</text>

              {variant === 'direct' ? (
                <g>
                  <circle cx="210" cy="126" r="13" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                  <text x="210" y="130" textAnchor="middle" fill="#8c5300" fontSize="10" fontWeight="800">HRP</text>
                  <text x="234" y="130" fill="#b85828" fontSize="11" fontWeight="700">1× TMB Color</text>
                </g>
              ) : (
                <g>
                  <path d="M 194,142 L 174,124 M 174,124 L 162,112 M 174,124 L 186,112" stroke="#2d5986" strokeWidth="2.8" fill="none" />
                  <path d="M 226,142 L 246,124 M 246,124 L 234,112 M 246,124 L 258,112" stroke="#2d5986" strokeWidth="2.8" fill="none" />
                  <circle cx="172" cy="96" r="12" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                  <text x="172" y="100" textAnchor="middle" fill="#8c5300" fontSize="9.5" fontWeight="800">HRP</text>
                  <circle cx="248" cy="96" r="12" fill="#f6cf59" stroke="#b85828" strokeWidth="2" className="bioc-pulse" />
                  <text x="248" y="100" textAnchor="middle" fill="#8c5300" fontSize="9.5" fontWeight="800">HRP</text>
                  <text x="268" y="100" fill="#2d5986" fontSize="10.5" fontWeight="700">2° Abs Amplify!</text>
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* Right: DNA Extraction 3-Reagent Tube */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-[#e5dfd0] p-3 flex flex-col justify-between space-y-2 text-xs">
          <div className="font-bold uppercase tracking-wider text-[11px] text-[#126d5f]">
            Lab 1 · DNA Extraction 3-Step Tube
          </div>
          <div className="space-y-1.5">
            <div className="rounded-lg bg-[#fbf0e1] border border-[#e6c7a1] px-2.5 py-2">
              <strong className="text-[#b85828]">1. 1% SDS (Soap):</strong> Dissolves oily cell &amp; nuclear membranes (lysis) + denatures proteins.
            </div>
            <div className="rounded-lg bg-[#eaf0f7] border border-[#c7d8ea] px-2.5 py-2">
              <strong className="text-[#2d5986]">2. Na⁺ (Salt):</strong> Shields the negative PO₄⁻ backbone so DNA stops repelling itself.
            </div>
            <div className="rounded-lg bg-[#ecf4f0] border border-[#b8d8cc] px-2.5 py-2">
              <strong className="text-[#126d5f]">3. Cold Ethanol:</strong> Lowers DNA solubility in water → precipitates white DNA threads!
            </div>
          </div>
          <div className="text-[11px] font-code text-[#50686d]">
            PCR: <strong>95°C</strong> Melt → <strong>55°C</strong> ssDNA Primers → <strong>72°C</strong> Taq
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. AMINO ACID 1-LETTER CODE WALL (20 TILES) + ALPHA HELIX RULER
// ============================================================================
const AA_TILES = [
  { c: 'D', name: 'Asp', group: 'acidic', trick: 'asparDic (D) · −1 at pH 7 · pKa ~3.9', weird: true },
  { c: 'E', name: 'Glu', group: 'acidic', trick: 'glutamEte (E) · −1 at pH 7 · pKa ~4.1 (2025 Q22 pI!)', weird: true },
  { c: 'K', name: 'Lys', group: 'basic', trick: 'K is next to L for Lysine · +1 at pH 7 · pKa ~10.5', weird: true },
  { c: 'R', name: 'Arg', group: 'basic', trick: 'aRginine (R) · +1 at pH 7 · pKa ~12.5 (2021 R190S)', weird: true },
  { c: 'H', name: 'His', group: 'basic', trick: 'Histidine (H) · pKa ~6.0 → 0 at pH 7, +1 at pH 5! (2019 Q39)', weird: false },
  { c: 'N', name: 'Asn', group: 'polar', trick: 'asparagiNe (N) · N-linked glycoprotein site! (2025 Q46)', weird: true },
  { c: 'Q', name: 'Gln', group: 'polar', trick: 'Q-tamine (Q) · Amide of Glu (LO 2.8 Glutamine Synthetase)', weird: true },
  { c: 'S', name: 'Ser', group: 'polar', trick: 'Serine (S) · O-linked OH · D-Serine = brain exception!', weird: false },
  { c: 'T', name: 'Thr', group: 'polar', trick: 'Threonine (T) · O-linked OH · 2 CHIRAL CENTERS! (2023 Q1)', weird: false },
  { c: 'C', name: 'Cys', group: 'polar', trick: 'Cysteine (C) · Forms covalent disulfide (S–S) bridges', weird: false },
  { c: 'Y', name: 'Tyr', group: 'polar', trick: 'tYrosine (Y) · Aromatic OH · Made from Phe (blocked in PKU!)', weird: true },
  { c: 'G', name: 'Gly', group: 'special', trick: 'Glycine (G) · ONLY achiral AA · Max Ramachandran space · Collagen!', weird: false },
  { c: 'P', name: 'Pro', group: 'special', trick: 'Proline (P) · Helix breaker · 10% cis · β-turn Pos 2! (2025 Q30)', weird: false },
  { c: 'A', name: 'Ala', group: 'hydro', trick: 'Alanine (A) · Small hydrophobic methyl', weird: false },
  { c: 'V', name: 'Val', group: 'hydro', trick: 'Valine (V) · Branched hydrophobic core / TM helix', weird: false },
  { c: 'L', name: 'Leu', group: 'hydro', trick: 'Leucine (L) · Classic hydrophobic core / TM helix', weird: false },
  { c: 'I', name: 'Ile', group: 'hydro', trick: 'Isoleucine (I) · 2 CHIRAL CENTERS! (with Thr — 2023 Q1)', weird: false },
  { c: 'M', name: 'Met', group: 'hydro', trick: 'Methionine (M) · Start codon 5′-AUG-3′ (Anticodon 5′-CAU-3′!)', weird: false },
  { c: 'F', name: 'Phe', group: 'hydro', trick: 'Fenylalanine (F) · Accumulates in PKU! (2025 Q31)', weird: true },
  { c: 'W', name: 'Trp', group: 'hydro', trick: 'tWiptophan (W) · Bulky double-ring aromatic (looks like a W!)', weird: true },
];

function AminoAcidCodeWallVisual() {
  const [selected, setSelected] = useState(AA_TILES[1]); // Glu default

  const groupColor = (g: string) => {
    if (g === 'acidic') return { bg: '#fbe9e4', border: '#9b3a24', fg: '#9b3a24' };
    if (g === 'basic') return { bg: '#eaf0f7', border: '#2d5986', fg: '#2d5986' };
    if (g === 'special') return { bg: '#f3ecfa', border: '#6b3fa0', fg: '#6b3fa0' };
    if (g === 'polar') return { bg: '#ecf4f0', border: '#126d5f', fg: '#126d5f' };
    return { bg: '#fbf0e1', border: '#b85828', fg: '#b85828' };
  };

  const curCol = groupColor(selected.group);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
        <div className="flex flex-wrap gap-2">
          <span className="px-2 py-0.5 rounded bg-[#fbe9e4] text-[#9b3a24]">Red = Acidic (−)</span>
          <span className="px-2 py-0.5 rounded bg-[#eaf0f7] text-[#2d5986]">Blue = Basic (+)</span>
          <span className="px-2 py-0.5 rounded bg-[#ecf4f0] text-[#126d5f]">Teal = Polar</span>
          <span className="px-2 py-0.5 rounded bg-[#f3ecfa] text-[#6b3fa0]">Purple = G/P Specials</span>
          <span className="px-2 py-0.5 rounded bg-[#fbf0e1] text-[#b85828]">Amber = Hydrophobic</span>
        </div>
        <span className="text-[#50686d]">★ = 9 tricky 1-letter codes</span>
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {AA_TILES.map((aa) => {
          const st = groupColor(aa.group);
          const active = selected.c === aa.c;
          return (
            <button
              key={aa.c}
              type="button"
              onClick={() => setSelected(aa)}
              className={`relative rounded-lg p-1.5 text-center border transition-all cursor-pointer ${
                active ? 'ring-2 ring-[#16333a] scale-105' : 'hover:scale-105'
              }`}
              style={{ backgroundColor: st.bg, borderColor: st.border }}
            >
              {aa.weird ? (
                <span className="absolute -top-1 -right-1 text-[10px] leading-none" style={{ color: st.fg }}>★</span>
              ) : null}
              <div className="font-code text-base font-extrabold leading-tight" style={{ color: st.fg }}>{aa.c}</div>
              <div className="text-[10px] font-semibold text-[#16333a]">{aa.name}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-white border-l-4 px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2" style={{ borderLeftColor: curCol.border }}>
        <div>
          <span className="font-code font-extrabold text-sm mr-2" style={{ color: curCol.fg }}>{selected.c} ({selected.name})</span>
          <span className="text-[#16333a] font-medium">{selected.trick}</span>
        </div>
        <span className="font-code text-[11px] font-bold text-[#6b3fa0] bg-[#f3ecfa] px-2.5 py-1 rounded-md">
          α-Helix: 3.6 res · 1.5 Å · 5.4 Å · n−4 (3₁₀ = n−3!)
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 5. CARBOHYDRATES: REDUCING vs NON-REDUCING RING LOCK VISUALIZER
// ============================================================================
function CarbLockVisual() {
  const [sugar, setSugar] = useState<'maltose' | 'lactose' | 'sucrose' | 'trehalose'>('trehalose');

  const INFO = {
    maltose: {
      name: 'Maltose',
      link: 'Glc α(1 → 4) Glc',
      reducing: true,
      leftC: 'C1 (Locked)',
      rightC: 'C1 FREE! Can open → Aldehyde',
      why: 'Right glucose still has a free hemiacetal C1 → pops open into –CHO → REDUCING sugar ✓',
    },
    lactose: {
      name: 'Lactose',
      link: 'Gal β(1 → 4) Glc',
      reducing: true,
      leftC: 'C1 (Locked)',
      rightC: 'C1 FREE! Can open → Aldehyde',
      why: 'Glucose ring on the right still has an unlocked C1 → pops open → REDUCING sugar ✓',
    },
    sucrose: {
      name: 'Sucrose',
      link: 'Glc α(1 ↔ 2)β Fru',
      reducing: false,
      leftC: 'C1 LOCKED!',
      rightC: 'C2 LOCKED!',
      why: 'BOTH anomeric carbons (Glc C1 & Fru C2) are welded head-to-head → neither ring can open → NON-REDUCING ✗',
    },
    trehalose: {
      name: 'Trehalose (2025 Q36 & 2024 Q24!)',
      link: 'Glc α(1 ↔ 1)α Glc',
      reducing: false,
      leftC: 'C1 LOCKED!',
      rightC: 'C1 LOCKED!',
      why: 'BOTH glucose anomeric C1 carbons are welded head-to-head (1↔1) → ZERO free anomeric carbons → NON-REDUCING ✗',
    },
  };

  const cur = INFO[sugar];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(['maltose', 'lactose', 'sucrose', 'trehalose'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSugar(k)}
              className={`px-3 py-1.5 rounded-lg font-bold border capitalize transition-colors cursor-pointer ${
                sugar === k
                  ? INFO[k].reducing
                    ? 'bg-[#126d5f] text-white border-[#126d5f]'
                    : 'bg-[#9b3a24] text-white border-[#9b3a24]'
                  : 'bg-white text-[#16333a] border-[#dcd5c5]'
              }`}
            >
              {k === 'trehalose' ? 'Trehalose ★' : k}
            </button>
          ))}
        </div>
        <span
          className={`font-code font-bold px-2.5 py-1 rounded-md border ${
            cur.reducing ? 'bg-[#ecf4f0] text-[#126d5f] border-[#b8d8cc]' : 'bg-[#fbe9e4] text-[#9b3a24] border-[#e4b6a7]'
          }`}
        >
          {cur.reducing ? 'REDUCING SUGAR ✓' : 'NON-REDUCING (LOCKED!) ✗'}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 640 132" className="w-full min-w-[500px] h-auto" role="img" aria-label={`Reducing vs non-reducing test for ${cur.name}`}>
          {/* Left Sugar Ring */}
          <polygon points="90,34 156,34 182,66 156,98 90,98 64,66" fill="#edf5ef" stroke="#3f6e4a" strokeWidth="2.4" />
          <text x="123" y="64" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="700">
            {sugar === 'lactose' ? 'Galactose' : 'Glucose'}
          </text>
          <text x="123" y="82" textAnchor="middle" fill="#50686d" fontSize="11">Ring 1</text>

          {/* Left Anomeric Lock */}
          <circle cx="182" cy="66" r="14" fill="#9b3a24" />
          <text x="182" y="70" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C1</text>

          {/* Glycosidic Bridge */}
          <line x1="196" y1="66" x2="292" y2="66" stroke="#16333a" strokeWidth="2.8" />
          <rect x="210" y="49" width="68" height="34" rx="17" fill="#fffefa" stroke="#16333a" strokeWidth="2" />
          <text x="244" y="70" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="800">–O–</text>
          <text x="244" y="34" textAnchor="middle" fill="#3f6e4a" fontSize="12" fontWeight="700">{cur.link}</text>

          {/* Right Sugar Ring */}
          <polygon points="326,34 392,34 418,66 392,98 326,98 300,66" fill="#edf5ef" stroke="#3f6e4a" strokeWidth="2.4" />
          <text x="359" y="64" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="700">
            {sugar === 'sucrose' ? 'Fructose' : 'Glucose'}
          </text>
          <text x="359" y="82" textAnchor="middle" fill="#50686d" fontSize="11">Ring 2</text>

          {/* Right Ring Link Carbon + Rightmost Anomeric Test */}
          {cur.reducing ? (
            <>
              <circle cx="300" cy="66" r="13" fill="#50686d" />
              <text x="300" y="70" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C4</text>
              <circle cx="418" cy="66" r="15" fill="#126d5f" className="bioc-pulse" />
              <text x="418" y="70" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">C1</text>
              <line x1="435" y1="66" x2="472" y2="66" stroke="#126d5f" strokeWidth="2.6" className="bioc-flow" />
              <rect x="476" y="42" width="154" height="48" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
              <text x="553" y="62" textAnchor="middle" fill="#126d5f" fontSize="12" fontWeight="700">FREE Anomeric C1!</text>
              <text x="553" y="79" textAnchor="middle" fill="#16333a" fontSize="11">Opens → Aldehyde (–CHO)</text>
            </>
          ) : (
            <>
              <circle cx="300" cy="66" r="14" fill="#9b3a24" />
              <text x="300" y="70" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">
                {sugar === 'sucrose' ? 'C2' : 'C1'}
              </text>
              <rect x="448" y="42" width="182" height="48" rx="10" fill="#fbe9e4" stroke="#9b3a24" strokeWidth="2" />
              <text x="539" y="62" textAnchor="middle" fill="#9b3a24" fontSize="12" fontWeight="700">BOTH Anomeric Cs LOCKED!</text>
              <text x="539" y="79" textAnchor="middle" fill="#16333a" fontSize="11">Ring CANNOT open → No –CHO</text>
            </>
          )}

          <text x="320" y="122" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="600">
            {cur.why}
          </text>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 6. LIPIDS: ESSENTIAL FATTY ACID DELTA & OMEGA CARBON TRACER
// ============================================================================
const FA_DATA = [
  {
    id: 'la',
    name: 'Linoleic (LA · Essential!)',
    formula: '18:2 (Δ⁹,¹²)',
    omega: 'ω-6',
    carbons: 18,
    bonds: [9, 12],
    essential: true,
    note: 'Has double bond at C12 (past human C9 limit!) → MUST eat in diet! (2025 Q39, 2023 Q28, 2022 Q17)',
  },
  {
    id: 'ala',
    name: 'α-Linolenic (ALA · Essential!)',
    formula: '18:3 (Δ⁹,¹²,¹⁵)',
    omega: 'ω-3',
    carbons: 18,
    bonds: [9, 12, 15],
    essential: true,
    note: 'Three +3-spaced cis bonds (9, 12, 15); 18 − 15 = ω-3! (2025 Q39 & Q40)',
  },
  {
    id: 'aa',
    name: 'Arachidonic (20:4)',
    formula: '20:4 (Δ⁵,⁸,¹¹,¹⁴)',
    omega: 'ω-6',
    carbons: 20,
    bonds: [5, 8, 11, 14],
    essential: false,
    note: 'Precursor to prostaglandins/eicosanoids (made from LA). Watch spelling vs. Arachidic! (2024 Q17, 2023 Q29)',
  },
  {
    id: 'arachidic',
    name: 'Arachidic (20:0 TRAP!)',
    formula: '20:0 (Saturated!)',
    omega: 'No C=C',
    carbons: 20,
    bonds: [],
    essential: false,
    note: 'SPELLING TRAP (2024 Q17)! ZERO double bonds — completely saturated, NOT essential and NOT Arachidonic!',
  },
  {
    id: 'epa',
    name: 'EPA (20:5 · ω-3)',
    formula: '20:5 (Δ⁵,⁸,¹¹,¹⁴,¹⁷)',
    omega: 'ω-3',
    carbons: 20,
    bonds: [5, 8, 11, 14, 17],
    essential: false,
    note: 'Five +3-spaced double bonds starting at Δ⁵ (20 − 17 = ω-3)! (2024 Q18)',
  },
];

function FattyAcidCounterVisual() {
  const [idx, setIdx] = useState(0);
  const fa = FA_DATA[idx];
  const stepX = 28;
  const startX = 56;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {FA_DATA.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
              idx === i
                ? item.id === 'arachidic'
                  ? 'bg-[#9b3a24] text-white border-[#9b3a24]'
                  : 'bg-[#126d5f] text-white border-[#126d5f]'
                : 'bg-white text-[#16333a] border-[#dcd5c5]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 650 124" className="w-full min-w-[540px] h-auto" role="img" aria-label={`Carbon chain delta double bond map for ${fa.name}`}>
          {/* Human C9 desaturase limit vertical line */}
          <line x1={startX + 8.5 * stepX} y1="14" x2={startX + 8.5 * stepX} y2="96" stroke="#9b3a24" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x={startX + 8.5 * stepX + 6} y="24" fill="#9b3a24" fontSize="10.5" fontWeight="700">
            C9 Human Limit → (Can’t add C=C past here!)
          </text>

          {/* Carbon chain segments */}
          {Array.from({ length: fa.carbons - 1 }, (_, i) => {
            const cNum = i + 1;
            const x1 = startX + i * stepX;
            const y1 = i % 2 === 0 ? 54 : 74;
            const x2 = startX + (i + 1) * stepX;
            const y2 = (i + 1) % 2 === 0 ? 54 : 74;
            const isDouble = fa.bonds.includes(cNum);
            return (
              <g key={cNum}>
                {isDouble ? (
                  <>
                    <line x1={x1} y1={y1 - 3} x2={x2} y2={y2 - 3} stroke="#b85828" strokeWidth="2.8" />
                    <line x1={x1} y1={y1 + 3} x2={x2} y2={y2 + 3} stroke="#b85828" strokeWidth="2.8" />
                    <text x={(x1 + x2) / 2} y="42" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="800">
                      Δ{cNum}
                    </text>
                  </>
                ) : (
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#16333a" strokeWidth="2.2" />
                )}
              </g>
            );
          })}

          {/* Carbon dots */}
          {Array.from({ length: fa.carbons }, (_, i) => {
            const cNum = i + 1;
            const cx = startX + i * stepX;
            const cy = i % 2 === 0 ? 54 : 74;
            const highlight = cNum === 1 || cNum === fa.carbons || fa.bonds.includes(cNum);
            return (
              <g key={cNum}>
                <circle cx={cx} cy={cy} r={cNum === 1 ? 8 : 5} fill={cNum === 1 ? '#2d5986' : highlight ? '#b85828' : '#16333a'} />
                {cNum === 1 || cNum === 9 || cNum === fa.carbons || fa.bonds.includes(cNum) ? (
                  <text x={cx} y="96" textAnchor="middle" fill={cNum === 1 ? '#2d5986' : '#50686d'} fontSize="10" fontWeight="700">
                    {cNum === 1 ? 'C1' : cNum === fa.carbons ? `C${cNum}` : cNum}
                  </text>
                ) : null}
              </g>
            );
          })}

          <text x="26" y="58" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="800">COOH</text>
          <text x={startX + (fa.carbons - 1) * stepX + 26} y="78" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="800">
            ω1
          </text>
          <text x="325" y="116" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">
            {fa.formula}  ·  Family: {fa.omega}
          </text>
        </svg>
      </div>

      <div className="rounded-lg bg-white border border-[#e5dfd0] px-3 py-2 text-xs text-[#16333a]">
        <strong className="text-[#9b3a24]">{fa.name}:</strong> {fa.note}
      </div>
    </div>
  );
}

export function MemoryHotspotVisual({ hotspotId }: { hotspotId: MemoryHotspotId }) {
  switch (hotspotId) {
    case 'metabolism':
      return <MetabolismSwitchboardVisual />;
    case 'nucleic':
      return <DNAFormsAndReplicationVisual />;
    case 'labs':
      return <ElisaAndExtractionVisual />;
    case 'proteins':
      return <AminoAcidCodeWallVisual />;
    case 'carbs':
      return <CarbLockVisual />;
    case 'lipids-buffers':
      return <FattyAcidCounterVisual />;
    default:
      return null;
  }
}
