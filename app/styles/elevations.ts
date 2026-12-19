import { create, type StyleXStyles } from 'stylex';
import { colors, reflection, shadows } from './vars.stylex';

export const elevation = create({
  low: {
    // anchors the absolutely positioned ::before shadow to this element
    position: 'relative',

    '::before': {
      content: '',
      boxShadow: shadows.s,
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
    },
  },
  // medium and up keep the shadow in ::before too, so the element's own
  // boxShadow stays free for the reflection
  medium: {
    position: 'relative',

    '::before': {
      content: '',
      boxShadow: shadows.m,
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      // doesn't block clicks on the children
      pointerEvents: 'none',
    },
  },
  high: {
    position: 'relative',

    '::before': {
      content: '',
      boxShadow: shadows.l,
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      pointerEvents: 'none',
    },
  },
  xhigh: {
    position: 'relative',

    '::before': {
      content: '',
      boxShadow: shadows.xl,
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      pointerEvents: 'none',
    },
  },
});

// StyleXStyles types '::before' and '::after' as flat CSS properties, so it rejects
// conditions inside them (e.g. opacity: { ':hover': 0 }), even though StyleX compiles them.
// The cast at the export only re-labels the type; nothing changes at runtime.
// ESLint can't follow the object through the cast, so it reports every key as unused.
/* eslint-disable @stylexjs/no-unused -- keys are read through the cast export below */
const reactiveElevationStyles = create({
  low: {
    position: 'relative',
    scale: { default: null, ':hover': 1.02, ':active': 0.98 },
    transition: {
      default: 'scale 0.5s ease-in-out',
      ':hover': 'scale 0.2s ease-in-out',
    },

    '::before': {
      boxShadow: shadows.s,
      opacity: { default: 1, ':hover': 0, ':active': 0 },
      content: '',
      position: 'absolute',
      inset: 0,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },

    '::after': {
      boxShadow: shadows.m,
      opacity: { default: 0, ':hover': 1, ':active': 0 },
      content: '',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },
  },

  medium: {
    position: 'relative',
    scale: { default: null, ':hover': 1.02, ':active': 0.98 },
    transition: {
      default: 'scale 0.5s ease-in-out',
      ':hover': 'scale 0.2s ease-in-out',
    },

    '::before': {
      boxShadow: { default: shadows.m, ':active': shadows.s },
      opacity: { default: 1, ':hover': 0, ':active': 1 },
      content: '',
      position: 'absolute',
      inset: 0,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },

    '::after': {
      boxShadow: shadows.l,
      opacity: { default: 0, ':hover': 1, ':active': 0 },
      content: '',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },
  },

  high: {
    position: 'relative',
    scale: { default: null, ':hover': 1.02, ':active': 0.98 },
    transition: {
      default: 'scale 0.5s ease-in-out',
      ':hover': 'scale 0.2s ease-in-out',
    },

    '::before': {
      boxShadow: { default: shadows.l, ':active': shadows.m },
      opacity: { default: 1, ':hover': 0, ':active': 1 },
      content: '',
      position: 'absolute',
      inset: 0,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },

    '::after': {
      boxShadow: shadows.xl,
      opacity: { default: 0, ':hover': 1, ':active': 0 },
      content: '',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      transition: {
        default: 'opacity 0.5s ease-in-out',
        ':hover': 'opacity 0.2s ease-in-out',
      },
      borderRadius: 'inherit',
    },
  },
});

/* eslint-enable @stylexjs/no-unused */

/**
 * Reactive elevation styles that provide hover and active state animations with shadow transitions.
 *
 * **Warning**: If `overflow: hidden` is applied to the same element, the elevation effect will not be shown
 * since the pseudo-element shadows extend beyond the element bounds and will be clipped.
 */
export const reactiveElevation = reactiveElevationStyles as unknown as Record<
  keyof typeof reactiveElevationStyles,
  StyleXStyles
>;

/**
Edge highlight for solid surfaces, a lighter shade of the surface's own color.
The variants are named after the color token of the surface they go on.
Their shape comes from the shared `reflection` consts, so tweaking it there tweaks all of them.

They're static (the color is a var), so they follow theme changes and
survive `style` overrides, e.g. Motion's, that drop inline vars.
*/
export const lightReflection = create({
  primary: {
    boxShadow: `${reflection.shadow} color-mix(in oklab, ${colors.primary}, white ${reflection.mix})`,
  },
  secondaryBackground: {
    boxShadow: `${reflection.shadow} color-mix(in oklab, ${colors.secondaryBackground}, white ${reflection.mix})`,
  },
  tertiaryBackground: {
    boxShadow: `${reflection.shadow} color-mix(in oklab, ${colors.tertiaryBackground}, white ${reflection.mix})`,
  },
  /**
  Escape hatch for an arbitrary color. Dynamic, so the color travels as an inline style: wrappers
  that override `style` (e.g. Motion) drop it and the reflection disappears. Prefer a named variant.
  */
  ofColor: (backgroundColor: string) => ({
    boxShadow: `${reflection.shadow} color-mix(in oklab, ${backgroundColor}, white ${reflection.mix})`,
  }),
});

/**
Edge highlight for translucent glass surfaces, where the color can't derive
from the fill. Takes its color from `colors.glassReflection` and its shape
from the shared `reflection` consts.
*/
export const glassReflection = create({
  regular: {
    boxShadow: `${reflection.shadow} ${colors.glassReflection}`,
  },
});
