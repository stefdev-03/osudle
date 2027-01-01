'use client';

import { useEffect, useMemo, useState } from 'react';
import { GameOverModal } from '@/components/GameOverModal';
import { GuessTable } from '@/components/GuessTable';
import { HintPanel } from '@/components/HintPanel';
import { SearchBar } from '@/components/SearchBar';
import type {
  EvaluatedGuess,
  GameStatus,
  GuessRequest,
  GuessResponse,
  MetaResponse,
  OsuPlayer,
  PlayerPreview,
  StoredGameState,
} from '@/types/player';

const STORAGE_SCHEMA_VERSION = 8;

function storageKeyForDate(date: string): string {
  return `osudle-${date}`;
}

function readStoredState(date: string): StoredGameState | null {
  try {
    const key = storageKeyForDate(date);
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredGameState>;
    if (
      parsed.schemaVersion !== STORAGE_SCHEMA_VERSION ||
      !Array.isArray(parsed.guesses)
    ) {
      window.localStorage.removeItem(key);
      return null;
    }
    const status: GameStatus =
      parsed.status === 'won' || parsed.status === 'lost' ? parsed.status : 'playing';
    return {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      guesses: parsed.guesses,
      status,
      hintRevealed: Boolean(parsed.hintRevealed),
      hintText: typeof parsed.hintText === 'string' ? parsed.hintText : null,
      secondHintRevealed: Boolean(parsed.secondHintRevealed),
      secondHintText:
        typeof parsed.secondHintText === 'string' ? parsed.secondHintText : null,
      targetReveal: parsed.targetReveal ?? null,
    };
  } catch {
    return null;
  }
}

function writeStoredState(date: string, state: StoredGameState): void {
  try {
    window.localStorage.setItem(
      storageKeyForDate(date),
      JSON.stringify({ ...state, schemaVersion: STORAGE_SCHEMA_VERSION }),
    );
  } catch {
    // Ignore storage quota or private-browsing write failures.
  }
}

