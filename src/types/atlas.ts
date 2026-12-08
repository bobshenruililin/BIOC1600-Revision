export type LecturerTrack = 'tanner' | 'ling' | 'yuen' | 'labs';

export interface ComparisonTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
  takeaway: string;
}

export interface LearningOutcome {
  id: string; // e.g. 'm1-lo1'
  code: string; // e.g. 'LO 1.1'
  officialText: string; // Verbatim or directly mapped from HKU lecture slides
  sourceSlide: string; // e.g. 'Lecture 2 · Slide 2'
  zeroPrereqIntuition: string; // Plain-English, assume zero background knowledge
  keyIdeas: {
    heading: string;
    body: string;
    formula?: string;
  }[];
  visualNote?: string;
  comparisonTable?: ComparisonTable;
  workedExample?: WorkedExample;
  examTraps: string[];
  memoryHook: string;
  linkedQuestionIds: string[]; // IDs in pastPaperQuestions
}

export interface ModuleData {
  slug: string;
  number: number; // 1..10
  title: string;
  shortTitle: string;
  lecturer: string;
  track: LecturerTrack;
  examWeight: string; // e.g. '~4–6 Qs / exam'
  estimatedMinutes: number;
  tagline: string;
  bigPicture: string; // Zero-background overview before diving into LOs
  prerequisiteReset: {
    term: string;
    plainMeaning: string;
  }[];
  visualizerTitle: string;
  visualizerSubtitle: string;
  visualizerChallenges: {
    prompt: string;
    reveal: string;
  }[];
  learningOutcomes: LearningOutcome[];
  oneMinuteRecall: string[];
}

export type FigureId =
  | 'tramadol'
  | 'xanomeline'
  | 'adderall'
  | 'melamine'
  | 'aspirin'
  | 'torsion-2025-q21'
  | 'torsion-2024-q4'
  | 'glu-titration-2025'
  | 'syn-adenine-2025'
  | 'cyclic-mannose-2025'
  | 'cyclic-fructose-2024'
  | 'fructose-enantiomers-2025'
  | 'fructose-enantiomers-2024'
  | 'non-reducing-2025'
  | 'alpha-pyranose-2025'
  | 'ala-chain-2025'
  | 'epa-chain-2024'
  | 'catabolism-anabolism-2025'
  | 'alpha-aa-2024'
  | 'kd-transmembrane-2024'
  | 'aa-species-xyz-2024'
  | 'pcr-temp-curve-2024'
  | 'collagen-repeat-2024'
  | 'metabolic-pool-2024'
  | 'paternity-gel-2020'
  | 'elisa-curve-2020'
  | 'histidine-ph5-2019'
  | 'tm-helix-aa-2023'
  | 'fructose-epimer-2023'
  | 'non-reducing-2022-2023'
  | 'metabolic-pool-2023'
  | 'l-alpha-aa-2022'
  | 'glu-peptide-2022'
  | 'ester-bond-2022'
  | 'maltose-chiral-2022'
  | 'glucose-epimer-2022'
  | 'metabolic-pool-2022'
  | 'alpha-aa-2021'
  | 'dipeptide-2021'
  | 'ssdna-hairpin-2021'
  | 'sucrose-chiral-2021'
  | 'galactopyranose-2021'
  | 'arabinofuranose-2021'
  | 'beta-ox-c20-2021'
  | 'omega9-pufa-2021'
  | 'galactofuranose-2020'
  | 'arabinopyranose-2020'
  | 'l-aa-2020'
  | 'enantiomers-2020'
  | 'helix-hbond-2020'
  | 'ramachandran-2020'
  | 'trna-anticodon-2020'
  | 'hexapeptide-2019'
  | 'hypoxanthine-2019'
  | 'cocaine'
  | 'paternity-gel-2019';

export interface PastPaperQuestion {
  id: string; // e.g. '2025-q01'
  year: number;
  questionNumber: number;
  moduleSlug: string;
  loId: string;
  alsoAppearedIn?: string[]; // e.g. ['2019 Q42', '2021 Q25', '2023 Q26']
  stem: string;
  figureId?: FigureId;
  options: {
    label: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
  }[];
  correctLabel: 'A' | 'B' | 'C' | 'D' | 'E';
  stepByStep: string[];
  whyOthersWrong: Partial<Record<'A' | 'B' | 'C' | 'D' | 'E', string>>;
  conceptTag: string;
}

export interface QuestionAttempt {
  selected: string;
  correct: boolean;
  attempts: number;
  lastAttemptAt: number;
}

export interface ExamRunRecord {
  id: string;
  mode: string;
  date: number;
  score: number;
  total: number;
  elapsedSeconds: number;
}

export interface StudyProgress {
  completedLOs: Record<string, boolean>;
  masteredMemoryCards: Record<string, boolean>;
  attempts: Record<string, QuestionAttempt>;
  bookmarks: Record<string, boolean>;
  drillsSolved: number;
  drillStreak: number;
  examRuns: ExamRunRecord[];
}
