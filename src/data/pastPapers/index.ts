import type { PastPaperQuestion } from '@/types/atlas';
import { PAPER_2025_A } from './paper2025a';
import { PAPER_2025_B } from './paper2025b';
import { PAPER_2024_A } from './paper2024a';
import { PAPER_2024_B } from './paper2024b';
import { ARCHIVE_2023 } from './archive2023';
import { ARCHIVE_2022 } from './archive2022';
import { ARCHIVE_2021 } from './archive2021';
import { ARCHIVE_2020 } from './archive2020';
import { ARCHIVE_2019 } from './archive2019';

const byQNum = (a: PastPaperQuestion, b: PastPaperQuestion) => a.questionNumber - b.questionNumber;

export const PAPER_2025: PastPaperQuestion[] = [...PAPER_2025_A, ...PAPER_2025_B].sort(byQNum);
export const PAPER_2024: PastPaperQuestion[] = [...PAPER_2024_A, ...PAPER_2024_B].sort(byQNum);
export const PAPER_2023: PastPaperQuestion[] = [...ARCHIVE_2023].sort(byQNum);
export const PAPER_2022: PastPaperQuestion[] = [...ARCHIVE_2022].sort(byQNum);
export const PAPER_2021: PastPaperQuestion[] = [...ARCHIVE_2021].sort(byQNum);
export const PAPER_2020: PastPaperQuestion[] = [...ARCHIVE_2020].sort(byQNum);
export const PAPER_2019: PastPaperQuestion[] = [...ARCHIVE_2019].sort(byQNum);

export const PAPERS_BY_YEAR: Record<number, PastPaperQuestion[]> = {
  2025: PAPER_2025,
  2024: PAPER_2024,
  2023: PAPER_2023,
  2022: PAPER_2022,
  2021: PAPER_2021,
  2020: PAPER_2020,
  2019: PAPER_2019,
};

export const ALL_YEARS = [2025, 2024, 2023, 2022, 2021, 2020, 2019] as const;

export const ALL_QUESTIONS: PastPaperQuestion[] = [
  ...PAPER_2025,
  ...PAPER_2024,
  ...PAPER_2023,
  ...PAPER_2022,
  ...PAPER_2021,
  ...PAPER_2020,
  ...PAPER_2019,
];

export const QUESTION_BY_ID: Record<string, PastPaperQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByModule(slug: string): PastPaperQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.moduleSlug === slug);
}

export function getQuestionsByLo(loId: string): PastPaperQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.loId === loId);
}

export function getQuestionsByIds(ids: string[]): PastPaperQuestion[] {
  return ids.map((id) => QUESTION_BY_ID[id]).filter((q): q is PastPaperQuestion => Boolean(q));
}
