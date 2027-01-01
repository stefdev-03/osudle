'use client';

import { GuessRow } from '@/components/GuessRow';
import type { EvaluatedGuess } from '@/types/player';

export interface GuessTableProps {
  guesses: EvaluatedGuess[];
  latestGuessId?: string | null;
}

const COLUMNS = [
  'Player',
  'Flag',
  'Devices',
  'Top Play',
  'Peak Rank',
  'Registered Account',
] as const;

export function GuessTable({ guesses, latestGuessId }: GuessTableProps) {
  return (
    <section aria-label="Guess results" className="mx-auto w-full max-w-[548px]">
      <div className="relative rounded-md border border-neutral-900 bg-white/75 dark:border-neutral-700 dark:bg-[#1c1c21]/85">
        <div className="overflow-x-auto rounded-md">
          <div role="table" aria-label="Player guesses" className="min-w-[468px]">
            <div
              role="rowgroup"
              className="rounded-t-md bg-white/90 backdrop-blur-sm dark:bg-[#23232a]/90"
            >
              <div role="row" className="grid grid-cols-6 items-end gap-1.5 px-2.5 py-2.5">
                {COLUMNS.map((label) => (
                  <div
                    key={label}
                    role="columnheader"
                    className="border-b-2 border-neutral-950 pb-1.5 text-center text-[11px] leading-tight font-bold text-neutral-950 sm:text-xs dark:border-neutral-200 dark:text-neutral-50"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div role="rowgroup" className="divide-y divide-neutral-200/80 py-1 dark:divide-neutral-800">
              {guesses.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs font-medium text-neutral-950 sm:text-sm dark:text-neutral-200">
                  No guesses yet. Search for an osu! player above to start.
                </div>
              ) : (
                guesses.map((guess) => (
                  <GuessRow
                    key={guess.player.id}
                    guess={guess}
                    animate={
                      latestGuessId === undefined ||
                      latestGuessId === guess.player.id
                    }
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
