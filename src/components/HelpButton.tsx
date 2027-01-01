'use client';

import { useEffect, useRef, useState } from 'react';

export function HelpButton() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      closeRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialogRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="How to play"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="How to play"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-950 transition-colors hover:text-[#e00076] active:scale-95 dark:text-neutral-100 dark:hover:text-[#ff4da6]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.5 9.25a2.6 2.6 0 0 1 5.05.9c0 1.7-2.55 2.1-2.55 3.6" />
          <circle cx="12" cy="17" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-modal-title"
            className="flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-md border-2 border-neutral-950 bg-white shadow-xl dark:border-neutral-400 dark:bg-[#1c1c21]"
          >
            <div className="flex shrink-0 items-center justify-between border-b-2 border-neutral-950 bg-[#e6007a] px-0.5">
              <span aria-hidden="true" className="h-11 w-11 shrink-0" />
              <h2
                id="help-modal-title"
                className="text-sm font-black tracking-wide text-white uppercase"
              >
                How to Play
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close how to play"
                onClick={() => setIsOpen(false)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-white transition-colors hover:bg-[#cc006b] active:bg-[#b3005e] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto px-5 py-4 text-sm text-neutral-900 dark:text-neutral-200">
              <p className="leading-relaxed">
                Guess today&apos;s featured <strong className="font-bold text-neutral-950 dark:text-white">osu!</strong> player in up to{' '}
                <strong className="font-bold text-neutral-950 dark:text-white">12 attempts</strong>. Each guess reveals how close you are across five clues. A new player resets daily at 00:00 UTC.
              </p>

              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wide text-neutral-950 uppercase dark:text-white">
                  Tile Colors
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 rounded-xs bg-[#16a34a]"
                    />
                    <span>
                      <strong className="font-bold text-neutral-950 dark:text-white">Green (Exact):</strong>{' '}
                      Matches today&apos;s player.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 rounded-xs bg-[#e68a00]"
                    />
                    <span>
                      <strong className="font-bold text-neutral-950 dark:text-white">Orange (Partial):</strong>{' '}
                      Shared input device, or within 100pp on Top Play.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 rounded-xs bg-[#dc2626]"
                    />
                    <span>
                      <strong className="font-bold text-neutral-950 dark:text-white">Red (Incorrect):</strong>{' '}
                      No match for that clue.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wide text-neutral-950 uppercase dark:text-white">
                  Direction Arrows
                </h3>
                <ul className="space-y-1.5 text-sm">
                  <li>
                    <strong className="font-bold text-neutral-950 dark:text-white">Top Play:</strong>{' '}
                    ▲ means higher pp, ▼ means lower pp.
                  </li>
                  <li>
                    <strong className="font-bold text-neutral-950 dark:text-white">Peak Rank:</strong>{' '}
                    ▲ means a higher rank (closer to #1), ▼ means a lower rank.
                  </li>
                  <li>
                    <strong className="font-bold text-neutral-950 dark:text-white">Registered:</strong>{' '}
                    ▲ means registered in a later year (newer account), ▼ means registered in an earlier year (older account).
                  </li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-black tracking-wide text-neutral-950 uppercase dark:text-white">
                  Hints
                </h3>
                <p className="leading-relaxed">
                  After <strong className="font-bold text-neutral-950 dark:text-white">4 tries</strong>, the Playstyle hint unlocks above the search bar. After <strong className="font-bold text-neutral-950 dark:text-white">9 tries</strong>, the Signature Map hint unlocks to reveal one of the player&apos;s most famous scores.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
