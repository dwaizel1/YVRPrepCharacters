"use client";

import type { ColorOption } from "@/data/characterOptions";

type Props = {
  label: string;
  colors: ColorOption[];
  selectedColorIndex: number;
  onSelectColorIndex: (index: number) => void;
};

export default function ColorPicker({
  label,
  colors,
  selectedColorIndex,
  onSelectColorIndex,
}: Props) {
  const selected = colors[selectedColorIndex];

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4">
      <div className="mb-3">
        <div className="text-sm font-semibold text-zinc-900">{label}</div>
        <div className="text-sm text-zinc-600">
          <span className="font-medium text-zinc-800">{selected.name}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {colors.map((c, idx) => {
          const isSelected = idx === selectedColorIndex;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectColorIndex(idx)}
              aria-label={`Select color ${c.name}`}
              className={[
                "grid h-10 w-10 place-items-center rounded-full border transition",
                isSelected ? "border-black/30" : "border-black/10",
              ].join(" ")}
              style={{
                boxShadow: isSelected ? `0 0 0 3px rgba(0,0,0,0.08)` : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className="h-7 w-7 rounded-full"
                style={{ backgroundColor: c.hex }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

