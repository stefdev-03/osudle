import type {
  CellDirection,
  CellStatus,
  Device,
  EvaluatedGuess,
  OsuPlayer,
} from '@/types/player';

function compareDevices(guess: Device[], target: Device[]): CellStatus {
  const guessSet = new Set(guess);
  const targetSet = new Set(target);

  if (
    guessSet.size === targetSet.size &&
    [...guessSet].every((device) => targetSet.has(device))
  ) {
    return 'correct';
  }

  if ([...guessSet].some((device) => targetSet.has(device))) {
    return 'partial';
  }

  return 'incorrect';
}

const TOP_PLAY_PP_CLOSE_THRESHOLD = 100;

function compareTopPlayPp(
  guessPp: number,
  targetPp: number,
): { status: CellStatus; direction: CellDirection } {
  if (guessPp === targetPp) {
    return { status: 'correct', direction: 'none' };
  }
  const direction: CellDirection = targetPp > guessPp ? 'higher' : 'lower';
  if (Math.abs(targetPp - guessPp) <= TOP_PLAY_PP_CLOSE_THRESHOLD) {
    return { status: 'partial', direction };
  }
  return { status: 'incorrect', direction };
}

function comparePeakRank(
  guessRank: number,
  targetRank: number,
): { status: CellStatus; direction: CellDirection } {
  if (guessRank === targetRank) {
    return { status: 'correct', direction: 'none' };
  }
  return {
    status: 'incorrect',
    direction: targetRank < guessRank ? 'higher' : 'lower',
  };
}

function compareRegisteredYear(
  guessYear: number,
  targetYear: number,
): { status: CellStatus; direction: CellDirection } {
  if (guessYear === targetYear) {
    return { status: 'correct', direction: 'none' };
  }
  return {
    status: 'incorrect',
    direction: targetYear > guessYear ? 'higher' : 'lower',
  };
}

export function evaluateGuess(
  guess: OsuPlayer,
  target: OsuPlayer,
): EvaluatedGuess {
  const {
    aliases: _aliases,
    playstyle: _playstyle,
    signatureMap: _signatureMap,
    ...publicPlayer
  } = guess;
  void _aliases;
  void _playstyle;
  void _signatureMap;

  const topPlayPp = compareTopPlayPp(guess.topPlayPp, target.topPlayPp);
  const peakRank = comparePeakRank(guess.peakRank, target.peakRank);
  const registeredYear = compareRegisteredYear(
    guess.registeredYear,
    target.registeredYear,
  );

  return {
    player: publicPlayer,
    statuses: {
      flag: guess.countryCode === target.countryCode ? 'correct' : 'incorrect',
      devices: compareDevices(guess.devices, target.devices),
      topPlayPp: topPlayPp.status,
      peakRank: peakRank.status,
      registeredYear: registeredYear.status,
    },
    directions: {
      topPlayPp: topPlayPp.direction,
      peakRank: peakRank.direction,
      registeredYear: registeredYear.direction,
    },
  };
}
