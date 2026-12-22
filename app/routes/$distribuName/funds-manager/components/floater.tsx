import { motion, type PanInfo } from 'motion/react';
import { create, props as style } from 'stylex';
import {
  breakpoints,
  colors,
  borderRadius,
  dynamicSizes,
  fixedSizes,
  zIndices,
} from '@/app/styles/vars.stylex';
import { reactiveElevations } from '@/app/styles/elevations';
import { materials } from '@/app/styles/materials';

export function Floater({ isExpanded, setIsExpanded, children }: FloaterProps) {
  function handleDragUp(
    e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    if (info.offset.y < -70) {
      setIsExpanded(true);
    }
  }

  return (
    <motion.div
      {...style(reactiveElevations.medium, styles.base, materials.glass)}
      layoutDependency={isExpanded}
      layoutId='income-manager-floater'
      onClick={() => setIsExpanded(true)}
      drag='y'
      dragTransition={{
        bounceStiffness: 90,
        bounceDamping: 8,
      }}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.3, bottom: 0 }}
      onDrag={handleDragUp}
      transition={{
        type: 'spring',
        duration: 0.5,
        bounce: 0.2,
        ease: 'easeOut',
      }}
      aria-label='Open Income Manager'
    >
      {children}
    </motion.div>
  );
}

type FloaterProps = {
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  children: React.ReactNode;
};

const styles = create({
  base: {
    // positioning
    position: 'fixed',
    bottom: fixedSizes.s4,
    left: '50%',
    translate: '-50%',

    // colors
    backgroundColor: colors.secondaryBackground,
    // border: `1px solid ${colors.gray4}`,

    // dimensions
    width: {
      default: '90%',
      [breakpoints.medium]: dynamicSizes.xl2,
    },

    // spacing
    padding: `${fixedSizes.s2} ${fixedSizes.s3}`,

    // others
    borderRadius: borderRadius.xl,
    cursor: 'pointer',

    zIndex: zIndices.elevated,
  },
});
