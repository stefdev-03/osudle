import { NextResponse } from 'next/server';
import {
  HINT_THRESHOLD,
  MAX_ATTEMPTS,
  SECOND_HINT_THRESHOLD,
} from '@/lib/config';
import { getUtcDateString } from '@/lib/daily';
import type { MetaResponse } from '@/types/player';

export const dynamic = 'force-dynamic';

export function GET() {
  const payload: MetaResponse = {
    date: getUtcDateString(),
    maxAttempts: MAX_ATTEMPTS,
    hintThreshold: HINT_THRESHOLD,
    secondHintThreshold: SECOND_HINT_THRESHOLD,
  };

  return NextResponse.json(payload);
}
