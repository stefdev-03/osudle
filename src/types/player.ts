export type Device = 'Tablet' | 'Mouse' | 'Keyboard' | 'Keypad' | 'Touchscreen';

export interface OsuPlayer {
  id: string;
  username: string;
  aliases?: string[];
  avatarUrl: string;
  countryCode: string;
  countryName: string;
  devices: Device[];
  age: number;
  peakRank: number;
  activeFrom: number;
  activeTo: number | null;
  playstyle: string;
}

export type CellStatus = 'correct' | 'partial' | 'incorrect';
export type CellDirection = 'higher' | 'lower' | 'none';

export interface PlayerPreview {
  id: string;
  username: string;
  avatarUrl: string;
}

export interface EvaluatedGuess {
  player: Omit<OsuPlayer, 'aliases' | 'playstyle'>;
  statuses: {
    username: CellStatus;
    flag: CellStatus;
    devices: CellStatus;
    age: CellStatus;
    peakRank: CellStatus;
    yearsActive: CellStatus;
  };
  directions: {
    age: CellDirection;
    peakRank: CellDirection;
    yearsActive: CellDirection;
  };
}

export interface MetaResponse {
  date: string;
  maxAttempts: number;
  hintThreshold: number;
}

export interface GuessRequest {
  playerId: string;
  attemptCount: number;
}

export interface GuessResponse {
  isCorrect: boolean;
  guess: EvaluatedGuess;
  hintUnlocked: boolean;
  hint: { playstyle: string } | null;
  revealTarget: OsuPlayer | null;
}

export type GameStatus = 'playing' | 'won' | 'lost';

export interface StoredGameState {
  schemaVersion?: number;
  guesses: EvaluatedGuess[];
  status: GameStatus;
  hintRevealed: boolean;
  hintText: string | null;
  targetReveal: OsuPlayer | null;
}
