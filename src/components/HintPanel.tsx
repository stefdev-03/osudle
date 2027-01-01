'use client';

export interface HintPanelProps {
  attemptsUsed: number;
  maxAttempts: number;
  hintThreshold: number;
  hintUnlocked: boolean;
  hintRevealed: boolean;
  hintText: string | null;
  onRevealHint: () => void;
  secondHintThreshold: number;
  secondHintUnlocked: boolean;
  secondHintRevealed: boolean;
  secondHintText: string | null;
  onRevealSecondHint: () => void;
}

const STREAM_NOTES = [
  {
    cx: 67,
    cy: 22.5,
    fill: '#dc2626',
    numeralPath:
      'M-1.8-1.9C-1.3-2.8-.4-3.1.4-3.1 1.5-3.1 2.1-2.4 2.1-1.6 2.1-.7 1.3-.1 0-.1 1.5-.1 2.2.6 2.2 1.6 2.2 2.5 1.4 3.1.2 3.1-.9 3.1-1.7 2.7-1.9 1.9',
  },
  {
    cx: 44,
    cy: 14,
    fill: '#16a34a',
    numeralPath:
      'M-1.9-1.6C-1.9-2.7-1-3.1.1-3.1 1.3-3.1 2-2.4 2-1.4 2-.4 1.1.4-2 3.1H2.1',
  },
  {
    cx: 21,
    cy: 23,
    fill: '#2563eb',
    numeralPath: 'M-1.2-1.8.3-3.1v6.2M-1.4 3.1H2',
  },
] as const;

function StreamIcon({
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
      {STREAM_NOTES.map((note) => (
        <g key={note.cx} transform={`translate(${note.cx} ${note.cy})`}>
          <circle
            r="10.2"
            fill={note.fill}
            stroke="#18181b"
            strokeWidth={1.3}
          />
          <circle
            r="8.4"
            fill="none"
            stroke="#ffffff"
            strokeWidth={1.15}
          />
          <path
            d={note.numeralPath}
            fill="none"
            stroke="#ffffff"
            strokeWidth={0.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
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
  secondHintThreshold,
  secondHintUnlocked,
  secondHintRevealed,
  secondHintText,
  onRevealSecondHint,
}: HintPanelProps) {
  const guessesUntilHint = Math.max(0, hintThreshold - attemptsUsed);
  const guessesUntilSecondHint = Math.max(0, secondHintThreshold - attemptsUsed);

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

        {secondHintRevealed && secondHintText ? (
          <div className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border-2 border-[#e00076] bg-[#faf8f5] px-3 py-3 text-center dark:border-[#ff4da6] dark:bg-[#17171c]">
            <StreamIcon />
            <p className="text-balance text-xs font-extrabold leading-snug text-neutral-950 sm:text-sm dark:text-white">
              {secondHintText}
            </p>
          </div>
        ) : secondHintUnlocked ? (
          <button
            type="button"
            onClick={onRevealSecondHint}
            aria-label="Reveal signature map hint"
            title="Reveal signature map hint"
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border-2 border-[#e6007a] bg-[#faf8f5] px-3 py-3 text-center text-[#cc006b] transition-colors hover:bg-[#e6007a] hover:text-white active:bg-[#b3005e] dark:border-[#ff4da6] dark:bg-[#17171c] dark:text-[#ff66b2] dark:hover:bg-[#e6007a] dark:hover:text-white dark:active:bg-[#cc006b]"
          >
            <StreamIcon />
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.02em]">
              Reveal Signature Map
            </span>
          </button>
        ) : (
          <button
            type="button"
            disabled
            aria-label={`Signature map hint locked. Unlocks in ${guessesUntilSecondHint} ${guessesUntilSecondHint === 1 ? 'try' : 'tries'}.`}
            title={`Unlocks in ${guessesUntilSecondHint} ${guessesUntilSecondHint === 1 ? 'try' : 'tries'}`}
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-md border border-neutral-300 bg-[#faf8f5] px-3 py-3 text-center text-neutral-600 dark:border-neutral-700 dark:bg-[#17171c] dark:text-neutral-400"
          >
            <StreamIcon muted />
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.02em]">
              Signature Map in {guessesUntilSecondHint}{' '}
              {guessesUntilSecondHint === 1 ? 'Try' : 'Tries'}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