export function OsudleGame() {
  const [meta, setMeta] = useState<MetaResponse | null>(null);
  const [metaLoading, setMetaLoading] = useState(true);
  const [metaError, setMetaError] = useState<string | null>(null);
  const [metaAttempt, setMetaAttempt] = useState(0);

  const [guesses, setGuesses] = useState<EvaluatedGuess[]>([]);
  const [status, setStatus] = useState<GameStatus>('playing');
  const [hintRevealed, setHintRevealed] = useState(false);
  const [hintText, setHintText] = useState<string | null>(null);
  const [secondHintRevealed, setSecondHintRevealed] = useState(false);
  const [secondHintText, setSecondHintText] = useState<string | null>(null);
  const [targetReveal, setTargetReveal] = useState<OsuPlayer | null>(null);

  const [latestGuessId, setLatestGuessId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMeta() {
      try {
        const response = await fetch('/api/meta', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Meta request failed with status ${response.status}`);
        }
        const data = (await response.json()) as MetaResponse;
        if (controller.signal.aborted) return;

        setMeta(data);

        const saved = readStoredState(data.date);
        if (saved) {
          setGuesses(saved.guesses);
          setStatus(saved.status);
          setHintRevealed(saved.hintRevealed);
          setHintText(saved.hintText);
          setSecondHintRevealed(saved.secondHintRevealed);
          setSecondHintText(saved.secondHintText);
          setTargetReveal(saved.targetReveal);
          setLatestGuessId(null);
          setModalOpen(saved.status !== 'playing' && saved.targetReveal !== null);
        } else {
          setGuesses([]);
          setStatus('playing');
          setHintRevealed(false);
          setHintText(null);
          setSecondHintRevealed(false);
          setSecondHintText(null);
          setTargetReveal(null);
          setLatestGuessId(null);
          setModalOpen(false);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error('Failed to load game metadata:', err);
        setMetaError(
          'Could not load today\u2019s puzzle. Check your connection and try again.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setMetaLoading(false);
        }
      }
    }

    void fetchMeta();

    return () => {
      controller.abort();
    };
  }, [metaAttempt]);

  function handleRetryMeta() {
    setMetaLoading(true);
    setMetaError(null);
    setMetaAttempt((count) => count + 1);
  }

  const excludedIds = useMemo(
    () => guesses.map((entry) => entry.player.id),
    [guesses],
  );

  async function handleSelectPlayer(player: PlayerPreview) {
    if (!meta || status !== 'playing' || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload: GuessRequest = {
        playerId: player.id,
        attemptCount: guesses.length + 1,
      };

      const response = await fetch('/api/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Guess request failed with status ${response.status}`);
      }

      const data = (await response.json()) as GuessResponse;
      const nextGuesses = [data.guess, ...guesses];
      const nextStatus: GameStatus = data.isCorrect
        ? 'won'
        : nextGuesses.length >= meta.maxAttempts
          ? 'lost'
          : 'playing';
      const nextHintText = data.hint?.playstyle ?? hintText;
      const nextSecondHintText =
        data.secondHint?.signatureMap ?? secondHintText;
      const nextTargetReveal = data.revealTarget ?? targetReveal;

      setGuesses(nextGuesses);
      setStatus(nextStatus);
      setHintText(nextHintText);
      setSecondHintText(nextSecondHintText);
      setTargetReveal(nextTargetReveal);
      setLatestGuessId(data.guess.player.id);

      writeStoredState(meta.date, {
        guesses: nextGuesses,
        status: nextStatus,
        hintRevealed,
        hintText: nextHintText,
        secondHintRevealed,
        secondHintText: nextSecondHintText,
        targetReveal: nextTargetReveal,
      });

      if (nextStatus !== 'playing' && nextTargetReveal) {
        setModalOpen(true);
      }
    } catch (err) {
      console.error('Failed to submit guess:', err);
      setSubmitError('Could not submit your guess. Try selecting the player again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleRevealHint() {
    if (!meta || !hintText) return;
    setHintRevealed(true);
    writeStoredState(meta.date, {
      guesses,
      status,
      hintRevealed: true,
      hintText,
      secondHintRevealed,
      secondHintText,
      targetReveal,
    });
  }

  function handleRevealSecondHint() {
    if (!meta || !secondHintText) return;
    setSecondHintRevealed(true);
    writeStoredState(meta.date, {
      guesses,
      status,
      hintRevealed,
      hintText,
      secondHintRevealed: true,
      secondHintText,
      targetReveal,
    });
  }

  if (metaLoading) {
    return (
      <div
        role="status"
        className="mx-auto w-fit max-w-full rounded-sm border border-neutral-900 bg-white px-5 py-4 text-center text-sm font-semibold text-neutral-950 dark:border-neutral-700 dark:bg-[#1c1c21] dark:text-neutral-100"
      >
        Loading today&apos;s osu!dle...
      </div>
    );
  }

  if (metaError || !meta) {
    return (
      <div
        role="alert"
        className="mx-auto flex w-fit max-w-full flex-col items-center gap-3 rounded-sm border border-red-700 bg-white px-5 py-4 text-center dark:border-red-500 dark:bg-[#1c1c21]"
      >
        <p className="text-sm font-semibold text-red-700 dark:text-red-300">
          {metaError ?? 'Could not initialize the game.'}
        </p>
        <button
          type="button"
          onClick={handleRetryMeta}
          className="min-h-[44px] whitespace-nowrap rounded-sm border-2 border-neutral-950 bg-white px-4 py-2 text-sm font-bold text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white active:bg-neutral-800 dark:border-neutral-300 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
        >
          Retry
        </button>
      </div>
    );
  }

  const hintUnlocked = guesses.length >= meta.hintThreshold && hintText !== null;
  const secondHintUnlocked =
    guesses.length >= meta.secondHintThreshold && secondHintText !== null;

  return (
    <>
      <div className="flex flex-col gap-4">
        <HintPanel
          attemptsUsed={guesses.length}
          maxAttempts={meta.maxAttempts}
          hintThreshold={meta.hintThreshold}
          hintUnlocked={hintUnlocked}
          hintRevealed={hintRevealed}
          hintText={hintText}
          onRevealHint={handleRevealHint}
          secondHintThreshold={meta.secondHintThreshold}
          secondHintUnlocked={secondHintUnlocked}
          secondHintRevealed={secondHintRevealed}
          secondHintText={secondHintText}
          onRevealSecondHint={handleRevealSecondHint}
        />

        <SearchBar
          excludedIds={excludedIds}
          disabled={status !== 'playing'}
          isSubmitting={isSubmitting}
          onSelectPlayer={handleSelectPlayer}
        />

        {submitError && (
          <div
            role="alert"
            className="mx-auto flex w-fit max-w-full items-center gap-3 rounded-sm border border-red-700 bg-red-50 px-4 py-2 text-sm font-semibold text-red-900 dark:border-red-700 dark:bg-red-950/60 dark:text-red-200"
          >
            <span>{submitError}</span>
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setSubmitError(null)}
              className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm font-bold text-red-900 hover:bg-red-100 dark:text-red-200 dark:hover:bg-red-900/50"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        )}

        {status !== 'playing' && targetReveal && (
          <div className="mx-auto flex w-fit max-w-full items-center justify-center gap-4 rounded-sm border-2 border-neutral-950 bg-white px-3.5 py-2 dark:border-neutral-400 dark:bg-[#1c1c21]">
            <p className="whitespace-nowrap text-sm font-bold text-neutral-950 dark:text-neutral-50">
              {status === 'won'
                ? `Solved in ${guesses.length} / ${meta.maxAttempts} tries.`
                : `Today\u2019s player was ${targetReveal.username}.`}
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="min-h-[44px] shrink-0 whitespace-nowrap rounded-sm bg-[#e6007a] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#cc006b] active:bg-[#b3005e]"
            >
              View Results
            </button>
          </div>
        )}
      </div>

      <GuessTable guesses={guesses} latestGuessId={latestGuessId} />

      <section
        aria-label="Color and arrow legend"
        className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-md border border-neutral-900 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-950 dark:border-neutral-700 dark:bg-[#1c1c21] dark:text-neutral-100"
      >
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-xs bg-[#16a34a]" />
          Exact
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-xs bg-[#e68a00]" />
          Partial
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-xs bg-[#dc2626]" />
          Incorrect
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap text-neutral-950 dark:text-neutral-100">
          <span aria-hidden="true">▲</span>
          Higher
        </span>
        <span className="flex items-center gap-1.5 whitespace-nowrap text-neutral-950 dark:text-neutral-100">
          <span aria-hidden="true">▼</span>
          Lower
        </span>
      </section>

      {status !== 'playing' && targetReveal && (
        <GameOverModal
          isOpen={modalOpen}
          status={status}
          target={targetReveal}
          guesses={guesses}
          maxAttempts={meta.maxAttempts}
          date={meta.date}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
