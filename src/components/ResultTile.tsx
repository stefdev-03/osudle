'use client';

import type { ReactNode } from 'react';
import type { CellDirection, CellStatus } from '@/types/player';

export interface ResultTileProps {
  status: CellStatus;
  direction?: CellDirection;
  revealIndex?: number;
  animate?: boolean;
  ariaLabel: string;
  children: ReactNode;
}

const STATUS_BG: Record<CellStatus, string> = {
  correct: 'bg-[#16a34a] border-[#117a37]',
  partial: 'bg-[#e68a00] border-[#b86d00]',
  incorrect: 'bg-[#dc2626] border-[#a81818]',
};

export function ResultTile({
  status,
  direction = 'none',
  revealIndex = 0,
  animate = true,
  ariaLabel,
  children,
}: ResultTileProps) {
  const showArrow = status !== 'correct' && direction !== 'none';

  return (
    <div
      role="cell"
      aria-label={ariaLabel}
      style={animate ? { animationDelay: `${revealIndex * 120}ms` } : undefined}
      className={[
        'relative flex aspect-square min-h-[84px] w-full items-center justify-center overflow-hidden rounded-lg border-2 px-1.5 py-2 text-center text-white select-none',
        STATUS_BG[status],
        animate ? 'animate-tile-reveal' : '',
      ].join(' ')}
    >
      {showArrow && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 m-auto h-[78%] w-[78%] fill-black/30"
        >
          {direction === 'higher' ? (
            <polygon points="50,10 92,84 8,84" />
          ) : (
            <polygon points="8,16 92,16 50,90" />
          )}
        </svg>
      )}
      <div className="relative z-10 flex w-full min-w-0 flex-col items-center justify-center gap-1 font-bold leading-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
        {children}
      </div>
    </div>
  );
}
