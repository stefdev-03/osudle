'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { CellStatus, EvaluatedGuess, OsuPlayer } from '@/types/player';

export interface GameOverModalProps {
  isOpen: boolean;
  status: 'won' | 'lost';
  target: OsuPlayer;
  guesses: EvaluatedGuess[];
  maxAttempts: number;
  date: string;
  onClose: () => void;
}

function statusToSquare(status: CellStatus): string {
  if (status === 'correct') return '🟩';
  if (status === 'partial') return '🟧';
  return '🟥';
}

function buildShareText(
  date: string,
  status: 'won' | 'lost',
  guesses: EvaluatedGuess[],
  maxAttempts: number,
): string {
  const score = status === 'won' ? `${guesses.length}/${maxAttempts}` : `X/${maxAttempts}`;
  // Guesses are stored newest-first; reverse so shared grids read chronologically.
  const chronological = [...guesses].reverse();
  const rows = chronological.map((g) =>
    [
      statusToSquare(g.statuses.flag),
      statusToSquare(g.statuses.devices),
      statusToSquare(g.statuses.topPlayPp),
      statusToSquare(g.statuses.peakRank),
      statusToSquare(g.statuses.registeredYear),
    ].join(''),
  );

  return [`osu!dle ${date} ${score}`, ...rows].join('\n');
}

function formatUtcCountdown(nowMs: number): string {
  const now = new Date(nowMs);
  const nextMidnight = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0,
  );
  const diffSeconds = Math.max(0, Math.floor((nextMidnight - nowMs) / 1000));
  const hours = String(Math.floor(diffSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((diffSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(diffSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

export function GameOverModal({
  isOpen,
  status,
  target,
  guesses,
  maxAttempts,
  date,
  onClose,
}: GameOverModalProps) {
  const [countdown, setCountdown] = useState(() => formatUtcCountdown(Date.now()));
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const dialogRef = useRef<HTMLDivElement>(null);
  const shareButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    shareButtonRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const interval = window.setInterval(() => {
      setCountdown(formatUtcCountdown(Date.now()));
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialogRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  async function handleShare() {
    const shareText = buildShareText(date, status, guesses, maxAttempts);
    try {
      await navigator.clipboard.writeText(shareText);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      setCopyState('error');
    }
  }

  const flagClass = `fi fi-${target.countryCode.toLowerCase()}`;
  const statusSummary =
    status === 'won'
      ? `Solved in ${guesses.length} of ${maxAttempts} tries`
      : `Out of attempts (${maxAttempts}/${maxAttempts})`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gameover-modal-title"
        aria-describedby="gameover-modal-status"
        className="relative w-full max-w-[380px] rounded-md border-2 border-neutral-950 bg-white px-5 pt-5 pb-6 shadow-xl sm:px-6 sm:pt-6 dark:border-neutral-400 dark:bg-[#1c1c21]"
      >
        <button
          type="button"
          aria-label="Close results dialog"
          onClick={onClose}
          className="absolute top-2.5 right-2.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-xl font-bold text-neutral-950 transition-colors hover:bg-neutral-100 active:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:active:bg-neutral-700"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="flex flex-col items-center text-center">
          <p
            id="gameover-modal-status"
            className="text-xs font-bold text-neutral-700 dark:text-neutral-300"
          >
            {statusSummary}
          </p>

          <Image
            src={target.avatarUrl}
            alt={target.username}
            width={112}
            height={112}
            sizes="112px"
            className="mt-3.5 h-28 w-28 rounded-sm border-2 border-neutral-950 object-cover dark:border-neutral-300"
          />

          <h2
            id="gameover-modal-title"
            className="mt-3.5 max-w-full truncate font-title text-2xl font-black tracking-tight text-neutral-950 dark:text-neutral-50"
          >
            {target.username}
          </h2>

          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-bold text-neutral-800 dark:text-neutral-200">
            <span>Peak #{target.peakRank}</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                title={target.countryName}
                className={`${flagClass} rounded-xs shadow-sm shadow-black/25`}
              />
              <span>{target.countryName}</span>
            </span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-base font-bold text-neutral-800 dark:text-neutral-200">
            Next guess in
          </p>
          <p className="mt-1 font-title text-3xl font-black tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50">
            {countdown}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            ref={shareButtonRef}
            type="button"
            onClick={handleShare}
            className="min-h-[44px] whitespace-nowrap rounded-sm bg-[#e6007a] px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#cc006b] active:bg-[#b3005e]"
          >
            {copyState === 'copied' ? 'Result copied' : 'Share Result'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] whitespace-nowrap rounded-sm border-2 border-neutral-950 bg-white px-3 py-2.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-neutral-100 active:bg-neutral-200 dark:border-neutral-300 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:active:bg-neutral-700"
          >
            View Board
          </button>
        </div>

        {copyState === 'error' && (
          <p role="alert" className="mt-2.5 text-center text-xs font-semibold text-red-700 dark:text-red-300">
            Could not access the clipboard in this browser.
          </p>
        )}
      </div>
    </div>
  );
}
