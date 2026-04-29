"use client";

import { useCallback, useMemo, useReducer, useRef } from "react";
import CharacterPreview from "./CharacterPreview";
import CustomizerControls from "./CustomizerControls";
import {
  bodyOptions,
  hatOptions,
  patternOptions,
  smileOptions,
  legOptions,
  propItemOptions,
} from "@/data/characterOptions";

const DEFAULT_LEGS_OFFSET = { x: 0, y: 170 };
const DEFAULT_HAT_OFFSET = { x: 0, y: -200 };
const DEFAULT_PROP_ITEM_OFFSET = { x: 140, y: 40 };

type State = {
  bodyIndex: number;
  patternIndex: number;
  smileIndex: number;
  hatIndex: number;
  legsIndex: number;
  /** Body + smile rotation (degrees), applied in preview */
  bodyRotationDeg: number;
  /** Hat drag offset in px from default (center-top) */
  hatOffset: { x: number; y: number };
  /** Hat-only rotation (degrees), independent of body */
  hatRotationDeg: number;
  /** Face drag offset in px (centered on body stage) */
  faceOffset: { x: number; y: number };
  /** Legs drag offset in px (legs strip) */
  legsOffset: { x: number; y: number };
  /** Optional kitchen / prop item overlay */
  propItemEnabled: boolean;
  propItemIndex: number;
  propItemRotationDeg: number;
  propItemOffset: { x: number; y: number };
};

type Action =
  | { type: "body_prev" }
  | { type: "body_next" }
  | { type: "pattern_prev" }
  | { type: "pattern_next" }
  | { type: "smile_prev" }
  | { type: "smile_next" }
  | { type: "hat_prev" }
  | { type: "hat_next" }
  | { type: "legs_prev" }
  | { type: "legs_next" }
  | { type: "rotate_body" }
  | { type: "rotate_hat_by"; deltaDeg: number }
  | { type: "set_hat_offset"; offset: { x: number; y: number } }
  | { type: "set_face_offset"; offset: { x: number; y: number } }
  | { type: "set_legs_offset"; offset: { x: number; y: number } }
  | { type: "toggle_prop_item" }
  | { type: "prop_item_prev" }
  | { type: "prop_item_next" }
  | { type: "rotate_prop_item_by"; deltaDeg: number }
  | { type: "set_prop_item_offset"; offset: { x: number; y: number } }
  | { type: "reset" }
  | { type: "randomize" };

const initialState: State = {
  bodyIndex: 0,
  patternIndex: 0,
  hatIndex: 0,
  smileIndex: 0,
  legsIndex: 0,
  bodyRotationDeg: 0,
  hatOffset: DEFAULT_HAT_OFFSET,
  hatRotationDeg: 0,
  faceOffset: { x: 0, y: 0 },
  legsOffset: DEFAULT_LEGS_OFFSET,
  propItemEnabled: false,
  propItemIndex: 0,
  propItemRotationDeg: 0,
  propItemOffset: DEFAULT_PROP_ITEM_OFFSET,
};

function cycleIndex(index: number, delta: number, length: number) {
  return (index + delta + length) % length;
}

