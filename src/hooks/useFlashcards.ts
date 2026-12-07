'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  BUILTIN_FLASHCARDS,
  type FlashcardDeckId,
  type FlashcardItem,
  type FlashcardStyle,
} from '@/data/flashcards';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface CardSRSState {
  intervalDays: number; // fractional days allowed (e.g. 0.5 = 12 hrs)
  easeFactor: number; // starts at 2.5, floor 1.3
  repetitions: number;
  lapses: number;
  dueAt: number; // ms epoch
  lastReviewedAt: number;
  lastRating: ReviewRating;
}

interface FlashcardStore {
  reviews: Record<string, CardSRSState>;
  customCards: FlashcardItem[];
  dailyLog: { date: string; count: number };
}

const STORAGE_KEY = 'bioc1600-flashcards-srs-v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const EMPTY_STORE: FlashcardStore = {
  reviews: {},
  customCards: [],
  dailyLog: { date: '', count: 0 },
};

function loadStore(): FlashcardStore {
  if (typeof window === 'undefined') return EMPTY_STORE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STORE;
    const parsed = JSON.parse(raw) as Partial<FlashcardStore>;
    return {
      reviews: parsed.reviews ?? {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      dailyLog:
        parsed.dailyLog && typeof parsed.dailyLog.count === 'number'
          ? parsed.dailyLog
          : { date: '', count: 0 },
    };
  } catch {
    return EMPTY_STORE;
  }
}

/**
 * Pure SM-2 spaced-repetition transition tuned for a university exam cram/revision horizon.
 */
export function computeNextSRS(
  prev: CardSRSState | undefined,
  rating: ReviewRating,
  now: number
): CardSRSState {
  const ease = prev?.easeFactor ?? 2.5;
  const reps = prev?.repetitions ?? 0;
  const lapses = prev?.lapses ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  if (rating === 'again') {
    return {
      intervalDays: 0,
      easeFactor: Math.max(1.3, ease - 0.2),
      repetitions: 0,
      lapses: lapses + 1,
      dueAt: now + 1 * MINUTE_MS, // Re-appears right away in current session!
      lastReviewedAt: now,
      lastRating: 'again',
    };
  }

  if (rating === 'hard') {
    const nextInterval = reps === 0 ? 0.5 : Math.max(1, Number((prevInterval * 1.2).toFixed(1)));
    return {
      intervalDays: nextInterval,
      easeFactor: Math.max(1.3, ease - 0.15),
      repetitions: Math.max(1, reps),
      lapses,
      dueAt: now + nextInterval * DAY_MS,
      lastReviewedAt: now,
      lastRating: 'hard',
    };
  }

  if (rating === 'good') {
    let nextInterval: number;
    if (reps === 0) nextInterval = 1;
    else if (reps === 1) nextInterval = 3;
    else nextInterval = Math.max(4, Math.round(prevInterval * ease));
    return {
      intervalDays: nextInterval,
      easeFactor: ease,
      repetitions: reps + 1,
      lapses,
      dueAt: now + nextInterval * DAY_MS,
      lastReviewedAt: now,
      lastRating: 'good',
    };
  }

  // rating === 'easy'
  const nextInterval =
    reps === 0
      ? 4
      : reps === 1
        ? 6
        : Math.max(7, Math.round(prevInterval * ease * 1.3));
  return {
    intervalDays: nextInterval,
    easeFactor: Math.min(3.0, ease + 0.15),
    repetitions: reps + 1,
    lapses,
    dueAt: now + nextInterval * DAY_MS,
    lastReviewedAt: now,
    lastRating: 'easy',
  };
}

export function formatIntervalLabel(intervalDays: number, rating: ReviewRating): string {
  if (rating === 'again' || intervalDays <= 0) return '< 1 min';
  if (intervalDays < 1) return `${Math.round(intervalDays * 24)} hrs`;
  if (intervalDays === 1) return '1 day';
  return `${Math.round(intervalDays)} days`;
}

export function previewRatingLabel(prev: CardSRSState | undefined, rating: ReviewRating): string {
  const simulated = computeNextSRS(prev, rating, 0);
  return formatIntervalLabel(simulated.intervalDays, rating);
}

