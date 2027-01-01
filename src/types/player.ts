export type Device = 'Tablet' | 'Mouse' | 'Keyboard' | 'Touchscreen';

export interface OsuPlayer {
  id: string;
  username: string;
  aliases?: string[];
  avatarUrl: string;
  countryCode: string;
  countryName: string;
  devices: Device[];
  topPlayPp: number;
  peakRank: number;
  registeredYear: number;
  playstyle: string;
  signatureMap: string;
}

export type CellStatus = 'correct' | 'partial' | 'incorrect';
export type CellDirection = 'higher' | 'lower' | 'none';

export interface PlayerPreview {
  id: string;
  username: string;
  avatarUrl: string;
}

export interface EvaluatedGuess {
  player: Omit<OsuPlayer, 'aliases' | 'playstyle' | 'signatureMap'>;
  statuses: {
    flag: CellStatus;
    devices: CellStatus;
    topPlayPp: CellStatus;
    peakRank: CellStatus;
    registeredYear: CellStatus;
  };
  directions: {
    topPlayPp: CellDirection;
    peakRank: CellDirection;
    registeredYear: CellDirection;
  };
}

export interface MetaResponse {
  date: string;
  maxAttempts: number;
  hintThreshold: number;
  secondHintThreshold: number;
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
  secondHintUnlocked: boolean;
  secondHint: { signatureMap: string } | null;
  revealTarget: OsuPlayer | null;
}

export type GameStatus = 'playing' | 'won' | 'lost';

export interface StoredGameState {
  schemaVersion?: number;
  guesses: EvaluatedGuess[];
  status: GameStatus;
  hintRevealed: boolean;
  hintText: string | null;
  secondHintRevealed: boolean;
  secondHintText: string | null;
  targetReveal: OsuPlayer | null;
}
