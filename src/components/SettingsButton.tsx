'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const THEME_STORAGE_KEY = 'osudle-theme';
const THEME_EVENT = 'osudle-theme-change';

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): boolean {
  return document.documentElement.classList.contains('dark');
}

function getServerSnapshot(): boolean {
  return false;
}

export function SettingsButton() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      switchRef.current?.focus();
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

  function handleToggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle('dark', nextIsDark);
    try {
      window.localStorage.setItem(
        THEME_STORAGE_KEY,
        nextIsDark ? 'dark' : 'light',
      );
    } catch {
      // Ignore storage write failures (e.g. private browsing).
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open settings"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        title="Settings"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-950 transition-colors hover:text-[#e00076] active:scale-95 dark:text-neutral-100 dark:hover:text-[#ff4da6]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.325 2.317a1.75 1.75 0 0 1 3.35 0l.26.854a1.75 1.75 0 0 0 2.573 1.066l.775-.448a1.75 1.75 0 0 1 2.37 2.37l-.448.775a1.75 1.75 0 0 0 1.066 2.573l.854.26a1.75 1.75 0 0 1 0 3.35l-.854.26a1.75 1.75 0 0 0-1.066 2.573l.448.775a1.75 1.75 0 0 1-2.37 2.37l-.775-.448a1.75 1.75 0 0 0-2.573 1.066l-.26.854a1.75 1.75 0 0 1-3.35 0l-.26-.854a1.75 1.75 0 0 0-2.573-1.066l-.775.448a1.75 1.75 0 0 1-2.37-2.37l.448-.775a1.75 1.75 0 0 0-1.066-2.573l-.854-.26a1.75 1.75 0 0 1 0-3.35l.854-.26a1.75 1.75 0 0 0 1.066-2.573l-.448-.775a1.75 1.75 0 0 1 2.37-2.37l.775.448a1.75 1.75 0 0 0 2.573-1.066l.26-.854ZM12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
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
            aria-labelledby="settings-modal-title"
            className="w-full max-w-[336px] overflow-hidden rounded-[1px] border-2 border-neutral-950 bg-white shadow-xl dark:bg-[#1c1c21]"
          >
            <div className="flex items-center justify-between border-b-2 border-neutral-950 bg-[#e00076] px-0.5">
              <span aria-hidden="true" className="h-11 w-11 shrink-0" />
              <h2
                id="settings-modal-title"
                className="text-sm font-black tracking-wide text-white uppercase"
              >
                Settings
              </h2>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setIsOpen(false)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1px] text-white transition-colors hover:bg-[#c20066] active:bg-[#a30056] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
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

            <div className="px-4 py-3.5 sm:px-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0 text-neutral-950 dark:text-neutral-100"
                  >
                    <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a.75.75 0 0 0-.96-.96A9.5 9.5 0 1 0 21.96 15.46a.75.75 0 0 0-.96-.96Z" />
                  </svg>
                  <span
                    id="setting-dark-mode-label"
                    className="min-w-0 text-sm font-bold text-neutral-950 dark:text-neutral-50"
                  >
                    Dark mode
                  </span>
                </div>

                <button
                  ref={switchRef}
                  type="button"
                  role="switch"
                  aria-checked={isDark}
                  aria-labelledby="setting-dark-mode-label"
                  onClick={handleToggleTheme}
                  className="flex min-h-[44px] shrink-0 items-center rounded-full px-0.5"
                >
                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-7 w-13 items-center rounded-full p-1 transition-colors ${
                      isDark
                        ? 'bg-[#e00076] hover:bg-[#c20066]'
                        : 'bg-[#827b6e] hover:bg-[#6f695d] dark:bg-[#71717a] dark:hover:bg-[#82828c]'
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full bg-white shadow-xs motion-safe:transition-transform motion-safe:duration-150 ${
                        isDark ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
