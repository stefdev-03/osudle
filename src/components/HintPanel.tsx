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
      className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-3"
    >
      <div className="flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[1px] border border-neutral-900 bg-white px-4 py-2 dark:border-neutral-700 dark:bg-[#1c1c21]">
        <span className="text-sm font-semibold text-neutral-950 dark:text-neutral-200">
          Attempts:
        </span>
        <span className="text-base font-bold text-neutral-950 tabular-nums dark:text-white">
          {attemptsUsed} / {maxAttempts}
        </span>
      </div>

      {hintRevealed && hintText ? (
        <div className="flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[1px] border border-neutral-900 bg-white px-4 py-2 text-sm dark:border-neutral-700 dark:bg-[#1c1c21]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4 shrink-0 text-[#e00076] dark:text-[#ff4da6]"
          >
            <path d="M17 10h-1V7a4 4 0 0 0-7.87-1 .75.75 0 0 0 1.46.36A2.5 2.5 0 0 1 14.5 7v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Z" />
          </svg>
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
          aria-label="Reveal playstyle hint"
          title="Reveal playstyle hint"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1px] border-2 border-[#e00076] bg-white text-[#e00076] transition-colors hover:bg-[#e00076] hover:text-white active:bg-[#c20066] dark:border-[#ff4da6] dark:bg-[#1c1c21] dark:text-[#ff4da6] dark:hover:bg-[#e00076] dark:hover:text-white dark:active:bg-[#c20066]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M17 10h-1V7a4 4 0 0 0-7.87-1 .75.75 0 0 0 1.46.36A2.5 2.5 0 0 1 14.5 7v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Z" />
          </svg>
        </button>
      ) : (
        <button
          type="button"
          disabled
          aria-label={`Playstyle hint locked. Unlocks in ${guessesUntilHint} ${guessesUntilHint === 1 ? 'guess' : 'guesses'}.`}
          title={`Unlocks in ${guessesUntilHint} ${guessesUntilHint === 1 ? 'guess' : 'guesses'}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1px] border border-neutral-400 bg-neutral-100 text-[#525252] dark:border-neutral-700 dark:bg-[#1c1c21] dark:text-[#a1a1aa]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3.5 8V7a3.5 3.5 0 1 1 7 0v3h-7Z"
            />
          </svg>
        </button>
      )}
    </section>
  );
}