function randomInt(length: number) {
  return Math.floor(Math.random() * length);
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "body_prev":
      return {
        ...state,
        bodyIndex: cycleIndex(
          state.bodyIndex,
          -1,
          bodyOptions.length
        ),
      };
    case "body_next":
      return {
        ...state,
        bodyIndex: cycleIndex(
          state.bodyIndex,
          1,
          bodyOptions.length
        ),
      };

    case "pattern_prev":
      return {
        ...state,
        patternIndex: cycleIndex(
          state.patternIndex,
          -1,
          patternOptions.length
        ),
      };
    case "pattern_next":
      return {
        ...state,
        patternIndex: cycleIndex(
          state.patternIndex,
          1,
          patternOptions.length
        ),
      };

    case "smile_prev":
      return {
        ...state,
        smileIndex: cycleIndex(
          state.smileIndex,
          -1,
          smileOptions.length
        ),
      };
    case "smile_next":
      return {
        ...state,
        smileIndex: cycleIndex(
          state.smileIndex,
          1,
          smileOptions.length
        ),
      };

    case "hat_prev":
      return {
        ...state,
        hatIndex: cycleIndex(
          state.hatIndex,
          -1,
          hatOptions.length
        ),
      };
    case "hat_next":
      return {
        ...state,
        hatIndex: cycleIndex(
          state.hatIndex,
          1,
          hatOptions.length
        ),
      };

    case "legs_prev":
      return {
        ...state,
        legsIndex: cycleIndex(
          state.legsIndex,
          -1,
          legOptions.length
        ),
      };
    case "legs_next":
      return {
        ...state,
        legsIndex: cycleIndex(
          state.legsIndex,
          1,
          legOptions.length
        ),
      };

    case "rotate_body":
      return {
        ...state,
        bodyRotationDeg: (state.bodyRotationDeg + 15) % 360,
      };

    case "rotate_hat_by":
      return {
        ...state,
        hatRotationDeg: (state.hatRotationDeg + action.deltaDeg + 360) % 360,
      };

    case "set_hat_offset":
      return {
        ...state,
        hatOffset: action.offset,
      };

    case "set_face_offset":
      return {
        ...state,
        faceOffset: action.offset,
      };

    case "set_legs_offset":
      return {
        ...state,
        legsOffset: action.offset,
      };

    case "toggle_prop_item":
      return { ...state, propItemEnabled: !state.propItemEnabled };

    case "prop_item_prev":
      return {
        ...state,
        propItemIndex: cycleIndex(
          state.propItemIndex,
          -1,
          propItemOptions.length
        ),
      };
    case "prop_item_next":
      return {
        ...state,
        propItemIndex: cycleIndex(
          state.propItemIndex,
          1,
          propItemOptions.length
        ),
      };

    case "rotate_prop_item_by":
      return {
        ...state,
        propItemRotationDeg:
          (state.propItemRotationDeg + action.deltaDeg + 360) % 360,
      };

    case "set_prop_item_offset":
      return {
        ...state,
        propItemOffset: action.offset,
      };

    case "reset":
      return initialState;

    case "randomize":
      return {
        bodyIndex: randomInt(bodyOptions.length),
        patternIndex: randomInt(patternOptions.length),
        hatIndex: randomInt(hatOptions.length),
        smileIndex: randomInt(smileOptions.length),
        legsIndex: randomInt(legOptions.length),
        bodyRotationDeg: 0,
        hatOffset: DEFAULT_HAT_OFFSET,
        hatRotationDeg: 0,
        faceOffset: { x: 0, y: 0 },
        legsOffset: DEFAULT_LEGS_OFFSET,
        propItemEnabled: Math.random() < 0.35,
        propItemIndex: randomInt(propItemOptions.length),
        propItemRotationDeg: randomInt(24) * 15,
        propItemOffset: DEFAULT_PROP_ITEM_OFFSET,
      };

    default:
      return state;
  }
}

