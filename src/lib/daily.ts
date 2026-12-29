import { createHash } from 'node:crypto';
import { PLAYERS } from '@/data/players';
import type { OsuPlayer } from '@/types/player';

export function getUtcDateString(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function getDailyTarget(utcDate: string = getUtcDateString()): OsuPlayer {
  const seed = process.env.DAILY_SEED ?? 'default-seed';
  const digest = createHash('sha256').update(`${utcDate}:${seed}`).digest();
  const index = digest.readUInt32BE(0) % PLAYERS.length;
  return PLAYERS[index];
}
