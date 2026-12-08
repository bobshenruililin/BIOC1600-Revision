'use client';

import type { ReactNode } from 'react';
import type { FigureId } from '@/types/atlas';

export function renderExtraFigure(id: FigureId): ReactNode | null {
  switch (id) {
    case 'tm-helix-aa-2023':
      return (
        <svg viewBox="0 0 460 128" className="w-full h-auto" role="img" aria-label="Four amino acid side chains I through IV">
          {[
            { num: 'I', name: 'Aspartate', side: '–CH₂–COO⁻', tag: 'Charged (−)', bg: '#fbe9e4', stroke: '#b85828' },
            { num: 'II', name: 'Proline', side: 'Cyclic ring on N', tag: 'Rigid kink', bg: '#f5f2ea', stroke: '#50686d' },
            { num: 'III', name: 'Leucine', side: '–CH₂–CH(CH₃)₂', tag: 'Nonpolar', bg: '#ecf4f0', stroke: '#126d5f' },
            { num: 'IV', name: 'Arginine', side: '–(CH₂)₃–Guan⁺', tag: 'Charged (+)', bg: '#eaf0f7', stroke: '#2d5986' },
          ].map((aa, i) => (
            <g key={aa.num} transform={`translate(${8 + i * 112},12)`}>
              <rect x="0" y="0" width="104" height="104" rx="8" fill={aa.bg} stroke={aa.stroke} strokeWidth="1.6" />
              <text x="12" y="20" fill="#16333a" fontSize="12" fontWeight="700">{aa.num}</text>
              <text x="52" y="42" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">{aa.name}</text>
              <text x="52" y="64" textAnchor="middle" fill="#2c464c" fontSize="9" fontWeight="600">{aa.side}</text>
              <text x="52" y="88" textAnchor="middle" fill={aa.stroke} fontSize="9" fontWeight="700">{aa.tag}</text>
            </g>
          ))}
        </svg>
      );

    case 'fructose-epimer-2023':
      return (
        <svg viewBox="0 0 480 165" className="w-full h-auto" role="img" aria-label="D-Fructose Fischer projection compared with options A through D">
          {[
            { lbl: 'D-Fru', top: 'C2=O', sides: ['L', 'R', 'R'] as ('L' | 'R')[], highlight: true },
            { lbl: 'A', top: 'C2=O', sides: ['R', 'L', 'L'] as ('L' | 'R')[] },
            { lbl: 'B', top: 'C1=O', sides: ['R', 'L', 'R', 'R'] as ('L' | 'R')[] },
            { lbl: 'C', top: 'C2=O', sides: ['R', 'R', 'R'] as ('L' | 'R')[] },
            { lbl: 'D', top: 'C2=O', sides: ['R', 'L', 'R'] as ('L' | 'R')[] },
          ].map((cfg, idx) => {
            const ox = 8 + idx * 94;
            return (
              <g key={cfg.lbl} transform={`translate(${ox},10)`}>
                <rect
                  x="0"
                  y="0"
                  width="86"
                  height="144"
                  rx="8"
                  fill={cfg.highlight ? '#ecf4f0' : '#fffefa'}
                  stroke={cfg.highlight ? '#126d5f' : '#dcd5c5'}
                  strokeWidth={cfg.highlight ? 2 : 1.5}
                />
                <text x="43" y="18" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">{cfg.lbl}</text>
                <text x="43" y="33" textAnchor="middle" fill="#b85828" fontSize="8.5" fontWeight="700">{cfg.top}</text>
                <line x1="43" y1="38" x2="43" y2="122" stroke="#16333a" strokeWidth="1.8" />
                {cfg.sides.map((s, si) => {
                  const step = cfg.sides.length === 4 ? 21 : 25;
                  const y = 52 + si * step;
                  return (
                    <g key={si}>
                      <line x1="27" y1={y} x2="59" y2={y} stroke="#16333a" strokeWidth="1.5" />
                      <text x={s === 'L' ? 16 : 70} y={y + 3} textAnchor="middle" fill="#126d5f" fontSize="8.5" fontWeight="700">OH</text>
                    </g>
                  );
                })}
                <text x="43" y="136" textAnchor="middle" fill="#50686d" fontSize="8">CH₂OH</text>
              </g>
            );
          })}
        </svg>
      );

    case 'non-reducing-2022-2023':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="Structures A Glucose, B Fructose, C Maltose, D Trehalose">
          {[
            { lbl: 'A: D-Glucose', sub: '6-ring monosaccharide', two: false, locked: false },
            { lbl: 'B: D-Fructose', sub: '5-ring monosaccharide', two: false, locked: false },
            { lbl: 'C: Maltose', sub: 'α(1→4) disaccharide', two: true, locked: false },
            { lbl: 'D: Trehalose', sub: 'α(1↔1)α disaccharide', two: true, locked: true },
          ].map((item, i) => (
            <g key={item.lbl} transform={`translate(${8 + i * 112},12)`}>
              <rect x="0" y="0" width="104" height="106" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.6" />
              <text x="52" y="20" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">{item.lbl}</text>
              {item.two ? (
                <g>
                  <polygon points="18,54 27,42 42,42 50,54 42,66 27,66" fill="#ecf4f0" stroke="#16333a" strokeWidth="1.6" />
                  <polygon points="56,54 64,42 79,42 88,54 79,66 64,66" fill="#ecf4f0" stroke="#16333a" strokeWidth="1.6" />
                  <text x="53" y="57" textAnchor="middle" fill="#b85828" fontSize="9" fontWeight="700">O</text>
                  <text x="52" y="80" textAnchor="middle" fill="#50686d" fontSize="8" fontWeight="600">
                    {item.locked ? 'C1–O–C1' : 'C1–O–C4'}
                  </text>
                </g>
              ) : (
                <g>
                  {i === 0 ? (
                    <polygon points="34,54 44,40 62,40 72,54 62,68 44,68" fill="#ecf4f0" stroke="#16333a" strokeWidth="1.8" />
                  ) : (
                    <polygon points="52,38 72,52 64,68 40,68 32,52" fill="#fbf0e1" stroke="#16333a" strokeWidth="1.8" />
                  )}
                  <text x="52" y="80" textAnchor="middle" fill="#50686d" fontSize="8" fontWeight="600">Free anomeric OH</text>
                </g>
              )}
              <text x="52" y="96" textAnchor="middle" fill="#2d5986" fontSize="8" fontWeight="600">{item.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'metabolic-pool-2023':
      return (
        <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Metabolic pool diagram with labels A, B, C, and D">
          {/* Top row */}
          <rect x="18" y="14" width="90" height="30" rx="6" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
          <text x="63" y="33" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Label A</text>
          <rect x="185" y="14" width="90" height="30" rx="6" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
          <text x="230" y="33" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">Fats</text>
          <rect x="352" y="14" width="90" height="30" rx="6" fill="#f5f2ea" stroke="#50686d" strokeWidth="1.6" />
          <text x="397" y="33" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">Proteins</text>

          {/* Second row */}
          <line x1="63" y1="44" x2="63" y2="62" stroke="#16333a" strokeWidth="1.8" />
          <rect x="14" y="62" width="98" height="26" rx="6" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.4" />
          <text x="63" y="79" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="600">Sugars → Glycolysis</text>

          <line x1="210" y1="44" x2="178" y2="62" stroke="#16333a" strokeWidth="1.8" />
          <line x1="250" y1="44" x2="275" y2="62" stroke="#16333a" strokeWidth="1.8" />
          <rect x="132" y="62" width="76" height="26" rx="6" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.4" />
          <text x="170" y="79" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="600">Glycerol</text>
          <rect x="228" y="62" width="92" height="26" rx="6" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.8" />
          <text x="274" y="79" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">Label B</text>

          <line x1="397" y1="44" x2="397" y2="62" stroke="#16333a" strokeWidth="1.8" />
          <rect x="348" y="62" width="98" height="26" rx="6" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.4" />
          <text x="397" y="79" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="600">Amino acids</text>

          {/* Converge to C */}
          <line x1="63" y1="88" x2="172" y2="112" stroke="#16333a" strokeWidth="1.8" />
          <line x1="274" y1="88" x2="228" y2="112" stroke="#16333a" strokeWidth="1.8" />
          <line x1="397" y1="88" x2="256" y2="118" stroke="#16333a" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="150" y="106" width="104" height="28" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="202" y="124" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">Label C (Hub)</text>

          {/* Krebs -> ETC -> D */}
          <line x1="202" y1="134" x2="202" y2="146" stroke="#16333a" strokeWidth="1.8" />
          <rect x="108" y="146" width="188" height="24" rx="6" fill="#16333a" />
          <text x="202" y="162" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">Krebs Cycle → ETC → Output [Label D]</text>
        </svg>
      );

    case 'l-alpha-aa-2022':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="Four amino acid candidates A through D for L-alpha-amino acid identification">
          {[
            { l: 'A', top: 'Cα (peak)', line1: 'NH₂ wedge · COOH right', line2: 'R = –CH₃ (down)', sub: 'Check D vs L!' },
            { l: 'B', top: '3-carbon chain', line1: 'H₂N–CH₂–CH₂–COOH', line2: 'NH₂ on Cβ', sub: 'β-amino acid' },
            { l: 'C', top: '4-carbon chain', line1: 'H₂N–(CH₂)₃–COOH', line2: 'NH₂ on Cγ', sub: 'γ-amino acid' },
            { l: 'D', top: 'Cα (valley)', line1: 'NH₂ wedge down · COOH right', line2: 'R = –CH₂COOH (up-left)', sub: 'Check D vs L!' },
          ].map((o, i) => (
            <g key={o.l} transform={`translate(${8 + i * 112},12)`}>
              <rect x="0" y="0" width="104" height="108" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="12" y="20" fill="#16333a" fontSize="12" fontWeight="700">{o.l}</text>
              <text x="58" y="20" textAnchor="middle" fill="#b85828" fontSize="8.5" fontWeight="700">{o.top}</text>
              <text x="52" y="48" textAnchor="middle" fill="#16333a" fontSize="8" fontWeight="700">{o.line1}</text>
              <text x="52" y="68" textAnchor="middle" fill="#126d5f" fontSize="8" fontWeight="600">{o.line2}</text>
              <text x="52" y="92" textAnchor="middle" fill="#50686d" fontSize="8.5" fontWeight="600">{o.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'glu-peptide-2022':
      return (
        <svg viewBox="0 0 380 175" className="w-full h-auto" role="img" aria-label="Glutamic acid structure with labeled atoms A, B, C, and D">
          {/* Top α-group */}
          <text x="98" y="44" fill="#2d5986" fontSize="12" fontWeight="700">H₂N</text>
          <text x="98" y="60" fill="#b85828" fontSize="11" fontWeight="700">(B)</text>
          <line x1="126" y1="42" x2="168" y2="56" stroke="#16333a" strokeWidth="2.4" strokeDasharray="3 2" />
          <circle cx="174" cy="58" r="5" fill="#16333a" />
          <text x="186" y="72" fill="#b85828" fontSize="11" fontWeight="700">(C) Cα</text>
          <line x1="174" y1="58" x2="232" y2="38" stroke="#16333a" strokeWidth="2.4" />
          <circle cx="236" cy="37" r="5" fill="#126d5f" />
          <text x="246" y="26" fill="#126d5f" fontSize="11" fontWeight="700">(D) α-C=O</text>
          <line x1="236" y1="37" x2="236" y2="12" stroke="#16333a" strokeWidth="2" />
          <text x="232" y="11" fill="#b85828" fontSize="11" fontWeight="700">O</text>
          <line x1="236" y1="37" x2="274" y2="52" stroke="#16333a" strokeWidth="2.2" />
          <text x="278" y="56" fill="#b85828" fontSize="12" fontWeight="700">OH</text>
          {/* Side chain down */}
          <polyline points="174,58 174,94 146,112 146,142" fill="none" stroke="#16333a" strokeWidth="2.4" />
          <circle cx="146" cy="144" r="5" fill="#2d5986" />
          <text x="160" y="148" fill="#2d5986" fontSize="11" fontWeight="700">(A) γ-carboxyl C</text>
          <line x1="146" y1="144" x2="112" y2="156" stroke="#16333a" strokeWidth="2" />
          <text x="86" y="162" fill="#b85828" fontSize="11" fontWeight="700">HO</text>
          <line x1="146" y1="144" x2="146" y2="168" stroke="#16333a" strokeWidth="2" />
          <text x="139" y="174" fill="#b85828" fontSize="10" fontWeight="700">=O</text>
        </svg>
      );

    case 'ester-bond-2022':
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Phosphatidic acid showing boxed regions A, B, C, and D">
          {/* Glycerol backbone */}
          <line x1="48" y1="34" x2="48" y2="122" stroke="#16333a" strokeWidth="2.5" />
          <text x="28" y="38" fill="#16333a" fontSize="11" fontWeight="700">C1</text>
          <text x="28" y="80" fill="#16333a" fontSize="11" fontWeight="700">C2</text>
          <text x="28" y="124" fill="#16333a" fontSize="11" fontWeight="700">C3</text>
          {/* C1 ester + saturated tail */}
          <line x1="48" y1="34" x2="136" y2="34" stroke="#16333a" strokeWidth="2" />
          <rect x="66" y="14" width="66" height="34" rx="4" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
          <text x="99" y="35" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">–O–C(=O)–</text>
          <text x="99" y="10" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">Box C</text>
          <polyline points="136,34 156,26 176,34 196,26 216,34 236,26 256,34 276,26 296,34 316,26 336,34 356,26 376,34" fill="none" stroke="#16333a" strokeWidth="2" />
          <text x="412" y="38" fill="#50686d" fontSize="9.5" fontWeight="600">Saturated C18</text>
          {/* C2 carbonyl box D + unsaturated cis C=C box B */}
          <line x1="48" y1="76" x2="136" y2="76" stroke="#16333a" strokeWidth="2" />
          <text x="72" y="80" fill="#16333a" fontSize="10.5" fontWeight="700">–O–</text>
          <rect x="96" y="58" width="38" height="32" rx="4" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
          <text x="115" y="78" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">C=O</text>
          <text x="115" y="102" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">Box D</text>
          <polyline points="136,76 160,68 184,76 208,68 232,76 256,76" fill="none" stroke="#16333a" strokeWidth="2" />
          <rect x="254" y="64" width="42" height="24" rx="4" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="275" y="80" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">C=C</text>
          <text x="275" y="102" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Box B</text>
          <polyline points="296,76 322,94 344,104 366,120 388,132" fill="none" stroke="#16333a" strokeWidth="2" />
          {/* C3 phosphoester box A */}
          <line x1="48" y1="122" x2="152" y2="122" stroke="#16333a" strokeWidth="2" />
          <rect x="66" y="108" width="54" height="28" rx="4" fill="#fbe9e4" stroke="#b85828" strokeWidth="1.8" />
          <text x="93" y="126" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">–O–P–</text>
          <text x="93" y="149" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">Box A</text>
          <text x="164" y="126" fill="#50686d" fontSize="10" fontWeight="600">PO₃²⁻</text>
        </svg>
      );

    case 'maltose-chiral-2022':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-auto" role="img" aria-label="Maltose disaccharide composed of two glucopyranose rings">
          {/* Left ring */}
          <polygon points="48,74 74,44 134,44 160,74 134,104 74,104" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.2" />
          <circle cx="134" cy="44" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="134" y="48" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          <line x1="74" y1="44" x2="74" y2="20" stroke="#16333a" strokeWidth="1.8" />
          <text x="74" y="15" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">CH₂OH</text>
          <text x="104" y="78" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Ring 1 (6-ring)</text>
          {/* Glycosidic O */}
          <polyline points="160,74 198,96 236,74" fill="none" stroke="#b85828" strokeWidth="2.2" />
          <circle cx="198" cy="96" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="198" y="100" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          {/* Right ring */}
          <polygon points="236,74 262,44 322,44 348,74 322,104 262,104" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.2" />
          <circle cx="322" cy="44" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="322" y="48" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          <line x1="262" y1="44" x2="262" y2="20" stroke="#16333a" strokeWidth="1.8" />
          <text x="262" y="15" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">CH₂OH</text>
          <text x="292" y="78" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Ring 2 (6-ring)</text>
          <text x="210" y="130" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="600">
            α-D-Glucopyranosyl-(1→4)-D-glucopyranose (Maltose)
          </text>
        </svg>
      );

    case 'glucose-epimer-2022':
      return (
        <svg viewBox="0 0 480 165" className="w-full h-auto" role="img" aria-label="D-Glucose Fischer projection compared with options A through D">
          {[
            { lbl: 'D-Glc', sides: ['R', 'L', 'R', 'R'] as ('L' | 'R')[], highlight: true },
            { lbl: 'A', sides: ['L', 'L', 'R', 'R'] as ('L' | 'R')[] },
            { lbl: 'B', sides: ['R', 'R', 'L', 'R'] as ('L' | 'R')[] },
            { lbl: 'C', sides: ['L', 'R', 'L', 'R'] as ('L' | 'R')[] },
            { lbl: 'D', sides: ['R', 'L', 'L', 'R'] as ('L' | 'R')[] },
          ].map((cfg, idx) => {
            const ox = 8 + idx * 94;
            return (
              <g key={cfg.lbl} transform={`translate(${ox},10)`}>
                <rect
                  x="0"
                  y="0"
                  width="86"
                  height="144"
                  rx="8"
                  fill={cfg.highlight ? '#ecf4f0' : '#fffefa'}
                  stroke={cfg.highlight ? '#126d5f' : '#dcd5c5'}
                  strokeWidth={cfg.highlight ? 2 : 1.5}
                />
                <text x="43" y="17" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">{cfg.lbl}</text>
                <text x="43" y="31" textAnchor="middle" fill="#b85828" fontSize="8.5" fontWeight="700">CHO</text>
                <line x1="43" y1="36" x2="43" y2="124" stroke="#16333a" strokeWidth="1.8" />
                {cfg.sides.map((s, si) => {
                  const y = 48 + si * 22;
                  return (
                    <g key={si}>
                      <line x1="27" y1={y} x2="59" y2={y} stroke="#16333a" strokeWidth="1.5" />
                      <text x={s === 'L' ? 16 : 70} y={y + 3} textAnchor="middle" fill="#126d5f" fontSize="8.5" fontWeight="700">OH</text>
                    </g>
                  );
                })}
                <text x="43" y="137" textAnchor="middle" fill="#50686d" fontSize="8">CH₂OH</text>
              </g>
            );
          })}
        </svg>
      );

    case 'metabolic-pool-2022':
      return (
        <svg viewBox="0 0 460 170" className="w-full h-auto" role="img" aria-label="Cellular metabolic pool showing Substrates A, B, C, and D">
          <rect x="20" y="10" width="90" height="24" rx="6" fill="#fbe9e4" stroke="#b85828" strokeWidth="1.6" />
          <text x="65" y="26" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">Proteins</text>
          <rect x="175" y="10" width="110" height="24" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
          <text x="230" y="26" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">Carbohydrates</text>
          <rect x="350" y="10" width="90" height="24" rx="6" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.6" />
          <text x="395" y="26" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">Fats</text>

          {/* A, B, C, D */}
          <line x1="65" y1="34" x2="65" y2="52" stroke="#16333a" strokeWidth="1.6" />
          <rect x="28" y="52" width="74" height="24" rx="6" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
          <text x="65" y="68" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Sub. A</text>

          <line x1="230" y1="34" x2="230" y2="52" stroke="#16333a" strokeWidth="1.6" />
          <rect x="193" y="52" width="74" height="24" rx="6" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
          <text x="230" y="68" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Sub. B</text>

          <line x1="380" y1="34" x2="345" y2="52" stroke="#16333a" strokeWidth="1.6" />
          <line x1="410" y1="34" x2="418" y2="52" stroke="#16333a" strokeWidth="1.6" />
          <rect x="306" y="52" width="66" height="24" rx="6" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
          <text x="339" y="68" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Sub. C</text>
          <rect x="384" y="52" width="66" height="24" rx="6" fill="#fffefa" stroke="#16333a" strokeWidth="1.8" />
          <text x="417" y="68" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Sub. D</text>

          {/* Pathways */}
          <line x1="230" y1="76" x2="230" y2="94" stroke="#16333a" strokeWidth="1.6" />
          <polyline points="339,76 339,106 285,106" fill="none" stroke="#126d5f" strokeWidth="1.8" />
          <rect x="175" y="94" width="110" height="24" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
          <text x="230" y="110" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Glycolysis → Pyr</text>

          <line x1="230" y1="118" x2="230" y2="138" stroke="#16333a" strokeWidth="1.6" />
          <polyline points="417,76 417,150 285,150" fill="none" stroke="#2d5986" strokeWidth="1.8" />
          <polyline points="65,76 65,150 175,150" fill="none" stroke="#b85828" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="175" y="138" width="110" height="24" rx="6" fill="#16333a" />
          <text x="230" y="154" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">Acetyl-CoA → TCA</text>
        </svg>
      );

    case 'alpha-aa-2021':
      return (
        <svg viewBox="0 0 460 124" className="w-full h-auto" role="img" aria-label="Four candidate amino acid structures A through D">
          {[
            { l: 'A', formula: 'H₂N–(CH₂)₃–CH(NH₂)–CO₂H', note: 'NH₂ attached to C2 (Cα)' },
            { l: 'B', formula: 'H₂N–CH₂–CH₂–CO₂H', note: 'NH₂ attached to C3 (Cβ)' },
            { l: 'C', formula: 'H₂N–CH₂–CH₂–CH₂–CO₂H', note: 'NH₂ attached to C4 (Cγ)' },
            { l: 'D', formula: 'iBu–CH(NH₂)–CH(OH)–CO₂H', note: 'OH on C2, NH₂ on C3' },
          ].map((o, i) => (
            <g key={o.l} transform={`translate(${8 + (i % 2) * 226},${10 + Math.floor(i / 2) * 56})`}>
              <rect x="0" y="0" width="218" height="48" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="12" y="20" fill="#16333a" fontSize="12" fontWeight="700">{o.l}</text>
              <text x="32" y="20" fill="#126d5f" fontSize="9.5" fontWeight="700">{o.formula}</text>
              <text x="32" y="38" fill="#50686d" fontSize="8.5">{o.note}</text>
            </g>
          ))}
        </svg>
      );

    case 'dipeptide-2021':
      return (
        <svg viewBox="0 0 450 165" className="w-full h-auto" role="img" aria-label="Leu-Ala dipeptide X-Y with numbered backbone bonds 1 through 4">
          {/* Backbone */}
          <text x="26" y="104" fill="#2d5986" fontSize="12" fontWeight="700">H₂N</text>
          <line x1="56" y1="98" x2="100" y2="76" stroke="#16333a" strokeWidth="2.4" />
          {/* Cα(X) with WEDGE Leu side chain up */}
          <polygon points="100,76 94,42 106,42" fill="#16333a" />
          <line x1="100" y1="42" x2="84" y2="26" stroke="#16333a" strokeWidth="2" />
          <line x1="100" y1="42" x2="116" y2="26" stroke="#16333a" strokeWidth="2" />
          <text x="100" y="18" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">iBu (wedge, H dash)</text>
          {/* Bond 1: Cα(X) - C'(X) */}
          <line x1="100" y1="76" x2="162" y2="100" stroke="#16333a" strokeWidth="2.6" />
          <circle cx="131" cy="88" r="10" fill="#16333a" />
          <text x="131" y="92" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">1</text>
          {/* C=O down */}
          <line x1="159" y1="100" x2="159" y2="128" stroke="#16333a" strokeWidth="2" />
          <line x1="165" y1="100" x2="165" y2="128" stroke="#16333a" strokeWidth="2" />
          <text x="162" y="142" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">O</text>
          {/* Bond 2: C'(X) - N(Y) */}
          <line x1="162" y1="100" x2="226" y2="74" stroke="#b85828" strokeWidth="2.8" />
          <circle cx="194" cy="87" r="10" fill="#b85828" />
          <text x="194" y="91" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">2</text>
          <text x="234" y="76" fill="#2d5986" fontSize="12" fontWeight="700">NH</text>
          {/* Bond 3: N(Y) - Cα(Y) */}
          <line x1="254" y1="74" x2="306" y2="100" stroke="#126d5f" strokeWidth="2.6" />
          <circle cx="280" cy="87" r="10" fill="#126d5f" />
          <text x="280" y="91" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">3</text>
          {/* Cα(Y) with DASH CH3 down */}
          <line x1="306" y1="100" x2="306" y2="130" stroke="#16333a" strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="306" y="144" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">CH₃ (dash, H wedge)</text>
          {/* Bond 4: Cα(Y) - C'(Y) */}
          <line x1="306" y1="100" x2="366" y2="74" stroke="#16333a" strokeWidth="2.6" />
          <circle cx="336" cy="87" r="10" fill="#2d5986" />
          <text x="336" y="91" textAnchor="middle" fill="white" fontSize="10" fontWeight="700">4</text>
          <line x1="363" y1="74" x2="363" y2="46" stroke="#16333a" strokeWidth="2" />
          <line x1="369" y1="74" x2="369" y2="46" stroke="#16333a" strokeWidth="2" />
          <text x="366" y="40" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">O</text>
          <line x1="366" y1="74" x2="404" y2="92" stroke="#16333a" strokeWidth="2.4" />
          <text x="410" y="98" fill="#b85828" fontSize="12" fontWeight="700">OH</text>
          {/* Residue labels */}
          <text x="108" y="158" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">Amino acid X (Leu)</text>
          <text x="306" y="158" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">Amino acid Y (Ala)</text>
        </svg>
      );

    case 'ssdna-hairpin-2021':
      return (
        <svg viewBox="0 0 460 128" className="w-full h-auto" role="img" aria-label="Four intra-strand ssDNA folding patterns A through D">
          {/* A */}
          <g transform="translate(10,12)">
            <rect x="0" y="0" width="102" height="104" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
            <text x="12" y="18" fill="#16333a" fontSize="11" fontWeight="700">A</text>
            <ellipse cx="52" cy="54" rx="28" ry="24" fill="none" stroke="#16333a" strokeWidth="1.8" />
            <line x1="36" y1="26" x2="68" y2="26" stroke="#b85828" strokeWidth="1.6" />
            <line x1="36" y1="82" x2="68" y2="82" stroke="#b85828" strokeWidth="1.6" />
            <text x="51" y="98" textAnchor="middle" fill="#50686d" fontSize="8">Parallel top/bot</text>
          </g>
          {/* B */}
          <g transform="translate(122,12)">
            <rect x="0" y="0" width="102" height="104" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
            <text x="12" y="18" fill="#16333a" fontSize="11" fontWeight="700">B</text>
            <circle cx="52" cy="56" r="26" fill="none" stroke="#16333a" strokeWidth="1.8" />
            <line x1="36" y1="26" x2="68" y2="26" stroke="#b85828" strokeWidth="1.6" />
            <text x="51" y="98" textAnchor="middle" fill="#50686d" fontSize="8">Parallel overlap</text>
          </g>
          {/* C: Antiparallel hairpins */}
          <g transform="translate(234,12)">
            <rect x="0" y="0" width="102" height="104" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
            <text x="12" y="18" fill="#16333a" fontSize="11" fontWeight="700">C</text>
            <path d="M 22,82 L 22,52 A 9,9 0 1,1 40,52 L 40,78 L 60,78 L 60,40 A 12,12 0 1,1 84,40 L 84,82" fill="none" stroke="#126d5f" strokeWidth="2.2" />
            {[56, 64, 72].map((y) => <line key={`l${y}`} x1="24" y1={y} x2="38" y2={y} stroke="#126d5f" strokeWidth="1.3" />)}
            {[46, 54, 62, 70].map((y) => <line key={`r${y}`} x1="62" y1={y} x2="82" y2={y} stroke="#126d5f" strokeWidth="1.3" />)}
            <text x="51" y="98" textAnchor="middle" fill="#126d5f" fontSize="8" fontWeight="700">Stem-loop hairpins</text>
          </g>
          {/* D */}
          <g transform="translate(346,12)">
            <rect x="0" y="0" width="102" height="104" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
            <text x="12" y="18" fill="#16333a" fontSize="11" fontWeight="700">D</text>
            <path d="M 22,80 L 22,34 L 82,34 L 82,80 M 34,80 L 34,46 L 70,46 L 70,80" fill="none" stroke="#16333a" strokeWidth="1.8" />
            <text x="51" y="98" textAnchor="middle" fill="#50686d" fontSize="8">Open arch pair</text>
          </g>
        </svg>
      );

    case 'sucrose-chiral-2021':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-auto" role="img" aria-label="Sucrose disaccharide: glucose pyranose linked to fructose furanose">
          {/* Glucose 6-ring */}
          <polygon points="56,74 82,44 142,44 168,74 142,104 82,104" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.2" />
          <circle cx="142" cy="44" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="142" y="48" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          <text x="82" y="34" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">CH₂OH</text>
          <text x="112" y="78" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">Glucose (6-ring)</text>
          {/* Glycosidic O */}
          <polyline points="168,74 202,94 236,74" fill="none" stroke="#b85828" strokeWidth="2.2" />
          <circle cx="202" cy="94" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="202" y="98" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          {/* Fructose 5-ring */}
          <polygon points="292,38 348,68 328,108 256,108 236,68" fill="#fbf0e1" stroke="#16333a" strokeWidth="2.2" />
          <circle cx="292" cy="38" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
          <text x="292" y="42" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
          <text x="234" y="46" textAnchor="middle" fill="#50686d" fontSize="8.5" fontWeight="700">CH₂OH</text>
          <text x="358" y="46" textAnchor="middle" fill="#50686d" fontSize="8.5" fontWeight="700">CH₂OH</text>
          <text x="292" y="84" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Fructose (5-ring)</text>
          <text x="210" y="130" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="600">
            Sucrose: α-D-Glucopyranosyl-(1↔2)-β-D-fructofuranoside
          </text>
        </svg>
      );

    case 'galactopyranose-2021':
    case 'galactofuranose-2020': {
      const isFuranose = id === 'galactofuranose-2020';
      return (
        <svg viewBox="0 0 420 155" className="w-full h-auto" role="img" aria-label={`D-Galactose Fischer to ${isFuranose ? 'furanose' : 'pyranose'} cyclization`}>
          {/* Left Fischer */}
          <g transform="translate(36,12)">
            <text x="48" y="14" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">C1 (CHO)</text>
            <line x1="48" y1="20" x2="48" y2="118" stroke="#16333a" strokeWidth="2" />
            {[
              { c: '2', s: 'R' },
              { c: '3', s: 'L' },
              { c: '4', s: 'L' },
              { c: '5', s: 'R' },
            ].map((row, idx) => {
              const y = 36 + idx * 22;
              return (
                <g key={row.c}>
                  <line x1="24" y1={y} x2="72" y2={y} stroke="#16333a" strokeWidth="1.6" />
                  <text x="53" y={y - 3} fill="#50686d" fontSize="8" fontWeight="700">C{row.c}</text>
                  <text x={row.s === 'L' ? 12 : 84} y={y + 3} textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">OH</text>
                </g>
              );
            })}
            <text x="48" y="132" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">C6 (CH₂OH)</text>
          </g>
          {/* Arrow */}
          <line x1="158" y1="78" x2="210" y2="78" stroke="#16333a" strokeWidth="2.4" />
          <polygon points="208,72 220,78 208,84" fill="#16333a" />
          {/* Right Haworth */}
          {isFuranose ? (
            <g transform="translate(250,24)">
              <polygon points="62,16 116,52 96,98 28,98 8,52" fill="#fbf0e1" stroke="#16333a" strokeWidth="2.2" />
              <circle cx="62" cy="16" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
              <text x="62" y="20" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
              <text x="128" y="42" fill="#126d5f" fontSize="9.5" fontWeight="700">OH (C1)</text>
              <text x="-8" y="88" textAnchor="middle" fill="#2d5986" fontSize="8.5" fontWeight="700">C5–C6 tail</text>
              <text x="62" y="120" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">5-membered Furanose</text>
            </g>
          ) : (
            <g transform="translate(242,24)">
              <polygon points="18,56 46,24 108,24 136,56 108,88 46,88" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.2" />
              <circle cx="108" cy="24" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
              <text x="108" y="28" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
              <line x1="46" y1="24" x2="46" y2="4" stroke="#16333a" strokeWidth="1.8" />
              <text x="46" y="0" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">C6 CH₂OH</text>
              <text x="77" y="114" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">6-membered Pyranose</text>
            </g>
          )}
        </svg>
      );
    }

    case 'arabinofuranose-2021':
    case 'arabinopyranose-2020': {
      const isFuranose = id === 'arabinofuranose-2021';
      return (
        <svg viewBox="0 0 420 155" className="w-full h-auto" role="img" aria-label={`D-Arabinose Fischer and ${isFuranose ? 'furanose' : 'pyranose'} Haworth projection`}>
          {/* Left Fischer: D-Arabinose (C2 L, C3 R, C4 R) */}
          <g transform="translate(38,14)">
            <text x="46" y="14" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">CHO (C1)</text>
            <line x1="46" y1="20" x2="46" y2="108" stroke="#16333a" strokeWidth="2" />
            {[
              { c: '2', s: 'L' },
              { c: '3', s: 'R' },
              { c: '4', s: 'R' },
            ].map((row, idx) => {
              const y = 40 + idx * 24;
              return (
                <g key={row.c}>
                  <line x1="22" y1={y} x2="70" y2={y} stroke="#16333a" strokeWidth="1.6" />
                  <text x={row.s === 'L' ? 10 : 82} y={y + 3} textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">OH</text>
                </g>
              );
            })}
            <text x="46" y="124" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">CH₂OH (C5)</text>
          </g>
          {/* Right Haworth */}
          {isFuranose ? (
            <g transform="translate(220,24)">
              <polygon points="72,18 128,54 106,98 38,98 16,54" fill="#fbf0e1" stroke="#16333a" strokeWidth="2.2" />
              <circle cx="72" cy="18" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
              <text x="72" y="22" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
              {/* C4 CH2OH UP */}
              <line x1="16" y1="54" x2="16" y2="22" stroke="#2d5986" strokeWidth="2.2" />
              <text x="16" y="16" textAnchor="middle" fill="#2d5986" fontSize="9.5" fontWeight="700">CH₂OH (UP)</text>
              {/* C1 OH DOWN */}
              <line x1="128" y1="54" x2="128" y2="86" stroke="#b85828" strokeWidth="2.4" />
              <text x="150" y="99" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">C1–OH (DOWN)</text>
              <text x="72" y="122" textAnchor="middle" fill="#50686d" fontSize="9">5-membered Furanose</text>
            </g>
          ) : (
            <g transform="translate(220,24)">
              <polygon points="18,62 46,28 106,28 134,62 106,96 46,96" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.2" />
              <circle cx="106" cy="28" r="10" fill="#fffefa" stroke="#b85828" strokeWidth="1.8" />
              <text x="106" y="32" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O</text>
              {/* C1 OH UP */}
              <line x1="134" y1="62" x2="134" y2="28" stroke="#b85828" strokeWidth="2.4" />
              <text x="134" y="20" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">C1–OH (UP)</text>
              {/* C2 OH UP, C3 OH DOWN, C4 OH DOWN */}
              <line x1="106" y1="96" x2="106" y2="70" stroke="#126d5f" strokeWidth="1.8" />
              <text x="90" y="68" fill="#126d5f" fontSize="8.5" fontWeight="700">OH</text>
              <line x1="46" y1="96" x2="46" y2="114" stroke="#126d5f" strokeWidth="1.8" />
              <text x="46" y="125" textAnchor="middle" fill="#126d5f" fontSize="8.5" fontWeight="700">OH</text>
              <line x1="18" y1="62" x2="18" y2="88" stroke="#126d5f" strokeWidth="1.8" />
              <text x="18" y="100" textAnchor="middle" fill="#126d5f" fontSize="8.5" fontWeight="700">OH</text>
              <text x="108" y="122" textAnchor="middle" fill="#50686d" fontSize="9">6-ring Pyranose</text>
            </g>
          )}
        </svg>
      );
    }

    case 'beta-ox-c20-2021':
      return (
        <svg viewBox="0 0 460 110" className="w-full h-auto" role="img" aria-label="20-carbon saturated fatty acid arachidic acid C20:0">
          <text x="20" y="62" fill="#b85828" fontSize="12" fontWeight="700">HO</text>
          <line x1="42" y1="56" x2="58" y2="44" stroke="#16333a" strokeWidth="2.2" />
          <line x1="55" y1="44" x2="55" y2="20" stroke="#16333a" strokeWidth="2" />
          <line x1="61" y1="44" x2="61" y2="20" stroke="#16333a" strokeWidth="2" />
          <text x="58" y="16" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
          {/* 19 zig-zag segments from C1(58,44) to C20(419,60) */}
          <polyline
            points="58,44 77,60 96,44 115,60 134,44 153,60 172,44 191,60 210,44 229,60 248,44 267,60 286,44 305,60 324,44 343,60 362,44 381,60 400,44 419,60"
            fill="none"
            stroke="#16333a"
            strokeWidth="2.2"
          />
          <text x="424" y="64" fill="#126d5f" fontSize="11" fontWeight="700">CH₃</text>
          <text x="58" y="82" textAnchor="middle" fill="#b85828" fontSize="9" fontWeight="700">C1</text>
          <text x="229" y="82" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="700">20-Carbon Saturated Chain (10 peaks + 10 valleys)</text>
          <text x="419" y="82" textAnchor="middle" fill="#126d5f" fontSize="9" fontWeight="700">C20</text>
        </svg>
      );

    case 'omega9-pufa-2021':
      return (
        <svg viewBox="0 0 440 135" className="w-full h-auto" role="img" aria-label="Polyunsaturated omega-9 fatty acid with 3 cis double bonds">
          {/* Methyl tail left to right: ω1..ω9 */}
          <polyline points="26,98 48,84 70,98 92,84 114,98 136,84 158,98 180,84 202,98" fill="none" stroke="#16333a" strokeWidth="2.2" />
          <text x="26" y="116" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">ω1 (CH₃)</text>
          <text x="114" y="118" textAnchor="middle" fill="#50686d" fontSize="9">← 8 single bonds to ω9 →</text>
          {/* 3 cis double bonds curling up-left to COOH */}
          <line x1="202" y1="98" x2="232" y2="82" stroke="#b85828" strokeWidth="2.6" />
          <line x1="204" y1="92" x2="229" y2="79" stroke="#b85828" strokeWidth="1.8" />
          <line x1="232" y1="82" x2="254" y2="62" stroke="#16333a" strokeWidth="2" />
          <line x1="254" y1="62" x2="254" y2="34" stroke="#b85828" strokeWidth="2.6" />
          <line x1="248" y1="60" x2="248" y2="36" stroke="#b85828" strokeWidth="1.8" />
          <line x1="254" y1="34" x2="282" y2="20" stroke="#16333a" strokeWidth="2" />
          <line x1="282" y1="20" x2="314" y2="20" stroke="#b85828" strokeWidth="2.6" />
          <line x1="285" y1="25" x2="311" y2="25" stroke="#b85828" strokeWidth="1.8" />
          <polyline points="314,20 340,36 364,22" fill="none" stroke="#16333a" strokeWidth="2.2" />
          <text x="370" y="26" fill="#2d5986" fontSize="12" fontWeight="700">COOH</text>
          <text x="202" y="114" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">ω9=ω10</text>
          <text x="345" y="72" textAnchor="middle" fill="#b85828" fontSize="9.5" fontWeight="700">3 cis C=C bonds</text>
        </svg>
      );

    case 'l-aa-2020':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="Four 3D amino acid structures A through D">
          {[
            { l: 'A', name: 'Valley Cα', cooh: 'COOH up-RIGHT', r: 'R up-LEFT', nh: 'NH₂ WEDGE down (H dash)' },
            { l: 'B', name: 'DOPA', cooh: 'COOH up-RIGHT', r: 'Catechol up-LEFT', nh: 'NH₂ DASH down (H wedge)' },
            { l: 'C', name: 'Glutamate', cooh: 'COOH up-LEFT', r: 'Side chain up-RIGHT', nh: 'NH₂ WEDGE down (H dash)' },
            { l: 'D', name: 'GABA', cooh: 'H₂N–(CH₂)₃–COOH', r: 'γ-amino acid', nh: 'No chiral center' },
          ].map((o, i) => (
            <g key={o.l} transform={`translate(${8 + i * 112},12)`}>
              <rect x="0" y="0" width="104" height="108" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="10" y="20" fill="#16333a" fontSize="12" fontWeight="700">{o.l}</text>
              <text x="58" y="20" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">{o.name}</text>
              <text x="52" y="46" textAnchor="middle" fill="#b85828" fontSize="8" fontWeight="700">{o.cooh}</text>
              <text x="52" y="66" textAnchor="middle" fill="#2d5986" fontSize="8" fontWeight="600">{o.r}</text>
              <text x="52" y="90" textAnchor="middle" fill="#126d5f" fontSize="7.5" fontWeight="700">{o.nh}</text>
            </g>
          ))}
        </svg>
      );

    case 'enantiomers-2020':
      return (
        <svg viewBox="0 0 460 128" className="w-full h-auto" role="img" aria-label="Four pairs of stereoisomers A through D">
          {[
            { l: 'A', title: 'Isoleucine pair 1', left: 'Cβ-Me WEDGE · Cα-NH₂ WEDGE', right: 'Cβ-Me DASH · Cα-NH₂ WEDGE' },
            { l: 'B', title: 'Glucose pair', left: 'α-D-Glucopyranose (C1 down)', right: 'β-D-Glucopyranose (C1 up)' },
            { l: 'C', title: 'Isoleucine pair 2', left: 'Cβ-Me DASH · Cα-NH₂ WEDGE', right: 'Cβ-Me WEDGE · Cα-NH₂ DASH' },
            { l: 'D', title: '3-Hexene pair', left: 'trans-3-Hexene', right: 'cis-3-Hexene' },
          ].map((o, i) => (
            <g key={o.l} transform={`translate(${8 + (i % 2) * 226},${10 + Math.floor(i / 2) * 58})`}>
              <rect x="0" y="0" width="218" height="50" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="12" y="18" fill="#16333a" fontSize="11.5" fontWeight="700">{o.l} · {o.title}</text>
              <text x="12" y="33" fill="#2d5986" fontSize="8" fontWeight="600">1) {o.left}</text>
              <text x="12" y="45" fill="#b85828" fontSize="8" fontWeight="600">2) {o.right}</text>
            </g>
          ))}
        </svg>
      );

    case 'helix-hbond-2020':
      return (
        <svg viewBox="0 0 460 115" className="w-full h-auto" role="img" aria-label="8-residue polypeptide backbone with carbonyl oxygens A, B, C, and D">
          <line x1="20" y1="62" x2="440" y2="62" stroke="#16333a" strokeWidth="2.4" />
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const x = 36 + (n - 1) * 54;
            const markMap: Record<number, string> = { 2: 'A', 4: 'B', 6: 'C', 8: 'D' };
            const m = markMap[n];
            return (
              <g key={n}>
                <circle cx={x} cy={62} r="5" fill={n === 6 ? '#126d5f' : '#16333a'} />
                <text x={x} y={84} textAnchor="middle" fill={n === 6 ? '#126d5f' : '#50686d'} fontSize="9.5" fontWeight="700">
                  R{n}
                </text>
                {m ? (
                  <g>
                    <line x1={x + 12} y1={62} x2={x + 12} y2={38} stroke="#b85828" strokeWidth="2" />
                    <text x={x + 12} y={32} textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">O ({m})</text>
                  </g>
                ) : null}
              </g>
            );
          })}
          <text x="230" y="106" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">
            Target: Amide N–H of Residue 6 · Marked carbonyls: A (Res 2), B (Res 4), C (Res 6), D (Res 8)
          </text>
        </svg>
      );

    case 'ramachandran-2020':
      return (
        <svg viewBox="0 0 460 165" className="w-full h-auto" role="img" aria-label="Peptide backbone bonds 1, 2, 3 alongside Ramachandran plot">
          {/* Left: peptide bonds 1, 2, 3 */}
          <g transform="translate(12,24)">
            <text x="108" y="12" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Backbone Bonds</text>
            <polyline points="12,68 42,50 86,68 130,50 174,68 206,50" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <text x="12" y="84" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">NH</text>
            <text x="42" y="42" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="700">Cα(CH₃)</text>
            <text x="86" y="84" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">C=O</text>
            <text x="130" y="42" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">NH</text>
            <text x="174" y="84" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="700">Cα</text>
            <circle cx="27" cy="59" r="9" fill="#126d5f" />
            <text x="27" y="63" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">1</text>
            <circle cx="64" cy="59" r="9" fill="#2d5986" />
            <text x="64" y="63" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">2</text>
            <circle cx="108" cy="59" r="9" fill="#b85828" />
            <text x="108" y="63" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="700">3</text>
            <text x="108" y="114" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="600">
              1 = N–Cα (φ) · 2 = Cα–C′ (ψ) · 3 = C′–N (ω)
            </text>
          </g>
          {/* Right: Ramachandran plot */}
          <g transform="translate(268,14)">
            <rect x="20" y="10" width="128" height="120" fill="#fffefa" stroke="#16333a" strokeWidth="1.6" />
            <line x1="84" y1="10" x2="84" y2="130" stroke="#dcd5c5" strokeWidth="1.4" />
            <line x1="20" y1="70" x2="148" y2="70" stroke="#dcd5c5" strokeWidth="1.4" />
            {/* Allowed islands */}
            <rect x="26" y="16" width="44" height="36" rx="8" fill="#d9ece5" stroke="#126d5f" strokeWidth="1.4" />
            <text x="48" y="38" textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">β-sheet</text>
            <rect x="44" y="76" width="32" height="22" rx="8" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.4" />
            <text x="60" y="91" textAnchor="middle" fill="#b85828" fontSize="9" fontWeight="700">α_R</text>
            <rect x="96" y="42" width="16" height="20" rx="5" fill="#eaf0f7" stroke="#2d5986" strokeWidth="1.2" />
            <text x="104" y="55" textAnchor="middle" fill="#2d5986" fontSize="8" fontWeight="700">α_L</text>
            <text x="84" y="144" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">−180 ← φ → +180</text>
            <text x="10" y="74" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700" transform="rotate(-90 10 74)">ψ</text>
          </g>
        </svg>
      );

    case 'trna-anticodon-2020':
      return (
        <svg viewBox="0 0 380 150" className="w-full h-auto" role="img" aria-label="Charged tRNA cloverleaf with 5-prime end leading to anticodon 5-prime AUG 3-prime">
          {/* Cloverleaf outline */}
          <path d="M 164,28 L 164,54 L 128,54 A 14,14 0 1,0 128,82 L 164,82 L 164,114 A 24,20 0 1,0 212,114 L 212,82 L 248,82 A 14,14 0 1,0 248,54 L 212,54 L 212,24" fill="#faf7f0" stroke="#16333a" strokeWidth="2.2" />
          <text x="150" y="34" fill="#b85828" fontSize="11.5" fontWeight="700">5′</text>
          <circle cx="212" cy="18" r="14" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="212" y="22" textAnchor="middle" fill="#126d5f" fontSize="10" fontWeight="700">aa1</text>
          <text x="234" y="34" fill="#50686d" fontSize="10" fontWeight="700">3′</text>
          {/* Anticodon loop */}
          <text x="188" y="144" textAnchor="middle" fill="#b85828" fontSize="12" fontWeight="700">5′ — A  U  G — 3′</text>
          <text x="64" y="72" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="600">Trace 5′ down left</text>
          <text x="64" y="85" textAnchor="middle" fill="#50686d" fontSize="9.5" fontWeight="600">to anticodon loop</text>
        </svg>
      );

    case 'hexapeptide-2019':
      return (
        <svg viewBox="0 0 460 124" className="w-full h-auto" role="img" aria-label="Capped hexapeptide Acetyl-Asp-Asp-Met-Asn-Arg-Arg-NH2">
          <rect x="8" y="46" width="54" height="28" rx="6" fill="#f5f2ea" stroke="#50686d" strokeWidth="1.4" />
          <text x="35" y="64" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">Ac cap</text>
          {[
            { n: 1, r: '–CH₂COOH', up: true },
            { n: 2, r: '–CH₂COOH', up: false },
            { n: 3, r: '–(CH₂)₂SCH₃', up: true },
            { n: 4, r: '–CH₂CONH₂', up: false },
            { n: 5, r: '–(CH₂)₃Guan', up: true },
            { n: 6, r: '–(CH₂)₃Guan', up: false },
          ].map((res, i) => {
            const x = 92 + i * 54;
            return (
              <g key={res.n}>
                <line x1={x - 30} y1={60} x2={x - 16} y2={60} stroke="#16333a" strokeWidth="2" />
                <rect x={x - 16} y="46" width="38" height="28" rx="6" fill="#ecf4f0" stroke="#126d5f" strokeWidth="1.6" />
                <text x={x + 3} y="64" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="700">Cα{res.n}</text>
                <line x1={x + 3} y1={res.up ? 46 : 74} x2={x + 3} y2={res.up ? 28 : 94} stroke="#b85828" strokeWidth="1.8" />
                <text x={x + 3} y={res.up ? 20 : 108} textAnchor="middle" fill="#b85828" fontSize="8" fontWeight="700">{res.r}</text>
              </g>
            );
          })}
          <line x1="384" y1="60" x2="400" y2="60" stroke="#16333a" strokeWidth="2" />
          <rect x="400" y="46" width="52" height="28" rx="6" fill="#f5f2ea" stroke="#50686d" strokeWidth="1.4" />
          <text x="426" y="64" textAnchor="middle" fill="#50686d" fontSize="9" fontWeight="700">–NH₂</text>
        </svg>
      );

    case 'hypoxanthine-2019':
      return (
        <svg viewBox="0 0 430 135" className="w-full h-auto" role="img" aria-label="Deamination of Adenine to Hypoxanthine">
          {/* Adenine */}
          <g transform="translate(24,20)">
            <polygon points="56,30 88,48 88,82 56,100 24,82 24,48" fill="#ecf4f0" stroke="#16333a" strokeWidth="2" />
            <polygon points="24,48 4,65 24,82" fill="#ecf4f0" stroke="#16333a" strokeWidth="1.8" />
            <line x1="56" y1="30" x2="56" y2="10" stroke="#16333a" strokeWidth="2" />
            <text x="56" y="6" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">NH₂ (donor)</text>
            <text x="98" y="52" fill="#2d5986" fontSize="10.5" fontWeight="700">N1 (acc.)</text>
            <text x="56" y="114" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Adenine</text>
          </g>
          {/* Arrow */}
          <line x1="176" y1="74" x2="240" y2="74" stroke="#b85828" strokeWidth="2.4" />
          <polygon points="238,68 250,74 238,80" fill="#b85828" />
          <text x="210" y="64" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Deamination</text>
          {/* Hypoxanthine */}
          <g transform="translate(274,20)">
            <polygon points="56,30 88,48 88,82 56,100 24,82 24,48" fill="#fbf0e1" stroke="#16333a" strokeWidth="2" />
            <polygon points="24,48 4,65 24,82" fill="#fbf0e1" stroke="#16333a" strokeWidth="1.8" />
            <line x1="53" y1="30" x2="53" y2="10" stroke="#b85828" strokeWidth="2" />
            <line x1="59" y1="30" x2="59" y2="10" stroke="#b85828" strokeWidth="2" />
            <text x="56" y="6" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O (acceptor)</text>
            <text x="98" y="52" fill="#b85828" fontSize="10.5" fontWeight="700">N1–H (don.)</text>
            <text x="56" y="114" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">Hypoxanthine</text>
          </g>
        </svg>
      );

    case 'cocaine':
      return (
        <svg viewBox="0 0 420 145" className="w-full h-auto" role="img" aria-label="Skeletal structure of Cocaine">
          <g transform="translate(24,18)">
            <text x="10" y="60" fill="#16333a" fontSize="11" fontWeight="700">H₃C–</text>
            <text x="44" y="60" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            {/* Tropane bicyclic core */}
            <polygon points="48,74 78,56 122,56 150,74 128,98 72,98" fill="none" stroke="#16333a" strokeWidth="2.2" />
            <polyline points="55,62 78,56" fill="none" stroke="#16333a" strokeWidth="2" />
            <polyline points="55,62 122,56" fill="none" stroke="#16333a" strokeWidth="2" />
            {/* Top methyl ester */}
            <line x1="122" y1="56" x2="148" y2="26" stroke="#16333a" strokeWidth="2" />
            <text x="148" y="18" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">C(=O)–O–CH₃</text>
            {/* Right benzoate */}
            <line x1="150" y1="74" x2="184" y2="74" stroke="#16333a" strokeWidth="2" />
            <text x="190" y="78" fill="#b85828" fontSize="11" fontWeight="700">O</text>
            <line x1="204" y1="74" x2="234" y2="74" stroke="#16333a" strokeWidth="2" />
            <line x1="234" y1="74" x2="234" y2="100" stroke="#16333a" strokeWidth="2" />
            <text x="234" y="114" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">=O</text>
            <line x1="234" y1="74" x2="266" y2="56" stroke="#16333a" strokeWidth="2" />
            <polygon points="266,56 298,38 330,56 330,92 298,110 266,92" fill="none" stroke="#16333a" strokeWidth="2.2" />
            <line x1="274" y1="60" x2="298" y2="46" stroke="#16333a" strokeWidth="1.8" />
            <line x1="322" y1="60" x2="322" y2="88" stroke="#16333a" strokeWidth="1.8" />
            <line x1="274" y1="88" x2="298" y2="102" stroke="#16333a" strokeWidth="1.8" />
          </g>
        </svg>
      );

    case 'paternity-gel-2019':
      return (
        <svg viewBox="0 0 420 170" className="w-full h-auto" role="img" aria-label="Two-locus STR paternity gel with Child, Mother, and males F1 through F4">
          <rect x="20" y="24" width="380" height="132" rx="6" fill="#1c2a30" />
          {/* Locus divider */}
          <line x1="28" y1="90" x2="392" y2="90" stroke="#50686d" strokeWidth="1" strokeDasharray="4 3" />
          <text x="386" y="40" textAnchor="end" fill="#9fb8be" fontSize="8.5" fontWeight="700">Locus 1</text>
          <text x="386" y="106" textAnchor="end" fill="#9fb8be" fontSize="8.5" fontWeight="700">Locus 2</text>
          {[
            { l: 'C', x: 58, b: [36, 56, 114, 138] },
            { l: 'M', x: 118, b: [46, 56, 76, 138] },
            { l: 'F1', x: 178, b: [46, 56, 114, 126] },
            { l: 'F2', x: 238, b: [36, 56, 126, 138] },
            { l: 'F3', x: 298, b: [36, 46, 114, 138] },
            { l: 'F4', x: 358, b: [36, 46, 72, 138] },
          ].map((ln) => (
            <g key={ln.l}>
              <text x={ln.x} y="16" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">{ln.l}</text>
              {ln.b.map((y, idx) => (
                <rect key={idx} x={ln.x - 16} y={y} width="32" height="5" rx="2" fill="#7be3cf" />
              ))}
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}
