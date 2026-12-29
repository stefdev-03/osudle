'use client';

import Image from 'next/image';
import { ResultTile } from '@/components/ResultTile';
import type { CellDirection, CellStatus, EvaluatedGuess } from '@/types/player';

export interface GuessRowProps {
  guess: EvaluatedGuess;
  animate?: boolean;
}

function statusWord(status: CellStatus): string {
  if (status === 'correct') return 'correct';
  if (status === 'partial') return 'partial match';
  return 'incorrect';
}

function directionWord(direction: CellDirection, higherLabel: string, lowerLabel: string): string {
  if (direction === 'higher') return `, target is ${higherLabel}`;
  if (direction === 'lower') return `, target is ${lowerLabel}`;
  return '';
}

function formatYearsActive(activeFrom: number, activeTo: number | null): string {
  if (activeTo === null) {
    return `${activeFrom}–Present`;
  }
  if (activeTo === activeFrom) {
    return `${activeFrom}`;
  }
  return `${activeFrom}–${activeTo}`;
}

export function GuessRow({ guess, animate = true }: GuessRowProps) {
  const { player, statuses, directions } = guess;
  const yearsText = formatYearsActive(player.activeFrom, player.activeTo);
  const devicesText = player.devices.join(', ');
  const flagClass = `fi fi-${player.countryCode.toLowerCase()}`;

  return (
    <div
      role="row"
      className="grid grid-cols-7 gap-2.5 px-3 py-2"
    >
      <div
        role="cell"
        aria-label={`Player avatar for ${player.username}`}
        style={animate ? { animationDelay: '0ms' } : undefined}
        className={[
          'relative aspect-square min-h-[84px] w-full overflow-hidden rounded-lg border-2 border-neutral-950 bg-neutral-200 dark:border-neutral-300 dark:bg-neutral-800',
          animate ? 'animate-tile-reveal' : '',
        ].join(' ')}
      >
        <Image
          src={player.avatarUrl}
          alt={player.username}
          width={120}
          height={120}
          sizes="110px"
          className="h-full w-full object-cover"
        />
      </div>

      <ResultTile
        status={statuses.username}
        revealIndex={1}
        animate={animate}
        ariaLabel={`Username ${player.username}: ${statusWord(statuses.username)}`}
      >
        <span className="w-full truncate whitespace-nowrap text-xs sm:text-sm">
          {player.username}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.flag}
        revealIndex={2}
        animate={animate}
        ariaLabel={`Country ${player.countryName} (${player.countryCode}): ${statusWord(statuses.flag)}`}
      >
        <span
          aria-hidden="true"
          className={`${flagClass} rounded-xs text-2xl shadow-xs`}
        />
        <span className="whitespace-nowrap text-xs tracking-wide">{player.countryCode}</span>
      </ResultTile>

      <ResultTile
        status={statuses.devices}
        revealIndex={3}
        animate={animate}
        ariaLabel={`Devices ${devicesText}: ${statusWord(statuses.devices)}`}
      >
        <span className="w-full whitespace-nowrap text-[10px] leading-tight sm:text-[11px]">
          {devicesText}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.age}
        direction={directions.age}
        revealIndex={4}
        animate={animate}
        ariaLabel={`Age ${player.age}: ${statusWord(statuses.age)}${directionWord(directions.age, 'older', 'younger')}`}
      >
        <span className="whitespace-nowrap text-lg sm:text-xl">{player.age}</span>
      </ResultTile>

      <ResultTile
        status={statuses.peakRank}
        direction={directions.peakRank}
        revealIndex={5}
        animate={animate}
        ariaLabel={`Peak rank #${player.peakRank}: ${statusWord(statuses.peakRank)}${directionWord(directions.peakRank, 'higher rank (closer to #1)', 'lower rank')}`}
      >
        <span className="whitespace-nowrap text-base sm:text-lg">#{player.peakRank}</span>
      </ResultTile>

      <ResultTile
        status={statuses.yearsActive}
        direction={directions.yearsActive}
        revealIndex={6}
        animate={animate}
        ariaLabel={`Years active ${yearsText}: ${statusWord(statuses.yearsActive)}${directionWord(directions.yearsActive, 'started later', 'started earlier')}`}
      >
        <span className="w-full whitespace-nowrap text-[11px] sm:text-xs">
          {yearsText}
        </span>
      </ResultTile>
    </div>
  );
}
