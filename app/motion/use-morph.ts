import { useId } from 'react';
import { type MotionProps } from 'motion/react';
import { transitions } from '@/app/motion/transitions';

/**
Generates the shared props that morph two components into each other.
Call once in the parent and spread the result onto the Motion element of both components.
The `layoutId` is unique per call, so several morphs can coexist.
Only one component with these props should be rendered at a time.
*/
export function useMorph({
  transition = transitions.springyLayout,
}: UseMorphOptions = {}): MorphProps {
  const layoutId = useId();

  return { layoutId, transition };
}

/**
Props for a direct child of a morphing element: counter-scales it and fades it in shortly after it mounts.
*/
export const morphContentProps = {
  layout: 'position',
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: transitions.fadeIn,
} satisfies MotionProps;

type UseMorphOptions = {
  /** Layout transition from `@/app/motion/transitions` */
  transition?: MotionProps['transition'];
};

/** Props returned by `useMorph`. Components to be morphed should accept and forward them. */
export type MorphProps = Required<Pick<MotionProps, 'layoutId' | 'transition'>>;
