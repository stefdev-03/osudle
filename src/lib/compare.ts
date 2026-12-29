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

function compareAge(
  guessAge: number,
  targetAge: number,
): { status: CellStatus; direction: CellDirection } {
  if (guessAge === targetAge) {
    return { status: 'correct', direction: 'none' };
  }
  return {
    status: 'incorrect',
    direction: targetAge > guessAge ? 'higher' : 'lower',
  };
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

function compareYearsActive(
  guessFrom: number,
  guessTo: number | null,
  targetFrom: number,
  targetTo: number | null,
): { status: CellStatus; direction: CellDirection } {
  if (guessFrom === targetFrom) {
    if (guessTo === targetTo) {
      return { status: 'correct', direction: 'none' };
    }
    return { status: 'partial', direction: 'none' };
  }
  return {
    status: 'incorrect',
    direction: targetFrom > guessFrom ? 'higher' : 'lower',
  };
}

export function evaluateGuess(
  guess: OsuPlayer,
  target: OsuPlayer,
): EvaluatedGuess {
  const { aliases: _aliases, playstyle: _playstyle, ...publicPlayer } = guess;
  void _aliases;
  void _playstyle;

  const age = compareAge(guess.age, target.age);
  const peakRank = comparePeakRank(guess.peakRank, target.peakRank);
  const yearsActive = compareYearsActive(
    guess.activeFrom,
    guess.activeTo,
    target.activeFrom,
    target.activeTo,
  );

  return {
    player: publicPlayer,
    statuses: {
      username: guess.id === target.id ? 'correct' : 'incorrect',
      flag: guess.countryCode === target.countryCode ? 'correct' : 'incorrect',
      devices: compareDevices(guess.devices, target.devices),
      age: age.status,
      peakRank: peakRank.status,
      yearsActive: yearsActive.status,
    },
    directions: {
      age: age.direction,
      peakRank: peakRank.direction,
      yearsActive: yearsActive.direction,
    },
  };
}
