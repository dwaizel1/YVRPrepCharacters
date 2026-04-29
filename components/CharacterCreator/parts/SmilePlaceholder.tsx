"use client";

import { useCallback, useRef, type PointerEvent } from "react";
import type { SmileOption } from "@/data/characterOptions";

const FACE_SCALE = 0.125;

type Props = {
  smileOption: SmileOption;
  offset: { x: number; y: number };
  onOffsetChange: (offset: { x: number; y: number }) => void;
  /** Parent body group rotation — drag deltas are converted to local space */
  bodyRotationDeg: number;
};

function screenDeltaToLocal(dx: number, dy: number, rotationDeg: number) {
  const rad = (-rotationDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return {
    dx: dx * cos - dy * sin,
    dy: dx * sin + dy * cos,
  };
}

function SmilePlaceholder({
  smileOption,
  offset,
  onOffsetChange,
  bodyRotationDeg,
}: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);

  const clamp = useCallback((x: number, y: number) => {
    const el = stageRef.current;
    if (!el) return { x, y };
    const rect = el.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    const pad = 8;
    const s = FACE_SCALE;
    const wScaled = W * s;
    const hScaled = H * s;
    const minX = pad - W / 2 + wScaled / 2;
    const maxX = W / 2 - pad - wScaled / 2;
    const minY = pad - H / 2 + hScaled / 2;
    const maxY = H / 2 - pad - hScaled / 2;
    return {
      x: Math.max(minX, Math.min(maxX, x)),
      y: Math.max(minY, Math.min(maxY, y)),
    };
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startOffsetX: offset.x,
      startOffsetY: offset.y,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const sdx = e.clientX - dragRef.current.startX;
    const sdy = e.clientY - dragRef.current.startY;
    const { dx: ldx, dy: ldy } = screenDeltaToLocal(
      sdx,
      sdy,
      bodyRotationDeg
    );
    const next = clamp(
      dragRef.current.startOffsetX + ldx,
      dragRef.current.startOffsetY + ldy
    );
    onOffsetChange(next);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    dragRef.current = null;
  };

  return (
    <div ref={stageRef} className="pointer-events-none absolute inset-0">
      <div
        role="presentation"
        className="pointer-events-auto absolute left-1/2 top-1/2 h-full w-full cursor-grab active:cursor-grabbing"
        style={{
          transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${FACE_SCALE})`,
          transformOrigin: "center center",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- public face asset */}
        <img
          src={smileOption.assetSrc}
          alt=""
          className="pointer-events-none h-full w-full object-contain object-center select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}

export default SmilePlaceholder;
