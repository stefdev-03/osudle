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

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? 'h-7 w-7 shrink-0'}
    >
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

const MOD_HEX_PATH =
  'M-7-9h14q2 0 3 1.7l2.6 5.6q.9 1.7 0 3.4L10 7.3Q9 9 7 9H-7q-2 0-3-1.7l-2.6-5.6q-.9-1.7 0-3.4L-10-7.3Q-9-9-7-9Z';

function ModIcon({
  muted = false,
  className,
}: {
  muted?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 38"
      className={[
        'h-9 w-[84px] shrink-0 transition-all',
        muted ? 'grayscale opacity-65' : '',
        className ?? '',
      ].join(' ')}
    >
      {/* 1: Hidden (left, tilted along arc) */}
      <g transform="translate(17 24) rotate(-14)">
        <path
          d={MOD_HEX_PATH}
          fill="#f5b82e"
          stroke="#18181b"
          strokeWidth={1.4}
        />
        <path
          d="M-6.2 0C-4.4-3-2.2-4.2 0-4.2S4.4-3 6.2 0C4.4 3 2.2 4.2 0 4.2S-4.4 3-6.2 0Z"
          fill="none"
          stroke="#18181b"
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <circle cx="0" cy="0" r="1.8" fill="#18181b" />
      </g>

      {/* 3: Hard Rock (right, tilted along arc) */}
      <g transform="translate(71 24) rotate(14)">
        <path
          d={MOD_HEX_PATH}
          fill="#ef4460"
          stroke="#18181b"
          strokeWidth={1.4}
        />
        <path
          d="M-6.2 4.2-2.4-3.6.4.8 3.1-4.2 6.2 4.2Z"
          fill="#18181b"
          stroke="#18181b"
          strokeWidth={0.8}
          strokeLinejoin="round"
        />
      </g>

      {/* 2: Double Time (center, top of arc) */}
      <g transform="translate(44 13)">
        <path
          d={MOD_HEX_PATH}
          fill="#6e85ff"
          stroke="#18181b"
          strokeWidth={1.4}
        />
        <path
          d="M-4.8-3.6-.6 0l-4.2 3.6M1.2-3.6 5.4 0 1.2 3.6"
          fill="none"
          stroke="#18181b"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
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
      aria-label="Attempts and hints"
      className="mx-auto w-full max-w-md rounded-md border border-neutral-900 bg-white px-4 py-4 dark:border-neutral-700 dark:bg-[#1c1c21]"
    >
      <div className="flex items-center justify-center gap-1.5 text-center">
        <span className="text-sm font-semibold text-neutral-950 dark:text-neutral-200">
          Attempts:
        </span>
        <span className="text-base font-extrabold text-neutral-950 tabular-nums dark:text-white">
          {attemptsUsed} / {maxAttempts}
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-3.5">
        {hintRevealed && hintText ? (
          <div className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border-2 border-[#e00076] bg-[#faf8f5] px-3 py-3 text-center dark:border-[#ff4da6] dark:bg-[#17171c]">
            <ModIcon />
            <p className="text-sm font-extrabold text-neutral-950 dark:text-white">
              {hintText}
            </p>
          </div>
        ) : hintUnlocked ? (
          <button
            type="button"
            onClick={onRevealHint}
            aria-label="Reveal playstyle hint"
            title="Reveal playstyle hint"
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border-2 border-[#e6007a] bg-[#faf8f5] px-3 py-3 text-center text-[#cc006b] transition-colors hover:bg-[#e6007a] hover:text-white active:bg-[#b3005e] dark:border-[#ff4da6] dark:bg-[#17171c] dark:text-[#ff66b2] dark:hover:bg-[#e6007a] dark:hover:text-white dark:active:bg-[#cc006b]"
          >
            <ModIcon />
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.02em]">
              Reveal Playstyle Hint
            </span>
          </button>
        ) : (
          <button
            type="button"
            disabled
            aria-label={`Playstyle hint locked. Unlocks in ${guessesUntilHint} ${guessesUntilHint === 1 ? 'try' : 'tries'}.`}
            title={`Unlocks in ${guessesUntilHint} ${guessesUntilHint === 1 ? 'try' : 'tries'}`}
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border border-neutral-300 bg-[#faf8f5] px-3 py-3 text-center text-neutral-600 dark:border-neutral-700 dark:bg-[#17171c] dark:text-neutral-400"
          >
            <ModIcon muted />
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.02em]">
              Playstyle Hint in {guessesUntilHint}{' '}
              {guessesUntilHint === 1 ? 'Try' : 'Tries'}
            </span>
          </button>
        )}

        {/* TODO: Wire second hint once hint type and unlock threshold are defined. */}
        <button
          type="button"
          disabled
          aria-label="Second hint locked. Coming soon."
          title="Coming soon"
          className="flex min-h-[104px] flex-col items-center justify-center gap-2.5 rounded-md border border-neutral-300 bg-[#faf8f5] px-3 py-3.5 text-center text-neutral-600 dark:border-neutral-700 dark:bg-[#17171c] dark:text-neutral-400"
        >
          <LockIcon className="h-7 w-7 shrink-0 opacity-75" />
          <span className="text-xs font-bold uppercase leading-snug tracking-[0.02em]">
            Second Hint
            <br />
            Coming Soon
          </span>
        </button>
      </div>
    </section>
  );
}
