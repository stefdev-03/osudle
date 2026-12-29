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

export function GuessRow({ guess, animate = true }: GuessRowProps) {
  const { player, statuses, directions } = guess;
  const devicesText = player.devices.join(', ');
  const flagClass = `fi fi-${player.countryCode.toLowerCase()}`;

  return (
    <div
      role="row"
      className="grid grid-cols-6 gap-2.5 px-3 py-2"
    >
      <div
        role="cell"
        aria-label={`Player ${player.username}`}
        title={player.username}
        style={animate ? { animationDelay: '0ms' } : undefined}
        className={[
          'relative aspect-square min-h-[84px] w-full overflow-hidden rounded-sm border-2 border-neutral-950 bg-neutral-200 dark:border-white dark:bg-neutral-800',
          animate ? 'animate-tile-reveal' : '',
        ].join(' ')}
      >
        <Image
          src={player.avatarUrl}
          alt={player.username}
          width={140}
          height={140}
          sizes="140px"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-neutral-950/85 px-1.5 py-0.5 text-center text-xs font-bold text-white">
          {player.username}
        </span>
      </div>

      <ResultTile
        status={statuses.flag}
        revealIndex={1}
        animate={animate}
        ariaLabel={`Country ${player.countryName} (${player.countryCode}): ${statusWord(statuses.flag)}`}
      >
        <span
          aria-hidden="true"
          className={`${flagClass} rounded-xs text-2xl shadow-[0_2px_6px_rgba(0,0,0,0.45)]`}
        />
        <span className="whitespace-nowrap text-xs tracking-wide">{player.countryCode}</span>
      </ResultTile>

      <ResultTile
        status={statuses.devices}
        revealIndex={2}
        animate={animate}
        ariaLabel={`Devices ${devicesText}: ${statusWord(statuses.devices)}`}
      >
        <span className="w-full whitespace-nowrap text-[10px] leading-tight sm:text-[11px]">
          {devicesText}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.topPlayPp}
        direction={directions.topPlayPp}
        revealIndex={3}
        animate={animate}
        ariaLabel={`Top play ${player.topPlayPp}pp: ${statusWord(statuses.topPlayPp)}${directionWord(directions.topPlayPp, 'higher pp', 'lower pp')}`}
      >
        <span className="whitespace-nowrap text-sm tabular-nums sm:text-base">
          {player.topPlayPp}pp
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.peakRank}
        direction={directions.peakRank}
        revealIndex={4}
        animate={animate}
        ariaLabel={`Peak rank #${player.peakRank}: ${statusWord(statuses.peakRank)}${directionWord(directions.peakRank, 'higher rank (closer to #1)', 'lower rank')}`}
      >
        <span className="whitespace-nowrap text-base sm:text-lg">#{player.peakRank}</span>
      </ResultTile>

      <ResultTile
        status={statuses.registeredYear}
        direction={directions.registeredYear}
        revealIndex={5}
        animate={animate}
        ariaLabel={`Registered account ${player.registeredYear}: ${statusWord(statuses.registeredYear)}${directionWord(directions.registeredYear, 'registered in a later year', 'registered in an earlier year')}`}
      >
        <span className="whitespace-nowrap text-base tabular-nums sm:text-lg">
          {player.registeredYear}
        </span>
      </ResultTile>
    </div>
  );
}
