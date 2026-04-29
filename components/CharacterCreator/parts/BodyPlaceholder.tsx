import type { CSSProperties } from "react";
import type { BodyOption, PatternOption } from "@/data/characterOptions";

/** Visual scale of the body vs the previous full-stage size (60%). */
const BODY_SCALE = 0.6;

type Props = {
  bodyOption: BodyOption;
  patternOption: PatternOption;
};

/**
 * Body layer: use the shape PNG as a mask and fill it with the selected pattern.
 */
function BodyPlaceholder({ bodyOption, patternOption }: Props) {
  const maskedPatternStyle: CSSProperties = {
    backgroundColor: "#f5c453",
    backgroundImage: `url(${patternOption.assetSrc})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    WebkitMaskImage: `url(${bodyOption.assetSrc})`,
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "contain",
    maskImage: `url(${bodyOption.assetSrc})`,
    maskPosition: "center",
    maskRepeat: "no-repeat",
    maskSize: "contain",
    filter: "drop-shadow(0 12px 8px rgba(0,0,0,0.18))",
    transform: `scale(${BODY_SCALE})`,
    transformOrigin: "center center",
  };

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-8">
      <div className="relative h-full w-full" style={maskedPatternStyle} />
    </div>
  );
}

export default BodyPlaceholder;
