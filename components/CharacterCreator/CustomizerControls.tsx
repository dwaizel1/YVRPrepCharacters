"use client";

import type { RefObject } from "react";
import type {
  BodyOption,
  PatternOption,
  HatOption,
  LegOption,
  SmileOption,
  PropItemOption,
} from "@/data/characterOptions";
import OptionSwitcher from "./OptionSwitcher";
import ExportButton from "./ExportButton";

type Props = {
  previewRef: RefObject<HTMLDivElement | null>;
  bodyOptions: BodyOption[];
  patternOptions: PatternOption[];
  hatOptions: HatOption[];
  smileOptions: SmileOption[];
  legOptions: LegOption[];
  propItemOptions: PropItemOption[];
  bodyIndex: number;
  patternIndex: number;
  hatIndex: number;
  smileIndex: number;
  legsIndex: number;
  propItemEnabled: boolean;
  propItemIndex: number;
  onTogglePropItem: () => void;
  onPropItemPrev: () => void;
  onPropItemNext: () => void;
  onRotatePropItemHold: () => void;
  onRotatePropItemHoldReverse: () => void;
  onBodyPrev: () => void;
  onBodyNext: () => void;
  onPatternPrev: () => void;
  onPatternNext: () => void;
  onHatPrev: () => void;
  onHatNext: () => void;
  onSmilePrev: () => void;
  onSmileNext: () => void;
  onLegsPrev: () => void;
  onLegsNext: () => void;
  onReset: () => void;
  onRandomize: () => void;
  onRotateBody: () => void;
  onRotateHatHold: () => void;
  onRotateHatHoldReverse: () => void;
};

export default function CustomizerControls({
  previewRef,
  bodyOptions,
  patternOptions,
  hatOptions,
  smileOptions,
  legOptions,
  propItemOptions,
  bodyIndex,
  patternIndex,
  hatIndex,
  smileIndex,
  legsIndex,
  propItemEnabled,
  propItemIndex,
  onTogglePropItem,
  onPropItemPrev,
  onPropItemNext,
  onRotatePropItemHold,
  onRotatePropItemHoldReverse,
  onBodyPrev,
  onBodyNext,
  onPatternPrev,
  onPatternNext,
  onHatPrev,
  onHatNext,
  onSmilePrev,
  onSmileNext,
  onLegsPrev,
  onLegsNext,
  onReset,
  onRandomize,
  onRotateBody,
  onRotateHatHold,
  onRotateHatHoldReverse,
}: Props) {
  const bodyLabel = bodyOptions[bodyIndex]?.label ?? "";
  const patternLabel = patternOptions[patternIndex]?.label ?? "";
  const hatLabel = hatOptions[hatIndex]?.label ?? "";
  const smileLabel = smileOptions[smileIndex]?.label ?? "";
  const legsLabel = legOptions[legsIndex]?.label ?? "";
  const propItemLabel = propItemOptions[propItemIndex]?.label ?? "";

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
          <span aria-hidden="true">🎮</span>
          <span>Customizer</span>
        </div>
        <h2 className="mt-3 text-xl font-semibold text-zinc-900">Pick your vibe</h2>
        <p className="mt-1 text-sm text-zinc-600">
          Cycle through parts like a game, then export the preview. Drag the hat to reposition it.
        </p>
      </div>

      <div className="space-y-3">
        <OptionSwitcher
          label="Body"
          currentLabel={bodyLabel}
          onPrev={onBodyPrev}
          onNext={onBodyNext}
        />
        <OptionSwitcher
          label="Smile"
          currentLabel={smileLabel}
          onPrev={onSmilePrev}
          onNext={onSmileNext}
        />
        <OptionSwitcher
          label="Pattern"
          currentLabel={patternLabel}
          onPrev={onPatternPrev}
          onNext={onPatternNext}
        />
        <OptionSwitcher
          label="Hat"
          currentLabel={hatLabel}
          onPrev={onHatPrev}
          onNext={onHatNext}
          onRotateHold={onRotateHatHold}
          onRotateHoldReverse={onRotateHatHoldReverse}
        />
        <OptionSwitcher
          label="Legs"
          currentLabel={legsLabel}
          onPrev={onLegsPrev}
          onNext={onLegsNext}
        />

        <div className="rounded-2xl border border-black/5 bg-amber-50/40 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-zinc-900">
                Kitchen item
              </div>
              <div className="text-xs text-zinc-600">
                Toggle on preview, pick a tool, hold ↻ to spin. Drag on canvas to
                move.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={propItemEnabled}
              onClick={onTogglePropItem}
              className={`relative h-9 w-16 shrink-0 rounded-full border transition ${
                propItemEnabled
                  ? "border-amber-600 bg-amber-500"
                  : "border-black/15 bg-zinc-200"
              }`}
            >
              <span
                className={`absolute top-1 h-7 w-7 rounded-full bg-white shadow transition ${
                  propItemEnabled ? "left-8" : "left-1"
                }`}
              />
              <span className="sr-only">
                {propItemEnabled ? "Hide kitchen item" : "Show kitchen item"}
              </span>
            </button>
          </div>
          <div
            className={`mt-3 ${!propItemEnabled ? "opacity-50" : ""}`}
            aria-disabled={!propItemEnabled}
          >
            <OptionSwitcher
              label="Item"
              currentLabel={propItemLabel}
              onPrev={onPropItemPrev}
              onNext={onPropItemNext}
              onRotateHold={onRotatePropItemHold}
              onRotateHoldReverse={onRotatePropItemHoldReverse}
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={onRotateBody}
          className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
        >
          Rotate body (+15°)
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReset}
          className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onRandomize}
          className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          Randomize
        </button>
      </div>

      <div className="mt-4">
        <ExportButton previewRef={previewRef} />
      </div>
    </div>
  );
}

