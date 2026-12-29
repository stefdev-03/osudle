'use client';

import { GuessRow } from '@/components/GuessRow';
import type { EvaluatedGuess } from '@/types/player';

export interface GuessTableProps {
  guesses: EvaluatedGuess[];
  latestGuessId?: string | null;
}

const COLUMNS = [
  'Player',
  'Username',
  'Flag',
  'Devices',
  'Age',
  'Peak Rank',
  'Years Active',
] as const;

export function GuessTable({ guesses, latestGuessId }: GuessTableProps) {
  return (
    <section aria-label="Guess results" className="w-full">
      <div className="mb-2 flex items-center justify-between px-1 text-xs font-semibold text-neutral-950 min-[880px]:hidden dark:text-neutral-200">
        <span>Scroll horizontally to see all 7 columns</span>
        <span aria-hidden="true">→</span>
      </div>

      <div className="relative rounded-xl border border-neutral-900 bg-white/75 dark:border-neutral-700 dark:bg-[#1c1c21]/85">
        <div className="overflow-x-auto rounded-xl">
          <div role="table" aria-label="Player guesses" className="min-w-[820px]">
            <div
              role="rowgroup"
              className="rounded-t-xl bg-white/90 backdrop-blur-sm dark:bg-[#23232a]/90"
            >
              <div role="row" className="grid grid-cols-7 gap-2.5 px-3 py-3">
                {COLUMNS.map((label) => (
                  <div
                    key={label}
                    role="columnheader"
                    className="whitespace-nowrap border-b-2 border-neutral-950 pb-1.5 text-center text-sm font-bold text-neutral-950 dark:border-neutral-200 dark:text-neutral-50"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div role="rowgroup" className="divide-y divide-neutral-200/80 py-1 dark:divide-neutral-800">
              {guesses.length === 0 ? (
                <div className="px-6 py-8 text-center text-sm font-medium text-neutral-950 dark:text-neutral-200">
                  No guesses yet. Type an osu! player&apos;s name above to make your first guess.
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