export default function CharacterCreator() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const handleHatOffsetChange = useCallback(
    (offset: { x: number; y: number }) => {
      dispatch({ type: "set_hat_offset", offset });
    },
    []
  );

  const handleFaceOffsetChange = useCallback(
    (offset: { x: number; y: number }) => {
      dispatch({ type: "set_face_offset", offset });
    },
    []
  );

  const handleLegsOffsetChange = useCallback(
    (offset: { x: number; y: number }) => {
      dispatch({ type: "set_legs_offset", offset });
    },
    []
  );

  const handlePropItemOffsetChange = useCallback(
    (offset: { x: number; y: number }) => {
      dispatch({ type: "set_prop_item_offset", offset });
    },
    []
  );

  // Keep stable references for props (avoids needless rerenders in children).
  const optionSets = useMemo(
    () => ({
      bodyOptions,
      hatOptions,
      patternOptions,
      legOptions,
      smileOptions,
      propItemOptions,
    }),
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-pink-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex w-full justify-center lg:w-[640px]">
          <CharacterPreview
            ref={previewRef}
            bodyOption={optionSets.bodyOptions[state.bodyIndex]}
            patternOption={optionSets.patternOptions[state.patternIndex]}
            hatOption={optionSets.hatOptions[state.hatIndex]}
            smileOption={optionSets.smileOptions[state.smileIndex]}
            legsOption={optionSets.legOptions[state.legsIndex]}
            bodyRotationDeg={state.bodyRotationDeg}
            hatOffset={state.hatOffset}
            onHatOffsetChange={handleHatOffsetChange}
            hatRotationDeg={state.hatRotationDeg}
            faceOffset={state.faceOffset}
            onFaceOffsetChange={handleFaceOffsetChange}
            legsOffset={state.legsOffset}
            onLegsOffsetChange={handleLegsOffsetChange}
            propItemEnabled={state.propItemEnabled}
            propItemOption={
              optionSets.propItemOptions[state.propItemIndex]!
            }
            propItemRotationDeg={state.propItemRotationDeg}
            propItemOffset={state.propItemOffset}
            onPropItemOffsetChange={handlePropItemOffsetChange}
          />
        </div>

        <div className="w-full lg:flex-1">
          <CustomizerControls
            previewRef={previewRef}
            bodyOptions={optionSets.bodyOptions}
            patternOptions={optionSets.patternOptions}
            hatOptions={optionSets.hatOptions}
            legOptions={optionSets.legOptions}
            smileOptions={optionSets.smileOptions}
            propItemOptions={optionSets.propItemOptions}
            bodyIndex={state.bodyIndex}
            patternIndex={state.patternIndex}
            hatIndex={state.hatIndex}
            smileIndex={state.smileIndex}
            legsIndex={state.legsIndex}
            propItemEnabled={state.propItemEnabled}
            propItemIndex={state.propItemIndex}
            onTogglePropItem={() => dispatch({ type: "toggle_prop_item" })}
            onPropItemPrev={() => dispatch({ type: "prop_item_prev" })}
            onPropItemNext={() => dispatch({ type: "prop_item_next" })}
            onRotatePropItemHold={() =>
              dispatch({ type: "rotate_prop_item_by", deltaDeg: 2 })
            }
            onRotatePropItemHoldReverse={() =>
              dispatch({ type: "rotate_prop_item_by", deltaDeg: -2 })
            }
            onBodyPrev={() => dispatch({ type: "body_prev" })}
            onBodyNext={() => dispatch({ type: "body_next" })}
            onPatternPrev={() => dispatch({ type: "pattern_prev" })}
            onPatternNext={() => dispatch({ type: "pattern_next" })}
            onHatPrev={() => dispatch({ type: "hat_prev" })}
            onHatNext={() => dispatch({ type: "hat_next" })}
            onSmilePrev={() => dispatch({ type: "smile_prev" })}
            onSmileNext={() => dispatch({ type: "smile_next" })}
            onLegsPrev={() => dispatch({ type: "legs_prev" })}
            onLegsNext={() => dispatch({ type: "legs_next" })}
            onReset={() => dispatch({ type: "reset" })}
            onRandomize={() => dispatch({ type: "randomize" })}
            onRotateBody={() => dispatch({ type: "rotate_body" })}
            onRotateHatHold={() =>
              dispatch({ type: "rotate_hat_by", deltaDeg: 2 })
            }
            onRotateHatHoldReverse={() =>
              dispatch({ type: "rotate_hat_by", deltaDeg: -2 })
            }
          />
        </div>
      </div>
    </div>
  );
}

