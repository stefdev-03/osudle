import { NextRequest, NextResponse } from 'next/server';
import { PLAYERS } from '@/data/players';
import { evaluateGuess } from '@/lib/compare';
import {
  HINT_THRESHOLD,
  MAX_ATTEMPTS,
  SECOND_HINT_THRESHOLD,
} from '@/lib/config';
import { getDailyTarget } from '@/lib/daily';
import type { GuessRequest, GuessResponse } from '@/types/player';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  let body: Partial<GuessRequest>;
  try {
    body = (await request.json()) as Partial<GuessRequest>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { playerId, attemptCount } = body;

  if (typeof playerId !== 'string' || !playerId.trim()) {
    return NextResponse.json(
      { error: 'playerId must be a non-empty string' },
      { status: 400 },
    );
  }

  if (
    typeof attemptCount !== 'number' ||
    !Number.isInteger(attemptCount) ||
    attemptCount < 1
  ) {
    return NextResponse.json(
      { error: 'attemptCount must be a positive integer' },
      { status: 400 },
    );
  }

  const guessedPlayer = PLAYERS.find((player) => player.id === playerId);
  if (!guessedPlayer) {
    return NextResponse.json({ error: 'Player not found' }, { status: 404 });
  }

  const target = getDailyTarget();
  const isCorrect = guessedPlayer.id === target.id;
  const guess = evaluateGuess(guessedPlayer, target);
  const hintUnlocked = attemptCount >= HINT_THRESHOLD;
  const secondHintUnlocked = attemptCount >= SECOND_HINT_THRESHOLD;
  const shouldReveal = isCorrect || attemptCount >= MAX_ATTEMPTS;

  const payload: GuessResponse = {
    isCorrect,
    guess,
    hintUnlocked,
    hint: hintUnlocked ? { playstyle: target.playstyle } : null,
    secondHintUnlocked,
    secondHint: secondHintUnlocked
      ? { signatureMap: target.signatureMap }
      : null,
    revealTarget: shouldReveal ? target : null,
  };

  return NextResponse.json(payload);
}
