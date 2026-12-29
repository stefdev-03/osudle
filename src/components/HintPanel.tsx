'use client';

export interface HintPanelProps {
  attemptsUsed: number;
  maxAttempts: number;
  hintThreshold: number;
  hintUnlocked: boolean;
  hintRevealed: boolean;
  hintText: string | null;
  onRevealHint: () => void;
}

export function HintPanel({
  attemptsUsed,
  maxAttempts,
  hintThreshold,
  hintUnlocked,
  hintRevealed,
  hintText,
  onRevealHint,
}: HintPanelProps) {
  const guessesUntilHint = Math.max(0, hintThreshold - attemptsUsed);

  return (
    <section
      aria-label="Attempts and playstyle hint"
      className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl border border-neutral-900 bg-white px-4 py-2 dark:border-neutral-700 dark:bg-[#1c1c21]"
    >
      <div className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap">
        <span className="text-sm font-semibold text-neutral-950 dark:text-neutral-200">
          Attempts:
        </span>
        <span className="text-base font-bold text-neutral-950 tabular-nums dark:text-white">
          {attemptsUsed} / {maxAttempts}
        </span>
      </div>

      <span
        aria-hidden="true"
        className="hidden h-5 w-px bg-neutral-300 sm:block dark:bg-neutral-700"
      />

      <div className="flex shrink-0 items-center">
        {hintRevealed && hintText ? (
          <div className="flex items-baseline gap-1.5 whitespace-nowrap text-sm">
            <span className="font-semibold text-neutral-950 dark:text-neutral-200">
              Playstyle:
            </span>
            <span className="font-bold text-neutral-950 dark:text-white">
              {hintText}
            </span>
          </div>
        ) : hintUnlocked ? (
          <button
            type="button"
            onClick={onRevealHint}
            className="min-h-[44px] whitespace-nowrap rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 text-sm font-bold text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-white active:bg-neutral-800 dark:border-neutral-300 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
          >
            Show Hint
          </button>
        ) : (
          <p className="whitespace-nowrap text-xs font-semibold text-neutral-900 dark:text-neutral-300">
            Playstyle hint unlocks in {guessesUntilHint}{' '}
            {guessesUntilHint === 1 ? 'guess' : 'guesses'}
          </p>
        )}
      </div>
    </section>
  );
}