export function useFlashcards() {
  const [store, setStore] = useState<FlashcardStore>(EMPTY_STORE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStore(loadStore());
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setStore(loadStore());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persist = useCallback((updater: (prev: FlashcardStore) => FlashcardStore) => {
    setStore((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const allCards = useMemo<FlashcardItem[]>(
    () => [...store.customCards, ...BUILTIN_FLASHCARDS],
    [store.customCards]
  );

  const rateCard = useCallback(
    (cardId: string, rating: ReviewRating) => {
      const now = Date.now();
      const today = todayKey();
      persist((prev) => {
        const nextState = computeNextSRS(prev.reviews[cardId], rating, now);
        const dailyCount = prev.dailyLog.date === today ? prev.dailyLog.count + 1 : 1;
        return {
          ...prev,
          reviews: {
            ...prev.reviews,
            [cardId]: nextState,
          },
          dailyLog: { date: today, count: dailyCount },
        };
      });
    },
    [persist]
  );

  const addCustomCard = useCallback(
    (input: {
      deckId: FlashcardDeckId;
      style: FlashcardStyle;
      front: string;
      answer: string;
      memoryTrick: string;
      plainEnglish: string;
      pastPaper?: string;
    }) => {
      const deckToModule: Record<FlashcardDeckId, string> = {
        metabolism: 'metabolism-vitamins',
        nucleic: 'nucleic-acids',
        labs: 'lab-practicals',
        'amino-acids': 'amino-acids',
        proteins: 'protein-structure',
        'carbs-lipids': 'carbohydrates',
        'buffers-atp': 'water-ph-buffers',
      };
      const newCard: FlashcardItem = {
        id: `custom-${Date.now()}`,
        deckId: input.deckId,
        style: input.style,
        front: input.front.trim(),
        answer: input.answer.trim(),
        memoryTrick: input.memoryTrick.trim() || 'Your personal exam hook — refine it after each review!',
        plainEnglish: input.plainEnglish.trim() || 'Explain this out loud in 1 simple sentence without notes.',
        pastPaper: input.pastPaper?.trim() || 'My Custom Card',
        moduleSlug: deckToModule[input.deckId],
        isCustom: true,
      };
      persist((prev) => ({
        ...prev,
        customCards: [newCard, ...prev.customCards],
      }));
      return newCard;
    },
    [persist]
  );

  const deleteCustomCard = useCallback(
    (cardId: string) => {
      persist((prev) => {
        const nextReviews = { ...prev.reviews };
        delete nextReviews[cardId];
        return {
          ...prev,
          customCards: prev.customCards.filter((c) => c.id !== cardId),
          reviews: nextReviews,
        };
      });
    },
    [persist]
  );

  const resetAllReviews = useCallback(() => {
    persist((prev) => ({
      ...prev,
      reviews: {},
      dailyLog: { date: todayKey(), count: 0 },
    }));
  }, [persist]);

  const stats = useMemo(() => {
    const now = hydrated ? Date.now() : 0;
    let dueCount = 0;
    let newCount = 0;
    let masteredCount = 0;
    let weakCount = 0;

    for (const card of allCards) {
      const r = store.reviews[card.id];
      if (!r) {
        newCount++;
      } else {
        if (r.dueAt <= now) dueCount++;
        if (r.repetitions >= 2 && r.intervalDays >= 3) masteredCount++;
        if (r.lastRating === 'again' || r.lastRating === 'hard' || r.lapses > 0) weakCount++;
      }
    }

    const reviewedToday =
      hydrated && store.dailyLog.date === todayKey() ? store.dailyLog.count : 0;

    return {
      total: allCards.length,
      dueCount,
      newCount,
      masteredCount,
      weakCount,
      reviewedToday,
    };
  }, [allCards, store.reviews, store.dailyLog, hydrated]);

  return {
    allCards,
    reviews: store.reviews,
    hydrated,
    stats,
    rateCard,
    addCustomCard,
    deleteCustomCard,
    resetAllReviews,
  };
}
