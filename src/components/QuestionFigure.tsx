'use client';

import type { FigureId } from '@/types/atlas';
import { renderExtraFigure } from './QuestionFigureExtra';

export function QuestionFigure({ figureId }: { figureId: FigureId }) {
  return (
    <div className="my-3 rounded-xl border border-[#dcd5c5] bg-[#faf7f0] p-3.5 overflow-x-auto">
      <div className="text-[10px] font-bold uppercase tracking-wider text-[#50686d] mb-2">
        Exam Figure Reconstruction (Clean Vector Diagram)
      </div>
      <div className="max-w-[520px] mx-auto">
        {renderSvg(figureId)}
      </div>
    </div>
  );
}

function renderSvg(id: FigureId) {
  switch (id) {
    case 'tramadol':
      return (
        <svg viewBox="0 0 380 195" className="w-full h-auto" role="img" aria-label="Skeletal structure of Tramadol">
          <g transform="translate(72,12)">
            <polygon points="75,16 105,33 105,67 75,84 45,67 45,33" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="75" y1="22" x2="99" y2="36" stroke="#16333a" strokeWidth="1.9" />
            <line x1="99" y1="64" x2="75" y2="78" stroke="#16333a" strokeWidth="1.9" />
            <line x1="51" y1="64" x2="51" y2="36" stroke="#16333a" strokeWidth="1.9" />
            <line x1="105" y1="33" x2="132" y2="18" stroke="#16333a" strokeWidth="2.2" />
            <text x="137" y="22" fill="#b85828" fontSize="13" fontWeight="700">O</text>
            <line x1="150" y1="20" x2="174" y2="31" stroke="#16333a" strokeWidth="2.2" />
            <text x="177" y="36" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
            <line x1="75" y1="84" x2="75" y2="110" stroke="#16333a" strokeWidth="2.4" />
            <polygon points="75,110 105,127 105,161 75,178 45,161 45,127" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="75" y1="110" x2="48" y2="95" stroke="#16333a" strokeWidth="3.2" />
            <text x="22" y="99" fill="#b85828" fontSize="12" fontWeight="700">HO</text>
            <line x1="105" y1="127" x2="105" y2="106" stroke="#16333a" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="101" y="101" fill="#126d5f" fontSize="11" fontWeight="700">H</text>
            <line x1="105" y1="127" x2="136" y2="112" stroke="#16333a" strokeWidth="2.4" />
            <line x1="136" y1="112" x2="165" y2="128" stroke="#16333a" strokeWidth="2.4" />
            <text x="169" y="133" fill="#2d5986" fontSize="13" fontWeight="700">N</text>
            <line x1="181" y1="124" x2="202" y2="112" stroke="#16333a" strokeWidth="2.2" />
            <text x="205" y="115" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
            <line x1="173" y1="137" x2="173" y2="158" stroke="#16333a" strokeWidth="2.2" />
            <text x="165" y="172" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
          </g>
        </svg>
      );

    case 'xanomeline':
      return (
        <svg viewBox="0 0 380 185" className="w-full h-auto" role="img" aria-label="Skeletal structure of Xanomeline">
          <g transform="translate(24,26)">
            <polyline points="12,116 38,100 64,116 90,100 116,116 142,100 165,114" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <text x="170" y="119" fill="#b85828" fontSize="13" fontWeight="700">O</text>
            <line x1="184" y1="111" x2="208" y2="98" stroke="#16333a" strokeWidth="2.4" />
            <polygon points="208,98 218,68 250,68 260,98 234,118" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <text x="252" y="72" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            <text x="263" y="102" fill="#b85828" fontSize="12" fontWeight="700">S</text>
            <text x="230" y="130" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            <line x1="218" y1="68" x2="200" y2="45" stroke="#16333a" strokeWidth="2.4" />
            <polygon points="200,45 214,18 198,-6 168,-6 154,18 170,45" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="196" y1="39" x2="207" y2="19" stroke="#16333a" strokeWidth="2" />
            <text x="148" y="23" fill="#2d5986" fontSize="13" fontWeight="700">N</text>
            <line x1="144" y1="18" x2="120" y2="18" stroke="#16333a" strokeWidth="2.4" />
            <text x="94" y="22" fill="#16333a" fontSize="12" fontWeight="700">CH₃</text>
          </g>
        </svg>
      );

    case 'adderall':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-auto" role="img" aria-label="Skeletal structure of Amphetamine">
          <g transform="translate(36,16)">
            <polygon points="48,16 82,36 82,76 48,96 14,76 14,36" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="48" y1="24" x2="75" y2="40" stroke="#16333a" strokeWidth="2" />
            <line x1="75" y1="72" x2="48" y2="88" stroke="#16333a" strokeWidth="2" />
            <line x1="22" y1="72" x2="22" y2="40" stroke="#16333a" strokeWidth="2" />
            <polyline points="82,36 122,16 162,38 200,18" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="162" y1="38" x2="162" y2="74" stroke="#16333a" strokeWidth="2.4" />
            <text x="152" y="90" fill="#2d5986" fontSize="13" fontWeight="700">NH₂</text>
          </g>
        </svg>
      );

    case 'melamine':
      return (
        <svg viewBox="0 0 300 165" className="w-full h-auto" role="img" aria-label="Skeletal structure of Melamine (C3H6N6)">
          <g transform="translate(68,26)">
            <polygon points="75,16 112,38 112,80 75,102 38,80 38,38" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <text x="116" y="42" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            <text x="70" y="118" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            <text x="24" y="42" fill="#2d5986" fontSize="12" fontWeight="700">N</text>
            <line x1="75" y1="16" x2="75" y2="-4" stroke="#16333a" strokeWidth="2.2" />
            <text x="64" y="-8" fill="#2d5986" fontSize="12" fontWeight="700">NH₂</text>
            <line x1="112" y1="80" x2="136" y2="94" stroke="#16333a" strokeWidth="2.2" />
            <text x="140" y="100" fill="#2d5986" fontSize="12" fontWeight="700">NH₂</text>
            <line x1="38" y1="80" x2="14" y2="94" stroke="#16333a" strokeWidth="2.2" />
            <text x="-14" y="100" fill="#2d5986" fontSize="12" fontWeight="700">H₂N</text>
          </g>
        </svg>
      );

    case 'aspirin':
      return (
        <svg viewBox="0 0 340 160" className="w-full h-auto" role="img" aria-label="Skeletal structure of Aspirin">
          <g transform="translate(36,24)">
            <polygon points="50,18 84,38 84,78 50,98 16,78 16,38" fill="none" stroke="#16333a" strokeWidth="2.4" />
            <line x1="50" y1="26" x2="77" y2="42" stroke="#16333a" strokeWidth="2" />
            <line x1="77" y1="74" x2="50" y2="90" stroke="#16333a" strokeWidth="2" />
            <line x1="23" y1="74" x2="23" y2="42" stroke="#16333a" strokeWidth="2" />
            <line x1="84" y1="38" x2="118" y2="18" stroke="#16333a" strokeWidth="2.2" />
            <text x="115" y="12" fill="#b85828" fontSize="12" fontWeight="700">COOH</text>
            <line x1="84" y1="78" x2="116" y2="96" stroke="#16333a" strokeWidth="2.2" />
            <text x="120" y="102" fill="#b85828" fontSize="12" fontWeight="700">O–CO–CH₃</text>
          </g>
        </svg>
      );

    case 'torsion-2025-q21':
    case 'torsion-2024-q4': {
      const isPhi = id === 'torsion-2025-q21';
      return (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Newman projection of polypeptide backbone torsion angle">
          {/* Left: viewing arrow */}
          <g transform="translate(22,42)">
            <text x="72" y="10" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">
              Looking down {isPhi ? 'N → Cα (φ bond!)' : 'Cα → C′ (ψ bond!)'}
            </text>
            <text x="20" y="54" fill="#16333a" fontSize="12" fontWeight="700">{isPhi ? 'C′—N' : 'N—Cα'}</text>
            <line x1="58" y1="49" x2="112" y2="49" stroke="#126d5f" strokeWidth="3.5" />
            <text x="116" y="54" fill="#16333a" fontSize="12" fontWeight="700">{isPhi ? 'Cα—C′' : 'C′—N'}</text>
            <text x="78" y="78" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">
              {isPhi ? 'Front = N, Back = Cα' : 'Front = Cα, Back = C′'}
            </text>
          </g>
          {/* Right: Newman circle */}
          <g transform="translate(300,90)">
            <circle cx="0" cy="0" r="46" fill="#fffefa" stroke="#16333a" strokeWidth="2.4" />
            {/* Front backbone arm straight UP */}
            <line x1="0" y1="0" x2="0" y2="-66" stroke="#126d5f" strokeWidth="3.5" />
            <text x="0" y="-71" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">
              {isPhi ? 'C′ (front)' : 'N (front)'}
            </text>
            {/* Back backbone arm at -130° (counterclockwise from top = lower-left) */}
            <line x1="-35" y1="30" x2="-54" y2="46" stroke="#b85828" strokeWidth="3.5" />
            <text x="-76" y="58" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">
              {isPhi ? 'C′ (back)' : 'N (back)'}
            </text>
            {/* Counterclockwise arc */}
            <path d="M 0,-30 A 30,30 0 0,0 -23,19" fill="none" stroke="#b85828" strokeWidth="2.2" strokeDasharray="3 2" />
            <text x="-52" y="-12" fill="#b85828" fontSize="11.5" fontWeight="700">−130° (CCW)</text>
            <circle cx="0" cy="0" r="5" fill="#16333a" />
          </g>
        </svg>
      );
    }

    case 'glu-titration-2025':
      return (
        <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Titration curve of Glutamate with pK1=2.19, pKR=4.25, pK2=9.67">
          <line x1="48" y1="16" x2="48" y2="152" stroke="#16333a" strokeWidth="1.8" />
          <line x1="48" y1="152" x2="395" y2="152" stroke="#16333a" strokeWidth="1.8" />
          <text x="16" y="88" fill="#50686d" fontSize="11" fontWeight="700" transform="rotate(-90 16 88)">pH</text>
          <text x="220" y="174" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">Equivalents of OH⁻ added →</text>
          {/* 3-step titration curve */}
          <path d="M 52,140 C 78,132 108,128 135,118 C 155,110 175,104 205,98 C 235,92 252,62 272,48 C 302,38 345,35 380,22" fill="none" stroke="#126d5f" strokeWidth="3" />
          {/* Midpoint markers */}
          <circle cx="96" cy="128" r="5" fill="#b85828" />
          <text x="96" y="144" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">pK₁ = 2.19</text>
          <circle cx="192" cy="100" r="5" fill="#b85828" />
          <text x="192" y="116" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">pK_R = 4.25</text>
          <circle cx="318" cy="36" r="5" fill="#2d5986" />
          <text x="318" y="25" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">pK₂ = 9.67</text>
          {/* pI inflection */}
          <circle cx="145" cy="114" r="5.5" fill="#16333a" />
          <text x="145" y="86" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">pI (charge = 0)</text>
        </svg>
      );

    case 'syn-adenine-2025':
      return (
        <svg viewBox="0 0 360 155" className="w-full h-auto" role="img" aria-label="Purine adenine in syn conformation directly over deoxyribose ring">
          <polygon points="140,126 196,126 212,96 168,74 124,96" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.4" />
          <text x="168" y="106" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">Deoxyribose</text>
          <line x1="212" y1="96" x2="212" y2="54" stroke="#16333a" strokeWidth="2.5" />
          <rect x="110" y="20" width="110" height="36" rx="6" fill="#fbe9e4" stroke="#b85828" strokeWidth="2.2" />
          <text x="165" y="42" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">Purine (syn — over ring)</text>
          <text x="180" y="146" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">
            Base sits directly OVER the sugar ring (syn conformation)
          </text>
        </svg>
      );

    case 'cyclic-mannose-2025':
      return (
        <svg viewBox="0 0 340 160" className="w-full h-auto" role="img" aria-label="Cyclic pyranose ring of D-mannose with 5 chiral centers">
          <polygon points="84,82 118,46 184,46 216,82 184,118 118,118" fill="#ecf4f0" stroke="#16333a" strokeWidth="2.4" />
          <circle cx="184" cy="46" r="11" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
          <text x="184" y="50" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
          <line x1="118" y1="46" x2="118" y2="18" stroke="#16333a" strokeWidth="2" />
          <text x="118" y="13" textAnchor="middle" fill="#16333a" fontSize="10" fontWeight="700">CH₂OH (C6 — achiral)</text>
          {[
            [216, 82, 'C1*', 16, 4],
            [184, 118, 'C2*', 16, 4],
            [118, 118, 'C3*', -26, 4],
            [84, 82, 'C4*', -28, 4],
            [118, 46, 'C5*', -28, 4],
          ].map(([cx, cy, lbl, dx, dy]) => (
            <g key={lbl as string}>
              <circle cx={cx as number} cy={cy as number} r="6" fill="#126d5f" />
              <text x={(cx as number) + (dx as number)} y={(cy as number) + (dy as number)} fill="#126d5f" fontSize="10" fontWeight="700">{lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'cyclic-fructose-2024':
      return (
        <svg viewBox="0 0 340 160" className="w-full h-auto" role="img" aria-label="Cyclic alpha-D-fructofuranose with 4 chiral centers">
          <polygon points="170,26 232,68 208,122 132,122 108,68" fill="#fbf0e1" stroke="#16333a" strokeWidth="2.4" />
          <circle cx="170" cy="26" r="11" fill="#fffefa" stroke="#b85828" strokeWidth="2" />
          <text x="170" y="30" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">O</text>
          <text x="275" y="58" fill="#50686d" fontSize="10" fontWeight="700">CH₂OH (C1 achiral)</text>
          <text x="58" y="54" fill="#50686d" fontSize="10" fontWeight="700">CH₂OH (C6 achiral)</text>
          {[
            [232, 68, 'C2*'],
            [208, 122, 'C3*'],
            [132, 122, 'C4*'],
            [108, 68, 'C5*'],
          ].map(([cx, cy, lbl]) => (
            <g key={lbl as string}>
              <circle cx={cx as number} cy={cy as number} r="6" fill="#b85828" />
              <text x={cx as number} y={(cy as number) + 18} textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">{lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'fructose-enantiomers-2025':
    case 'fructose-enantiomers-2024': {
      const correctLetter = id === 'fructose-enantiomers-2025' ? 'D' : 'A';
      const configs: { label: string; sides: ('L' | 'R')[]; note: string }[] =
        id === 'fructose-enantiomers-2025'
          ? [
              { label: 'A', sides: ['L', 'R', 'R'], note: 'D-Fructose (same)' },
              { label: 'B', sides: ['R', 'R', 'R'], note: 'Only C3 flipped' },
              { label: 'C', sides: ['L', 'L', 'L'], note: 'C3 not flipped' },
              { label: 'D', sides: ['R', 'L', 'L'], note: 'L-Fructose (ALL flipped!)' },
            ]
          : [
              { label: 'A', sides: ['R', 'L', 'L'], note: 'L-Fructose (ALL flipped!)' },
              { label: 'B', sides: ['L', 'R', 'R'], note: 'D-Fructose (same)' },
              { label: 'C', sides: ['R', 'R', 'L'], note: 'C4 not flipped' },
              { label: 'D', sides: ['L', 'L', 'R'], note: 'C5 not flipped' },
            ];
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Fischer projection options for enantiomer of D-fructose">
          <text x="230" y="14" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="700">
            Reference D-Fructose OH sides: C3 = Left, C4 = Right, C5 = Right (Mirror L-Fructose = R, L, L → Option {correctLetter})
          </text>
          {configs.map((cfg, idx) => {
            const ox = 20 + idx * 112;
            return (
              <g key={cfg.label} transform={`translate(${ox},26)`}>
                <rect x="0" y="0" width="98" height="118" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
                <text x="12" y="16" fill="#16333a" fontSize="12" fontWeight="700">{cfg.label}</text>
                <line x1="49" y1="22" x2="49" y2="104" stroke="#16333a" strokeWidth="1.8" />
                <text x="49" y="18" textAnchor="middle" fill="#b85828" fontSize="8.5" fontWeight="700">C=O (C2)</text>
                {cfg.sides.map((s, si) => {
                  const y = 42 + si * 24;
                  return (
                    <g key={si}>
                      <line x1="30" y1={y} x2="68" y2={y} stroke="#16333a" strokeWidth="1.6" />
                      <text x={s === 'L' ? 18 : 78} y={y + 3} textAnchor="middle" fill="#126d5f" fontSize="9.5" fontWeight="700">OH</text>
                    </g>
                  );
                })}
                <text x="49" y="114" textAnchor="middle" fill="#50686d" fontSize="8">CH₂OH</text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'non-reducing-2025':
      return (
        <svg viewBox="0 0 440 130" className="w-full h-auto" role="img" aria-label="Comparison of disaccharides showing Trehalose locked 1 to 1">
          {[
            { lbl: 'A: Maltose (α1→4)', status: 'Free C1-OH (Reducing)' },
            { lbl: 'B: Lactose (β1→4)', status: 'Free C1-OH (Reducing)' },
            { lbl: 'C: Trehalose (α1↔1α)', status: 'BOTH C1s LOCKED!' },
            { lbl: 'D: Cellobiose (β1→4)', status: 'Free C1-OH (Reducing)' },
          ].map((item, i) => (
            <g key={item.lbl} transform={`translate(${10 + i * 108},14)`}>
              <rect x="0" y="0" width="98" height="100" rx="8" fill={i === 2 ? '#fbf0e1' : '#fffefa'} stroke={i === 2 ? '#b85828' : '#dcd5c5'} strokeWidth="1.8" />
              <text x="49" y="24" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="700">{item.lbl}</text>
              <circle cx="30" cy="56" r="14" fill="none" stroke="#16333a" strokeWidth="1.8" />
              <circle cx="68" cy="56" r="14" fill="none" stroke="#16333a" strokeWidth="1.8" />
              <line x1="44" y1="56" x2="54" y2="56" stroke="#b85828" strokeWidth="2.4" />
              <text x="49" y="88" textAnchor="middle" fill={i === 2 ? '#b85828' : '#50686d'} fontSize="8.5" fontWeight="700">{item.status}</text>
            </g>
          ))}
        </svg>
      );

    case 'alpha-pyranose-2025':
      return (
        <svg viewBox="0 0 440 135" className="w-full h-auto" role="img" aria-label="Pyranose and furanose alpha and beta anomers">
          {[
            { lbl: 'A: β-Furanose', ring: 5, ohUp: true },
            { lbl: 'B: α-Furanose', ring: 5, ohUp: false },
            { lbl: 'C: α-Pyranose', ring: 6, ohUp: false },
            { lbl: 'D: β-Pyranose', ring: 6, ohUp: true },
          ].map((it, i) => (
            <g key={it.lbl} transform={`translate(${10 + i * 108},14)`}>
              <rect x="0" y="0" width="98" height="108" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="49" y="18" textAnchor="middle" fill="#16333a" fontSize="9.5" fontWeight="700">{it.lbl}</text>
              {it.ring === 6 ? (
                <polygon points="22,60 36,42 64,42 78,60 64,78 36,78" fill="#ecf4f0" stroke="#16333a" strokeWidth="1.8" />
              ) : (
                <polygon points="49,38 74,56 64,78 34,78 24,56" fill="#fbf0e1" stroke="#16333a" strokeWidth="1.8" />
              )}
              <line x1={it.ring === 6 ? 78 : 74} y1={it.ring === 6 ? 60 : 56} x2={it.ring === 6 ? 78 : 74} y2={it.ohUp ? 34 : 88} stroke="#b85828" strokeWidth="2.4" />
              <text x="49" y="99" textAnchor="middle" fill="#b85828" fontSize="8.5" fontWeight="700">
                {it.ring}-ring · OH {it.ohUp ? 'UP (β)' : 'DOWN (α)'}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'ala-chain-2025':
      return (
        <svg viewBox="0 0 420 110" className="w-full h-auto" role="img" aria-label="Alpha-linolenic acid 18:3 delta 9,12,15">
          <text x="210" y="20" textAnchor="middle" fill="#16333a" fontSize="11.5" fontWeight="700">
            HOOC–(CH₂)₇–CH=CH–CH₂–CH=CH–CH₂–CH=CH–CH₂–CH₃
          </text>
          <text x="210" y="48" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">
            18 Carbons total · 3 cis double bonds at Δ9, Δ12, Δ15 (ω-3!)
          </text>
          <text x="210" y="76" textAnchor="middle" fill="#50686d" fontSize="10.5">
            octadeca (18C) + tri (3 double bonds) + enoic acid → all cis-9,12,15-octadecatrienoic acid
          </text>
        </svg>
      );

    case 'epa-chain-2024':
      return (
        <svg viewBox="0 0 420 110" className="w-full h-auto" role="img" aria-label="Eicosapentaenoic acid 20:5 delta 5,8,11,14,17">
          <text x="210" y="22" textAnchor="middle" fill="#16333a" fontSize="11" fontWeight="700">
            HOOC–(CH₂)₃–[CH=CH–CH₂]₅–CH₃ (Eicosapentaenoic acid, EPA)
          </text>
          <text x="210" y="52" textAnchor="middle" fill="#b85828" fontSize="11.5" fontWeight="700">
            20 Carbons · 5 cis double bonds at C5, C8, C11, C14, C17
          </text>
          <text x="210" y="80" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">
            Shorthand: 20:5(Δ⁵,⁸,¹¹,¹⁴,¹⁷) · ω-3 family (20 − 17 = 3)
          </text>
        </svg>
      );

    case 'catabolism-anabolism-2025':
      return (
        <svg viewBox="0 0 420 145" className="w-full h-auto" role="img" aria-label="Catabolism and Anabolism ADP/ATP cycle diagram">
          <rect x="16" y="46" width="110" height="52" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="71" y="68" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">CATABOLISM</text>
          <text x="71" y="84" textAnchor="middle" fill="#50686d" fontSize="9.5">(Releases energy)</text>
          <rect x="294" y="46" width="110" height="52" rx="10" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
          <text x="349" y="68" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">ANABOLISM</text>
          <text x="349" y="84" textAnchor="middle" fill="#50686d" fontSize="9.5">(Uses energy)</text>
          <path d="M 130,54 Q 210,14 290,54" fill="none" stroke="#16333a" strokeWidth="2.4" />
          <polygon points="288,48 296,56 284,58" fill="#16333a" />
          <rect x="180" y="16" width="60" height="24" rx="6" fill="#16333a" />
          <text x="210" y="32" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Label B</text>
          <path d="M 290,90 Q 210,130 130,90" fill="none" stroke="#16333a" strokeWidth="2.4" />
          <polygon points="132,96 124,88 136,86" fill="#16333a" />
          <rect x="180" y="106" width="60" height="24" rx="6" fill="#b85828" />
          <text x="210" y="122" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">Label A</text>
        </svg>
      );

    case 'alpha-aa-2024':
      return (
        <svg viewBox="0 0 430 120" className="w-full h-auto" role="img" aria-label="Alpha amino acid identification options">
          {[
            { l: 'A', desc: 'H₂N–CH(R)–COOH', sub: 'NH₂ on Cα (Lysine!)' },
            { l: 'B', desc: 'H₂N–CH₂–CH₂–COOH', sub: 'β-amino acid (Cβ)' },
            { l: 'C', desc: 'H₂N–(CH₂)₃–COOH', sub: 'γ-amino acid (GABA)' },
            { l: 'D', desc: 'HO–CH₂–COOH', sub: 'No amino group' },
          ].map((o, i) => (
            <g key={o.l} transform={`translate(${8 + i * 105},14)`}>
              <rect x="0" y="0" width="98" height="90" rx="8" fill="#fffefa" stroke="#dcd5c5" strokeWidth="1.5" />
              <text x="12" y="20" fill="#16333a" fontSize="12" fontWeight="700">{o.l}</text>
              <text x="49" y="50" textAnchor="middle" fill="#126d5f" fontSize="8.5" fontWeight="700">{o.desc}</text>
              <text x="49" y="74" textAnchor="middle" fill="#50686d" fontSize="8.5">{o.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'kd-transmembrane-2024':
      return (
        <svg viewBox="0 0 420 135" className="w-full h-auto" role="img" aria-label="Kyte-Doolittle hydropathy peak across membrane">
          <rect x="128" y="20" width="164" height="96" fill="#fbf0e1" stroke="#b85828" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="210" y="36" textAnchor="middle" fill="#b85828" fontSize="10" fontWeight="700">Hydrophobic Membrane Core (~20 aa)</text>
          <text x="64" y="72" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">Hydrophilic End (D,E,K)</text>
          <text x="356" y="72" textAnchor="middle" fill="#2d5986" fontSize="10" fontWeight="700">Hydrophilic End (P,Q,E,D,R)</text>
          <path d="M 24,95 Q 80,108 135,58 Q 210,40 285,58 Q 340,108 396,95" fill="none" stroke="#126d5f" strokeWidth="3" />
        </svg>
      );

    case 'aa-species-xyz-2024':
      return (
        <svg viewBox="0 0 420 155" className="w-full h-auto" role="img" aria-label="Fractional species X, Y, Z across pH for neutral amino acid">
          <line x1="40" y1="20" x2="40" y2="128" stroke="#16333a" strokeWidth="1.6" />
          <line x1="40" y1="128" x2="395" y2="128" stroke="#16333a" strokeWidth="1.6" />
          <path d="M 44,32 C 90,32 115,124 148,126" fill="none" stroke="#b85828" strokeWidth="2.8" />
          <path d="M 74,126 C 110,124 128,32 215,32 C 302,32 318,124 352,126" fill="none" stroke="#126d5f" strokeWidth="2.8" />
          <path d="M 285,126 C 318,124 342,32 390,32" fill="none" stroke="#2d5986" strokeWidth="2.8" />
          <text x="72" y="26" fill="#b85828" fontSize="11" fontWeight="700">X (+1, low pH)</text>
          <text x="215" y="26" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">Y (0, Zwitterion)</text>
          <text x="355" y="26" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">Z (−1, high pH)</text>
          <text x="215" y="146" textAnchor="middle" fill="#50686d" fontSize="10">pH 1 ────────────── pH 7 ────────────── pH 13</text>
        </svg>
      );

    case 'pcr-temp-curve-2024':
      return (
        <svg viewBox="0 0 420 135" className="w-full h-auto" role="img" aria-label="PCR temperature profile showing regions i through iv">
          <line x1="42" y1="14" x2="42" y2="112" stroke="#16333a" strokeWidth="1.6" />
          <line x1="42" y1="112" x2="395" y2="112" stroke="#16333a" strokeWidth="1.6" />
          <polyline points="50,28 135,28 165,92 255,92 280,58 380,58" fill="none" stroke="#16333a" strokeWidth="2.8" />
          <text x="92" y="22" textAnchor="middle" fill="#b85828" fontSize="10.5" fontWeight="700">(i) 95°C</text>
          <text x="150" y="66" textAnchor="middle" fill="#50686d" fontSize="10">(ii)</text>
          <text x="210" y="108" textAnchor="middle" fill="#2d5986" fontSize="10.5" fontWeight="700">(iii) ~50–55°C</text>
          <text x="330" y="50" textAnchor="middle" fill="#126d5f" fontSize="10.5" fontWeight="700">(iv) 72°C</text>
        </svg>
      );

    case 'collagen-repeat-2024':
      return (
        <svg viewBox="0 0 420 100" className="w-full h-auto" role="img" aria-label="Collagen Gly-Pro-Hyp repeating polypeptide">
          <rect x="24" y="24" width="372" height="48" rx="10" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="210" y="52" textAnchor="middle" fill="#16333a" fontSize="13" fontWeight="700">
            — Gly — Pro — 4-Hyp — Gly — Pro — 4-Hyp —
          </text>
          <text x="210" y="88" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">
            Characteristic repeating triplet of Collagen (triple-helical fibrous protein)
          </text>
        </svg>
      );

    case 'metabolic-pool-2024':
      return (
        <svg viewBox="0 0 420 135" className="w-full h-auto" role="img" aria-label="Metabolic pool linking Glycolysis, TCA cycle, and Electron Transport Chain">
          <rect x="20" y="42" width="106" height="46" rx="8" fill="#ecf4f0" stroke="#126d5f" strokeWidth="2" />
          <text x="73" y="69" textAnchor="middle" fill="#126d5f" fontSize="11" fontWeight="700">1. Glycolysis</text>
          <line x1="128" y1="65" x2="156" y2="65" stroke="#16333a" strokeWidth="2" />
          <rect x="158" y="42" width="104" height="46" rx="8" fill="#fbf0e1" stroke="#b85828" strokeWidth="2" />
          <text x="210" y="69" textAnchor="middle" fill="#b85828" fontSize="11" fontWeight="700">2. TCA Cycle</text>
          <line x1="264" y1="65" x2="292" y2="65" stroke="#16333a" strokeWidth="2" />
          <rect x="294" y="42" width="106" height="46" rx="8" fill="#eaf0f7" stroke="#2d5986" strokeWidth="2" />
          <text x="347" y="69" textAnchor="middle" fill="#2d5986" fontSize="11" fontWeight="700">3. ETC → ATP</text>
          <text x="210" y="114" textAnchor="middle" fill="#50686d" fontSize="10">Sugars, Fatty Acids &amp; Amino Acids converge at Acetyl-CoA / TCA Cycle</text>
        </svg>
      );

    case 'paternity-gel-2020':
      return (
        <svg viewBox="0 0 400 155" className="w-full h-auto" role="img" aria-label="STR Paternity Gel Electrophoresis">
          <rect x="24" y="22" width="352" height="118" rx="6" fill="#1c2a30" />
          {[
            { l: 'Mom', x: 66, b: [56, 98] },
            { l: 'Child', x: 132, b: [56, 114] },
            { l: 'Man 1', x: 198, b: [76, 98] },
            { l: 'Man 2', x: 264, b: [86, 114] },
            { l: 'Man 3', x: 330, b: [48, 86] },
          ].map((ln) => (
            <g key={ln.l}>
              <text x={ln.x} y="16" textAnchor="middle" fill="#16333a" fontSize="10.5" fontWeight="700">{ln.l}</text>
              {ln.b.map((y, idx) => (
                <rect key={idx} x={ln.x - 16} y={y} width="32" height="5" rx="2" fill={y === 114 ? '#f5b878' : '#7be3cf'} />
              ))}
            </g>
          ))}
        </svg>
      );

    case 'elisa-curve-2020':
      return (
        <svg viewBox="0 0 400 140" className="w-full h-auto" role="img" aria-label="ELISA standard curve OD vs Antigen concentration">
          <line x1="48" y1="16" x2="48" y2="112" stroke="#16333a" strokeWidth="1.6" />
          <line x1="48" y1="112" x2="375" y2="112" stroke="#16333a" strokeWidth="1.6" />
          <line x1="56" y1="106" x2="352" y2="28" stroke="#126d5f" strokeWidth="2.8" />
          <line x1="48" y1="67" x2="204" y2="67" stroke="#b85828" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="204" y1="67" x2="204" y2="112" stroke="#b85828" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="204" cy="67" r="4.5" fill="#b85828" />
          <text x="210" y="130" textAnchor="middle" fill="#50686d" fontSize="10" fontWeight="700">Antigen Concentration (linear interpolation from OD₄₅₀)</text>
        </svg>
      );

    case 'histidine-ph5-2019':
      return (
        <svg viewBox="0 0 400 115" className="w-full h-auto" role="img" aria-label="Histidine charge states at pH 5">
          <text x="200" y="34" textAnchor="middle" fill="#16333a" fontSize="12" fontWeight="700">
            Histidine at pH 5.0 (pK₁ = 1.82, pK_R = 5.97, pK₂ = 9.17)
          </text>
          <text x="200" y="64" textAnchor="middle" fill="#126d5f" fontSize="11.5" fontWeight="700">
            Compare pH 5.0 against each pKa to find the dominant protonation state
          </text>
          <text x="200" y="92" textAnchor="middle" fill="#50686d" fontSize="10.5" fontWeight="600">
            pH &gt; pKa ⇒ deprotonated · pH &lt; pKa ⇒ protonated
          </text>
        </svg>
      );

    default:
      return renderExtraFigure(id);
  }
}
