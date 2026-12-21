import { create, type StyleXStyles } from 'stylex';
import { colors, highlightValues, shadows } from './vars.stylex';

// edge highlight in the color the element's material set
const highlightEffect = `${highlightValues.shadow} ${colors.highlight}`;

export const elevation = create({
  low: {
    // anchors the absolutely positioned ::before shadow to this element
    position: 'relative',
    boxShadow: highlightEffect,

    '::before': {
      content: '',
      boxShadow: shadows.s,
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
    },
  },
  // the shadows live in ::before so the element's own boxShadow can draw the highlight effect
  medium: {
    position: 'relative',
    boxShadow: highlightEffect,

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
    boxShadow: highlightEffect,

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
    boxShadow: highlightEffect,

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

/* eslint-disable @stylexjs/no-unused -- keys are read through the cast export below */
const reactiveElevationStyles = create({
  low: {
    position: 'relative',
    boxShadow: highlightEffect,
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
    boxShadow: highlightEffect,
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
    boxShadow: highlightEffect,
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

// StyleXStyles types '::before' and '::after' as flat CSS properties, so it rejects
// conditions inside them (e.g. opacity: { ':hover': 0 }), even though StyleX compiles them.
// The cast re-labels the type to get past that; nothing changes at runtime.
// ESLint can't follow the object through the cast, so without the disable above
// it would report every key as unused.

/**
Reactive elevation styles that provide hover and active state animations with shadow transitions.

**Warning**: If `overflow: hidden` is applied to the same element, the elevation effect will not be shown
since the pseudo-element shadows extend beyond the element bounds and will be clipped.
*/
export const reactiveElevation = reactiveElevationStyles as unknown as Record<
  keyof typeof reactiveElevationStyles,
  StyleXStyles
>;
