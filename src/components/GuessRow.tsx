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
      className="grid grid-cols-6 gap-1.5 px-2.5 py-1.5"
    >
      <div
        role="cell"
        aria-label={`Player ${player.username}`}
        title={player.username}
        style={animate ? { animationDelay: '0ms' } : undefined}
        className={[
          'relative aspect-square min-h-[68px] w-full overflow-hidden rounded-sm border-2 border-neutral-950 bg-neutral-200 dark:border-white dark:bg-neutral-800',
          animate ? 'animate-tile-reveal' : '',
        ].join(' ')}
      >
        <Image
          src={player.avatarUrl}
          alt={player.username}
          width={140}
          height={140}
          sizes="(max-width: 640px) 72px, 84px"
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-neutral-950/85 px-1 py-0.5 text-center text-[10px] font-bold text-white sm:text-[11px]">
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
          className={`${flagClass} rounded-xs text-lg shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:text-xl`}
        />
        <span className="whitespace-nowrap text-[10px] tracking-wide sm:text-[11px]">
          {player.countryCode}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.devices}
        revealIndex={2}
        animate={animate}
        ariaLabel={`Devices ${devicesText}: ${statusWord(statuses.devices)}`}
      >
        <span className="flex w-full flex-col items-center justify-center text-[10px] leading-tight sm:text-[11px]">
          {player.devices.map((device) => (
            <span key={device} className="max-w-full truncate">
              {device}
            </span>
          ))}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.topPlayPp}
        direction={directions.topPlayPp}
        revealIndex={3}
        animate={animate}
        ariaLabel={`Top play ${player.topPlayPp}pp: ${statusWord(statuses.topPlayPp)}${directionWord(directions.topPlayPp, 'higher pp', 'lower pp')}`}
      >
        <span className="whitespace-nowrap text-xs tabular-nums sm:text-[13px]">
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
        <span className="whitespace-nowrap text-sm tabular-nums sm:text-base">
          #{player.peakRank}
        </span>
      </ResultTile>

      <ResultTile
        status={statuses.registeredYear}
        direction={directions.registeredYear}
        revealIndex={5}
        animate={animate}
        ariaLabel={`Registered account ${player.registeredYear}: ${statusWord(statuses.registeredYear)}${directionWord(directions.registeredYear, 'registered in a later year', 'registered in an earlier year')}`}
      >
        <span className="whitespace-nowrap text-sm tabular-nums sm:text-base">
          {player.registeredYear}
        </span>
      </ResultTile>
    </div>
  );
}
