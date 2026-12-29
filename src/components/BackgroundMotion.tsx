'use client';

import type { CSSProperties } from 'react';
import { useSyncExternalStore } from 'react';
import {
  getReducedMotionServerSnapshot,
  getReducedMotionSnapshot,
  subscribeReducedMotion,
} from '@/lib/preferences';

type ShapeKind = 'triangle' | 'triangle-echo' | 'ring' | 'ring-arc';

interface MotionShape {
  id: string;
  kind: ShapeKind;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  accent?: boolean;
  startRotate: number;
  endRotate: number;
  driftX: string;
  staticTop: string;
  staticLeft: string;
  showInStatic?: boolean;
}

const SHAPES: readonly MotionShape[] = [
  {
    id: 'tri-1',
    kind: 'triangle',
    left: '6%',
    size: 56,
    duration: 38,
    delay: -6,
    opacity: 0.9,
    startRotate: -14,
    endRotate: 22,
    driftX: '14vw',
    staticTop: '14%',
    staticLeft: '7%',
    showInStatic: true,
  },
  {
    id: 'ring-1',
    kind: 'ring-arc',
    left: '16%',
    size: 82,
    duration: 46,
    delay: -24,
    opacity: 0.85,
    accent: true,
    startRotate: 12,
    endRotate: 64,
    driftX: '18vw',
    staticTop: '68%',
    staticLeft: '9%',
    showInStatic: true,
  },
  {
    id: 'tri-2',
    kind: 'triangle-echo',
    left: '28%',
    size: 42,
    duration: 34,
    delay: -19,
    opacity: 0.75,
    startRotate: 18,
    endRotate: -16,
    driftX: '12vw',
    staticTop: '82%',
    staticLeft: '24%',
  },
  {
    id: 'ring-2',
    kind: 'ring',
    left: '38%',
    size: 52,
    duration: 42,
    delay: -31,
    opacity: 0.7,
    startRotate: 0,
    endRotate: 30,
    driftX: '15vw',
    staticTop: '22%',
    staticLeft: '32%',
  },
  {
    id: 'tri-3',
    kind: 'triangle',
    left: '52%',
    size: 68,
    duration: 48,
    delay: -11,
    opacity: 0.8,
    startRotate: 8,
    endRotate: 42,
    driftX: '16vw',
    staticTop: '76%',
    staticLeft: '54%',
  },
  {
    id: 'ring-3',
    kind: 'ring-arc',
    left: '64%',
    size: 60,
    duration: 40,
    delay: -28,
    opacity: 0.8,
    startRotate: -25,
    endRotate: 35,
    driftX: '14vw',
    staticTop: '16%',
    staticLeft: '72%',
    showInStatic: true,
  },
  {
    id: 'tri-4',
    kind: 'triangle-echo',
    left: '76%',
    size: 74,
    duration: 44,
    delay: -4,
    opacity: 0.9,
    accent: true,
    startRotate: -20,
    endRotate: 18,
    driftX: '12vw',
    staticTop: '62%',
    staticLeft: '84%',
    showInStatic: true,
  },
  {
    id: 'ring-4',
    kind: 'ring',
    left: '86%',
    size: 46,
    duration: 36,
    delay: -22,
    opacity: 0.85,
    startRotate: 0,
    endRotate: -28,
    driftX: '10vw',
    staticTop: '28%',
    staticLeft: '88%',
    showInStatic: true,
  },
  {
    id: 'tri-5',
    kind: 'triangle',
    left: '11%',
    size: 34,
    duration: 32,
    delay: -15,
    opacity: 0.65,
    startRotate: 28,
    endRotate: -12,
    driftX: '15vw',
    staticTop: '44%',
    staticLeft: '4%',
    showInStatic: true,
  },
  {
    id: 'ring-5',
    kind: 'ring',
    left: '23%',
    size: 64,
    duration: 50,
    delay: -39,
    opacity: 0.65,
    startRotate: 0,
    endRotate: 24,
    driftX: '16vw',
    staticTop: '50%',
    staticLeft: '18%',
  },
  {
    id: 'tri-6',
    kind: 'triangle',
    left: '45%',
    size: 38,
    duration: 35,
    delay: -26,
    opacity: 0.75,
    accent: true,
    startRotate: -10,
    endRotate: 26,
    driftX: '13vw',
    staticTop: '10%',
    staticLeft: '86%',
    showInStatic: true,
  },
  {
    id: 'ring-6',
    kind: 'ring-arc',
    left: '70%',
    size: 90,
    duration: 52,
    delay: -17,
    opacity: 0.7,
    startRotate: 30,
    endRotate: -20,
    driftX: '14vw',
    staticTop: '80%',
    staticLeft: '78%',
    showInStatic: true,
  },
  {
    id: 'tri-7',
    kind: 'triangle-echo',
    left: '92%',
    size: 48,
    duration: 39,
    delay: -33,
    opacity: 0.75,
    startRotate: 14,
    endRotate: -22,
    driftX: '10vw',
    staticTop: '48%',
    staticLeft: '92%',
  },
  {
    id: 'ring-7',
    kind: 'ring',
    left: '2%',
    size: 40,
    duration: 37,
    delay: -29,
    opacity: 0.7,
    startRotate: 0,
    endRotate: 20,
    driftX: '16vw',
    staticTop: '86%',
    staticLeft: '12%',
  },
];

function ShapeGlyph({ kind }: { kind: ShapeKind }) {
  if (kind === 'triangle') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M32 7 L57 52 Q58 54 55.5 54 L8.5 54 Q6 54 7 52 Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'triangle-echo') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M32 6 L58 53 Q59 55 56.5 55 L7.5 55 Q5 55 6 53 Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M32 19 L47 46 L17 46 Z"
          fill="currentColor"
          fillOpacity="0.28"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'ring-arc') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="20"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="2.25"
        />
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="34 18 14 22"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="currentColor"
        strokeWidth="2.25"
      />
      <circle
        cx="32"
        cy="32"
        r="5"
        fill="currentColor"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function BackgroundMotion() {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  if (isReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {SHAPES.filter((shape) => shape.showInStatic).map((shape) => (
          <div
            key={shape.id}
            style={{
              top: shape.staticTop,
              left: shape.staticLeft,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              opacity: shape.opacity,
              transform: `rotate(${shape.startRotate}deg)`,
              color: shape.accent
                ? 'var(--bg-motif-accent)'
                : 'var(--bg-motif-neutral)',
            }}
            className="absolute"
          >
            <ShapeGlyph kind={shape.kind} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {SHAPES.map((shape) => {
        const style = {
          left: shape.left,
          width: `${shape.size}px`,
          height: `${shape.size}px`,
          color: shape.accent
            ? 'var(--bg-motif-accent)'
            : 'var(--bg-motif-neutral)',
          animationDuration: `${shape.duration}s`,
          animationDelay: `${shape.delay}s`,
          '--motif-opacity': String(shape.opacity),
          '--motif-rot-start': `${shape.startRotate}deg`,
          '--motif-rot-end': `${shape.endRotate}deg`,
          '--motif-drift-x': shape.driftX,
        } as CSSProperties;

        return (
          <div
            key={shape.id}
            style={style}
            className="bg-motion-item absolute bottom-[-110px]"
          >
            <ShapeGlyph kind={shape.kind} />
          </div>
        );
      })}
    </div>
  );
}
