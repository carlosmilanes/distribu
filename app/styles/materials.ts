import { create } from "stylex";
import { colors } from "./vars.stylex";

export const glass = create({
  /** Frosted surface look */
  regular: {
    // box
    backgroundColor: colors.regularGlass,

    // effects
    // saturate counters the washed-out look blur gives to colors
    backdropFilter: "blur(16px) saturate(140%)",
  },
});
