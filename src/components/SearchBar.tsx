'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { PlayerPreview } from '@/types/player';

export interface SearchBarProps {
  excludedIds: string[];
  disabled?: boolean;
  isSubmitting?: boolean;
  onSelectPlayer: (player: PlayerPreview) => void;
}

export function SearchBar({
  excludedIds,
  disabled = false,
  isSubmitting = false,
  onSelectPlayer,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PlayerPreview[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const keyboardNavigatingRef = useRef(false);
  const inputId = useId();
  const listboxId = useId();

  const excludedKey = excludedIds.join(',');
  const isLocked = disabled || isSubmitting;

  useEffect(() => {
    if (!isOpen || isLocked) {
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const params = new URLSearchParams();
        if (query.trim()) {
          params.set('q', query.trim());
        }
        if (excludedKey) {
          params.set('exclude', excludedKey);
        }

        const response = await fetch(`/api/players?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = (await response.json()) as PlayerPreview[];
        setResults(data);
        keyboardNavigatingRef.current = false;
        setHighlightedIndex(data.length > 0 ? 0 : -1);
        if (listboxRef.current) {
          listboxRef.current.scrollTop = 0;
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        console.error('Failed to fetch player suggestions:', err);
        setResults([]);
        setHighlightedIndex(-1);
        setErrorMessage('Could not load players. Try typing again.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, excludedKey, isOpen, isLocked]);

  useEffect(() => {
    if (!isOpen || !keyboardNavigatingRef.current || highlightedIndex < 0) {
      return;
    }
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    keyboardNavigatingRef.current = false;
  }, [highlightedIndex, isOpen]);

  useEffect(() => {
    function handleOutsidePointer(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsidePointer);
    return () => {
      document.removeEventListener('mousedown', handleOutsidePointer);
    };
  }, []);

  function selectPlayer(player: PlayerPreview) {
    if (isLocked) return;
    onSelectPlayer(player);
    setQuery('');
    setResults([]);
    setHighlightedIndex(-1);
    setIsOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (isLocked) return;

    if (event.key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (results.length > 0) {
        keyboardNavigatingRef.current = true;
        setHighlightedIndex((prev) => (prev + 1) % results.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (results.length > 0) {
        keyboardNavigatingRef.current = true;
        setHighlightedIndex((prev) =>
          prev <= 0 ? results.length - 1 : prev - 1,
        );
      }
      return;
    }

    if (event.key === 'Enter' && isOpen && results.length > 0) {
      event.preventDefault();
      const targetIndex = highlightedIndex >= 0 ? highlightedIndex : 0;
      const chosen = results[targetIndex];
      if (chosen) {
        selectPlayer(chosen);
      }
    }
  }

  const activeOptionId =
    isOpen && highlightedIndex >= 0 && results[highlightedIndex]
      ? `${listboxId}-option-${results[highlightedIndex].id}`
      : undefined;

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-md">
      <label
        htmlFor={inputId}
        className="sr-only"
      >
        Guess an osu! player
      </label>

      <div className="relative flex items-center">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck={false}
          disabled={isLocked}
          value={query}
          aria-expanded={isOpen && !isLocked}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          placeholder={disabled ? 'Game finished for today' : 'Guess an osu! player'}
          onFocus={() => {
            if (!isLocked) {
              setIsOpen(true);
            }
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            if (!isOpen) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          className="min-h-[46px] w-full rounded-sm border-2 border-neutral-950 bg-white px-4 py-2.5 text-base text-neutral-950 placeholder:text-neutral-800/80 transition-colors hover:border-neutral-800 focus:border-[#e00076] focus:outline-none focus-visible:border-[#e00076] focus-visible:outline-none disabled:border-neutral-400 disabled:bg-neutral-200/70 disabled:text-neutral-950 dark:border-neutral-400 dark:bg-[#1c1c21] dark:text-neutral-50 dark:placeholder:text-neutral-400 dark:hover:border-neutral-200 dark:focus:border-[#ff4da6] dark:focus-visible:border-[#ff4da6] dark:disabled:border-neutral-700 dark:disabled:bg-neutral-900 dark:disabled:text-neutral-400"
        />

        {query && !isLocked && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-1.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-sm font-bold text-neutral-950 hover:bg-neutral-100 active:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:active:bg-neutral-700"
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      {isOpen && !isLocked && (
        <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-md border-2 border-neutral-950 bg-white shadow-lg dark:border-neutral-400 dark:bg-[#1c1c21]">
          {isLoading ? (
            <div
              role="status"
              className="px-4 py-3 text-sm font-semibold text-neutral-950 dark:text-neutral-200"
            >
              Searching players...
            </div>
          ) : errorMessage ? (
            <div
              role="alert"
              className="px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-300"
            >
              {errorMessage}
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-3 text-sm font-medium text-neutral-950 dark:text-neutral-200">
              {query.trim()
                ? `No players match "${query.trim()}".`
                : 'No unguessed players remaining.'}
            </div>
          ) : (
            <ul
              ref={listboxRef}
              id={listboxId}
              role="listbox"
              aria-label="Matching osu! players"
              className="max-h-[284px] overflow-y-auto overscroll-contain divide-y divide-neutral-200 dark:divide-neutral-800"
            >
              {results.map((player, index) => {
                const isHighlighted = index === highlightedIndex;
                return (
                  <li
                    key={player.id}
                    ref={(el) => {
                      optionRefs.current[index] = el;
                    }}
                    id={`${listboxId}-option-${player.id}`}
                    role="option"
                    aria-selected={isHighlighted}
                    className={
                      isHighlighted
                        ? 'bg-[#fdf2f7] dark:bg-[#3a1626]'
                        : 'bg-white dark:bg-[#1c1c21]'
                    }
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      onMouseEnter={() => {
                        keyboardNavigatingRef.current = false;
                        setHighlightedIndex(index);
                      }}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectPlayer(player)}
                      className="flex min-h-[52px] w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-[#fdf2f7] active:bg-[#fce7f1] dark:hover:bg-[#3a1626] dark:active:bg-[#4c1c32]"
                    >
                      <Image
                        src={player.avatarUrl}
                        alt=""
                        width={40}
                        height={40}
                        sizes="40px"
                        className="h-10 w-10 shrink-0 rounded-sm border border-neutral-300 object-cover dark:border-neutral-700"
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-bold text-neutral-950 dark:text-neutral-50">
                        {player.username}
                      </span>
                      {isHighlighted && (
                        <span className="shrink-0 whitespace-nowrap text-xs font-bold text-[#e00076] dark:text-[#ff4da6]">
                          Enter
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
