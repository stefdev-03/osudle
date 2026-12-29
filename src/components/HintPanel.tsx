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
      className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-xl border border-neutral-300 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-baseline gap-2">
        <span className="text-sm font-semibold text-neutral-700">Attempts:</span>
        <span className="text-base font-bold text-neutral-900 tabular-nums">
          {attemptsUsed} / {maxAttempts}
        </span>
      </div>

      <div className="min-w-0">
        {hintRevealed && hintText ? (
          <div className="rounded-lg border border-neutral-900 bg-neutral-100 px-3 py-2 text-sm">
            <span className="font-semibold text-neutral-700">Playstyle: </span>
            <span className="font-bold text-neutral-900">{hintText}</span>
          </div>
        ) : hintUnlocked ? (
          <button
            type="button"
            onClick={onRevealHint}
            className="min-h-[44px] w-full rounded-lg border-2 border-neutral-900 bg-white px-4 py-2 text-sm font-bold text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white active:bg-neutral-800 sm:w-auto"
          >
            Show Hint
          </button>
        ) : (
          <p className="text-xs font-medium text-neutral-600">
            Playstyle hint unlocks in {guessesUntilHint}{' '}
            {guessesUntilHint === 1 ? 'guess' : 'guesses'}
          </p>
        )}
      </div>
    </section>
  );
}
