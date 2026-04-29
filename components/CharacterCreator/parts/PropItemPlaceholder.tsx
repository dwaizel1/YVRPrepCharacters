"use client";

import { useCallback, useRef, type PointerEvent } from "react";
import type { PropItemOption } from "@/data/characterOptions";

const PROP_SCALE = 0.24;

type Props = {
  itemOption: PropItemOption;
  offset: { x: number; y: number };
  onOffsetChange: (offset: { x: number; y: number }) => void;
  rotationDeg: number;
};

function PropItemPlaceholder({
  itemOption,
  offset,
  onOffsetChange,
  rotationDeg,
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
    const s = PROP_SCALE;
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
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const next = clamp(
      dragRef.current.startOffsetX + dx,
      dragRef.current.startOffsetY + dy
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
          transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) rotate(${rotationDeg}deg) scale(${PROP_SCALE})`,
          transformOrigin: "center center",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- draggable SVG overlay */}
        <img
          src={itemOption.assetSrc}
          alt=""
          className="pointer-events-none h-full w-full object-contain object-center select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}

export default PropItemPlaceholder;
