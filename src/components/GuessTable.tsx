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
      <div className="mb-2 flex items-center justify-between px-1 text-xs font-medium text-neutral-600 lg:hidden">
        <span>Scroll horizontally to see all 7 columns</span>
        <span aria-hidden="true">→</span>
      </div>

      <div className="relative rounded-xl border border-neutral-300 bg-white/60">
        <div className="overflow-x-auto rounded-xl">
          <div role="table" aria-label="Player guesses" className="min-w-[820px]">
            <div
              role="rowgroup"
              className="rounded-t-xl bg-white/75 backdrop-blur-sm"
            >
              <div role="row" className="grid grid-cols-7 gap-2.5 px-3 py-3">
                {COLUMNS.map((label) => (
                  <div
                    key={label}
                    role="columnheader"
                    className="border-b-2 border-neutral-900 pb-1.5 text-center text-sm font-bold text-neutral-900"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div role="rowgroup" className="divide-y divide-neutral-200/80 py-1">
              {guesses.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-neutral-700">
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
