"use client";

import { useEffect, useRef } from "react";

type Props = {
  label: string;
  currentLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onRotateHold?: () => void;
  onRotateHoldReverse?: () => void;
};

export default function OptionSwitcher({
  label,
  currentLabel,
  onPrev,
  onNext,
  onRotateHold,
  onRotateHoldReverse,
}: Props) {
  const rotateIntervalRef = useRef<number | null>(null);

  const stopRotate = () => {
    if (rotateIntervalRef.current === null) return;
    window.clearInterval(rotateIntervalRef.current);
    rotateIntervalRef.current = null;
  };

  const startRotate = (tick: () => void) => {
    stopRotate();
    tick();
    rotateIntervalRef.current = window.setInterval(tick, 40);
  };

  useEffect(() => {
    return () => {
      if (rotateIntervalRef.current !== null) {
        window.clearInterval(rotateIntervalRef.current);
        rotateIntervalRef.current = null;
      }
    };
  }, []);

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-zinc-900">{label}</div>
          <div className="truncate text-sm text-zinc-600">{currentLabel}</div>
        </div>

        <div className="flex items-center gap-2">
          {onRotateHold && (
            <button
              type="button"
              aria-label={`Rotate ${label} clockwise while holding`}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-zinc-50 text-zinc-800 transition hover:bg-zinc-100"
              onPointerDown={(e) => {
                e.preventDefault();
                startRotate(onRotateHold);
              }}
              onPointerUp={stopRotate}
              onPointerCancel={stopRotate}
              onPointerLeave={stopRotate}
            >
              <span aria-hidden="true">↻</span>
            </button>
          )}
          {onRotateHoldReverse && (
            <button
              type="button"
              aria-label={`Rotate ${label} counter-clockwise while holding`}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-zinc-50 text-zinc-800 transition hover:bg-zinc-100"
              onPointerDown={(e) => {
                e.preventDefault();
                startRotate(onRotateHoldReverse);
              }}
              onPointerUp={stopRotate}
              onPointerCancel={stopRotate}
              onPointerLeave={stopRotate}
            >
              <span aria-hidden="true">↺</span>
            </button>
          )}
          <button
            type="button"
            onClick={onPrev}
            aria-label={`Previous ${label}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-zinc-50 text-zinc-800 transition hover:bg-zinc-100"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={`Next ${label}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-zinc-50 text-zinc-800 transition hover:bg-zinc-100"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

