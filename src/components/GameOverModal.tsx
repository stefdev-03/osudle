'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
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
      statusToSquare(g.statuses.username),
      statusToSquare(g.statuses.flag),
      statusToSquare(g.statuses.devices),
      statusToSquare(g.statuses.age),
      statusToSquare(g.statuses.peakRank),
      statusToSquare(g.statuses.yearsActive),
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
        onClose();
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
        role="dialog"
        aria-modal="true"
        aria-labelledby="gameover-modal-title"
        className="w-full max-w-md rounded-xl border-2 border-neutral-900 bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="gameover-modal-title"
              className="text-xl font-extrabold text-neutral-900"
            >
              {status === 'won' ? "You found today's player" : 'Out of attempts'}
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              {status === 'won'
                ? `Solved in ${guesses.length} of ${maxAttempts} ${guesses.length === 1 ? 'try' : 'tries'}.`
                : `You used all ${maxAttempts} attempts for ${date}.`}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close results dialog"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-neutral-300 text-lg font-bold text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3.5">
          <Image
            src={target.avatarUrl}
            alt={target.username}
            width={80}
            height={80}
            sizes="80px"
            className="h-20 w-20 shrink-0 rounded-lg border-2 border-neutral-900 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-extrabold text-neutral-900">
              {target.username}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-neutral-700">
              <span aria-hidden="true" className={`${flagClass} rounded-xs`} />
              <span className="truncate">{target.countryName}</span>
            </p>
            <p className="mt-1 text-xs font-medium text-neutral-600">
              Peak #{target.peakRank} · {target.playstyle}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-lg border border-neutral-200 px-4 py-3">
          <span className="text-sm font-semibold text-neutral-700">
            Next player in (UTC)
          </span>
          <span className="text-base font-extrabold text-neutral-900 tabular-nums">
            {countdown}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[44px] flex-1 rounded-lg bg-[#c8195b] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a6144b] active:bg-[#8c103f]"
          >
            {copyState === 'copied' ? 'Results copied' : 'Share Results'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg border-2 border-neutral-900 bg-white px-4 py-2.5 text-sm font-bold text-neutral-900 transition-colors hover:bg-neutral-100 active:bg-neutral-200"
          >
            View Board
          </button>
        </div>

        {copyState === 'error' && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700">
            Could not access the clipboard in this browser.
          </p>
        )}
      </div>
    </div>
  );
}
