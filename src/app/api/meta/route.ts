import { NextResponse } from 'next/server';
import { HINT_THRESHOLD, MAX_ATTEMPTS } from '@/lib/config';
import { getUtcDateString } from '@/lib/daily';
import type { MetaResponse } from '@/types/player';

export const dynamic = 'force-dynamic';

export function GET() {
  const payload: MetaResponse = {
    date: getUtcDateString(),
    maxAttempts: MAX_ATTEMPTS,
    hintThreshold: HINT_THRESHOLD,
  };

  return NextResponse.json(payload);
}
