import type { PastPaperQuestion } from '@/types/atlas';
import { PAPER_2025_A } from './paper2025a';
import { PAPER_2025_B } from './paper2025b';
import { PAPER_2024_A } from './paper2024a';
import { PAPER_2024_B } from './paper2024b';
import { ARCHIVE_2023 } from './archive2023';
import { ARCHIVE_2022 } from './archive2022';
import { ARCHIVE_2021 } from './archive2021';
import { ARCHIVE_2019_2020 } from './archive2019to2020';

export const PAPER_2025: PastPaperQuestion[] = [...PAPER_2025_A, ...PAPER_2025_B];
export const PAPER_2024: PastPaperQuestion[] = [...PAPER_2024_A, ...PAPER_2024_B];

export const ALL_QUESTIONS: PastPaperQuestion[] = [
  ...PAPER_2025,
  ...PAPER_2024,
  ...ARCHIVE_2023,
  ...ARCHIVE_2022,
  ...ARCHIVE_2021,
  ...ARCHIVE_2019_2020,
];

export const QUESTION_BY_ID: Record<string, PastPaperQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByModule(slug: string): PastPaperQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.moduleSlug === slug);
}

export function getQuestionsByIds(ids: string[]): PastPaperQuestion[] {
  return ids.map((id) => QUESTION_BY_ID[id]).filter((q): q is PastPaperQuestion => Boolean(q));
}
