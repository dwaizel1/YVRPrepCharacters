import { forwardRef } from "react";
import type {
  BodyOption,
  LegOption,
  HatOption,
  PatternOption,
  SmileOption,
  PropItemOption,
} from "@/data/characterOptions";
import BodyPlaceholder from "./parts/BodyPlaceholder";
import LegsPlaceholder from "./parts/LegsPlaceholder";
import HatPlaceholder from "./parts/HatPlaceholder";
import SmilePlaceholder from "./parts/SmilePlaceholder";
import PropItemPlaceholder from "./parts/PropItemPlaceholder";

/** Shift body + smile down in the body stage (px). */
const BODY_GROUP_OFFSET_Y = 150;

type Props = {
  bodyOption: BodyOption;
  patternOption: PatternOption;
  hatOption: HatOption;
  smileOption: SmileOption;
  legsOption: LegOption;
  bodyRotationDeg: number;
  hatOffset: { x: number; y: number };
  onHatOffsetChange: (offset: { x: number; y: number }) => void;
  hatRotationDeg: number;
  faceOffset: { x: number; y: number };
  onFaceOffsetChange: (offset: { x: number; y: number }) => void;
  legsOffset: { x: number; y: number };
  onLegsOffsetChange: (offset: { x: number; y: number }) => void;
  propItemEnabled: boolean;
  propItemOption: PropItemOption;
  propItemRotationDeg: number;
  propItemOffset: { x: number; y: number };
  onPropItemOffsetChange: (offset: { x: number; y: number }) => void;
};

const CharacterPreview = forwardRef<HTMLDivElement, Props>(
  (
    {
      bodyOption,
      patternOption,
      hatOption,
      smileOption,
      legsOption,
      bodyRotationDeg,
      hatOffset,
      onHatOffsetChange,
      hatRotationDeg,
      faceOffset,
      onFaceOffsetChange,
      legsOffset,
      onLegsOffsetChange,
      propItemEnabled,
      propItemOption,
      propItemRotationDeg,
      propItemOffset,
      onPropItemOffsetChange,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className="relative w-[640px] max-w-full overflow-hidden rounded-3xl aspect-[10/14] bg-transparent"
      >
        {/* Legs: full frame, behind body; draggable where foreground does not capture */}
        <div className="absolute inset-0 z-0">
          <LegsPlaceholder
            legOption={legsOption}
            offset={legsOffset}
            onOffsetChange={onLegsOffsetChange}
          />
        </div>

        {/* Body + smile + hat: same upper-square stage as before; pointer-events-none so legs stay draggable through the body */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="relative h-full w-full">
            <div className="absolute inset-x-0 top-0 aspect-square w-full">
              <div
                className="absolute inset-0"
                style={{ transform: `translateY(${BODY_GROUP_OFFSET_Y}px)` }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    transform: `rotate(${bodyRotationDeg}deg)`,
                    transformOrigin: "center center",
                  }}
                >
                  <BodyPlaceholder
                    bodyOption={bodyOption}
                    patternOption={patternOption}
                  />
                  <SmilePlaceholder
                    smileOption={smileOption}
                    offset={faceOffset}
                    onOffsetChange={onFaceOffsetChange}
                    bodyRotationDeg={bodyRotationDeg}
                  />
                </div>
              </div>
              <HatPlaceholder
                hatOption={hatOption}
                offset={hatOffset}
                onOffsetChange={onHatOffsetChange}
                rotationDeg={hatRotationDeg}
              />
              {propItemEnabled && (
                <PropItemPlaceholder
                  itemOption={propItemOption}
                  offset={propItemOffset}
                  onOffsetChange={onPropItemOffsetChange}
                  rotationDeg={propItemRotationDeg}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CharacterPreview.displayName = "CharacterPreview";
export default CharacterPreview;
