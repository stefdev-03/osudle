import { NextRequest, NextResponse } from 'next/server';
import { PLAYERS } from '@/data/players';
import type { PlayerPreview } from '@/types/player';

export const dynamic = 'force-dynamic';

const ALPHABETICAL_COLLATOR = new Intl.Collator('en', {
  sensitivity: 'base',
  ignorePunctuation: true,
});

function compareUsernames(a: string, b: string): number {
  const primary = ALPHABETICAL_COLLATOR.compare(a, b);
  if (primary !== 0) {
    return primary;
  }
  return a.localeCompare(b, 'en');
}

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = (searchParams.get('q') ?? '').trim().toLowerCase();
  const excludeParam = searchParams.get('exclude') ?? '';
  const excludedIds = new Set(
    excludeParam
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean),
  );

  const candidates = PLAYERS.filter((player) => {
    if (excludedIds.has(player.id)) {
      return false;
    }

    if (!query) {
      return true;
    }

    if (player.username.toLowerCase().includes(query)) {
      return true;
    }

    return (
      player.aliases?.some((alias) => alias.toLowerCase().includes(query)) ??
      false
    );
  });

  candidates.sort((a, b) => {
    if (query) {
      const aStarts = a.username.toLowerCase().startsWith(query) ? 0 : 1;
      const bStarts = b.username.toLowerCase().startsWith(query) ? 0 : 1;
      if (aStarts !== bStarts) {
        return aStarts - bStarts;
      }
    }
    return compareUsernames(a.username, b.username);
  });

  const results: PlayerPreview[] = candidates.map(
    ({ id, username, avatarUrl }) => ({
      id,
      username,
      avatarUrl,
    }),
  );

  return NextResponse.json(results);
}
