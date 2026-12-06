import type { ModuleData, LecturerTrack } from '@/types/atlas';
import { module01Atoms } from './m01-atoms';
import { module02Thermo } from './m02-thermo';
import { module03Water } from './m03-water';
import { module04Amino } from './m04-amino';
import { module05Protein } from './m05-protein';
import { module06Nucleic } from './m06-nucleic';
import { module07Carbs } from './m07-carbs';
import { module08Lipids } from './m08-lipids';
import { module09Metabolism } from './m09-metabolism';
import { module10Labs } from './m10-labs';

export const MODULES: ModuleData[] = [
  module01Atoms,
  module02Thermo,
  module03Water,
  module04Amino,
  module05Protein,
  module06Nucleic,
  module07Carbs,
  module08Lipids,
  module09Metabolism,
  module10Labs,
];

export const MODULE_BY_SLUG: Record<string, ModuleData> = Object.fromEntries(
  MODULES.map((m) => [m.slug, m])
);

export const ALL_LEARNING_OUTCOMES = MODULES.flatMap((m) =>
  m.learningOutcomes.map((lo) => ({ ...lo, moduleSlug: m.slug, moduleNumber: m.number, moduleShortTitle: m.shortTitle, track: m.track }))
);

export const TRACK_META: Record<
  LecturerTrack,
  {
    label: string;
    lecturer: string;
    accentHex: string;
    badgeBg: string;
    badgeText: string;
    border: string;
    washBg: string;
  }
> = {
  tanner: {
    label: 'Foundations & Physical Biochem',
    lecturer: 'Prof. J. A. Tanner',
    accentHex: '#126d5f',
    badgeBg: 'bg-[#e6f3ef]',
    badgeText: 'text-[#0e574c]',
    border: 'border-[#b9ddd2]',
    washBg: 'bg-[#ecf4f0]',
  },
  ling: {
    label: 'Macromolecules & Genetics',
    lecturer: 'Prof. H. G. S. Ling',
    accentHex: '#2d5986',
    badgeBg: 'bg-[#e8eff7]',
    badgeText: 'text-[#21466b]',
    border: 'border-[#bfd2e6]',
    washBg: 'bg-[#edf2f8]',
  },
  yuen: {
    label: 'Carbs, Lipids & Metabolism',
    lecturer: 'Dr. B. B. H. Yuen',
    accentHex: '#b85828',
    badgeBg: 'bg-[#f9ebe1]',
    badgeText: 'text-[#96431a]',
    border: 'border-[#e7c5ad]',
    washBg: 'bg-[#fbf0e1]',
  },
  labs: {
    label: 'Laboratory Practicals',
    lecturer: 'Lab 1 (PCR) & Lab 3 (ELISA)',
    accentHex: '#4a6b39',
    badgeBg: 'bg-[#eaf2e6]',
    badgeText: 'text-[#39552b]',
    border: 'border-[#c4d8ba]',
    washBg: 'bg-[#eef3ea]',
  },
};
