import { create } from "stylex";
import { colors, highlightValues } from "./vars.stylex";

/**
Edge highlight for solid surfaces, a lighter shade of the surface's own color.
The variants are named after the color token of the surface they go on.
Their shape comes from the shared `highlightValues` consts, so tweaking it there tweaks all of them.
*/
export const lightReflections = create({
  primary: {
    boxShadow: `${highlightValues.shadow} color-mix(in oklab, ${colors.primary}, white ${highlightValues.whiteMix})`,
  },
  secondaryBackground: {
    boxShadow: `${highlightValues.shadow} color-mix(in oklab, ${colors.secondaryBackground}, white ${highlightValues.whiteMix})`,
  },
  tertiaryBackground: {
    boxShadow: `${highlightValues.shadow} color-mix(in oklab, ${colors.tertiaryBackground}, white ${highlightValues.whiteMix})`,
  },
  /**
  Escape hatch for an arbitrary color. Dynamic, so the color travels as an inline style: wrappers
  that override `style` (e.g. Motion) drop it and the reflection disappears. Prefer a named variant.
  */
  ofColor: (backgroundColor: string) => ({
    boxShadow: `${highlightValues.shadow} color-mix(in oklab, ${backgroundColor}, white ${highlightValues.whiteMix})`,
  }),
});

/**
Surface looks: fill and blur, plus the edge highlight color (`colors.highlight`) that elevations draw.
Elevation stays with the caller, e.g. `style(elevations.medium, materials.glass, styles.x)`.
*/
export const materials = create({
  /** Frosted surface look */
  glass: {
    // box
    backgroundColor: colors.glass,
    // the elevation draws the edge highlight in this color; it can't derive from the translucent fill
    [colors.highlight]: colors.glassHighlight,

    // effects
    // saturation counters the washed-out look blur gives to colors
    backdropFilter: "blur(16px) saturate(140%)",
  },
});
