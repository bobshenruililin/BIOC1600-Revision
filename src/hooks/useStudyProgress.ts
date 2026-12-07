'use client';

import { useState, useEffect, useCallback } from 'react';
import type { StudyProgress, ExamRunRecord } from '@/types/atlas';

const STORAGE_KEY = 'bioc1600-atlas-progress-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedLOs: {},
  masteredMemoryCards: {},
  attempts: {},
  bookmarks: {},
  drillsSolved: 0,
  drillStreak: 0,
  examRuns: [],
};

function loadProgress(): StudyProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedLOs: parsed.completedLOs ?? {},
      masteredMemoryCards: parsed.masteredMemoryCards ?? {},
      attempts: parsed.attempts ?? {},
      bookmarks: parsed.bookmarks ?? {},
      drillsSolved: typeof parsed.drillsSolved === 'number' ? parsed.drillsSolved : 0,
      drillStreak: typeof parsed.drillStreak === 'number' ? parsed.drillStreak : 0,
      examRuns: Array.isArray(parsed.examRuns) ? parsed.examRuns : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setProgress(loadProgress());
      }
    };
    const onCustomSync = () => {
      setProgress(loadProgress());
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('bioc1600-progress-sync', onCustomSync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('bioc1600-progress-sync', onCustomSync);
    };
  }, []);

  const persist = useCallback((updater: (prev: StudyProgress) => StudyProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event('bioc1600-progress-sync'));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const toggleLO = useCallback(
    (loId: string) => {
      persist((prev) => ({
        ...prev,
        completedLOs: {
          ...prev.completedLOs,
          [loId]: !prev.completedLOs[loId],
        },
      }));
    },
    [persist]
  );

  const toggleMemoryCard = useCallback(
    (cardId: string) => {
      persist((prev) => ({
        ...prev,
        masteredMemoryCards: {
          ...prev.masteredMemoryCards,
          [cardId]: !prev.masteredMemoryCards[cardId],
        },
      }));
    },
    [persist]
  );

  const recordAnswer = useCallback(
    (questionId: string, selected: string, correct: boolean) => {
      persist((prev) => {
        const existing = prev.attempts[questionId];
        return {
          ...prev,
          attempts: {
            ...prev.attempts,
            [questionId]: {
              selected,
              correct,
              attempts: (existing?.attempts ?? 0) + 1,
              lastAttemptAt: Date.now(),
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleBookmark = useCallback(
    (questionId: string) => {
      persist((prev) => ({
        ...prev,
        bookmarks: {
          ...prev.bookmarks,
          [questionId]: !prev.bookmarks[questionId],
        },
      }));
    },
    [persist]
  );

  const recordDrill = useCallback(
    (correct: boolean) => {
      persist((prev) => ({
        ...prev,
        drillsSolved: correct ? prev.drillsSolved + 1 : prev.drillsSolved,
        drillStreak: correct ? prev.drillStreak + 1 : 0,
      }));
    },
    [persist]
  );

  const recordExamRun = useCallback(
    (run: ExamRunRecord) => {
      persist((prev) => ({
        ...prev,
        examRuns: [run, ...prev.examRuns].slice(0, 20),
      }));
    },
    [persist]
  );

  const resetProgress = useCallback(() => {
    persist(() => DEFAULT_PROGRESS);
  }, [persist]);

  const weakQuestionIds = Object.keys(progress.attempts).filter(
    (id) => !progress.attempts[id].correct
  );
  const bookmarkedIds = Object.keys(progress.bookmarks).filter(
    (id) => progress.bookmarks[id]
  );
  const reviewQueueIds = Array.from(new Set([...weakQuestionIds, ...bookmarkedIds]));

  return {
    progress,
    hydrated,
    toggleLO,
    toggleMemoryCard,
    recordAnswer,
    toggleBookmark,
    recordDrill,
    recordExamRun,
    resetProgress,
    weakQuestionIds,
    bookmarkedIds,
    reviewQueueIds,
  };
}
