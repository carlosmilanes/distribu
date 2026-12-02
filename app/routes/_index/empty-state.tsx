import {
  colors,
  fixedSizes,
  fontSizes,
  fontWeights,
} from '@/app/styles/vars.stylex';
import { create, props as style } from 'stylex';
import { DistribuLauncher } from './distribu-launcher';
import { layoutTransitions } from '@/app/motion/presets';
import { LayoutGroup, motion } from 'motion/react';

/**
Renders a full-viewport empty state when no distribus exist, prompting the user to create their first one.
*/
export function EmptyState() {
  return (
    <LayoutGroup>
      <main
        aria-label='No distribus'
        {...style(styles.base)}
      >
        <StartText />
        <DistribuLauncher />
      </main>
    </LayoutGroup>
  );
}

/**
Renders the empty-state heading and description text.
*/
function StartText() {
  return (
    <motion.div
      layout
      transition={layoutTransitions.springy}
    >
      <h1 {...style(styles.emptyTitle)}>No Distribus Here</h1>
      <p {...style(styles.emptyDescription)}>Get started by creating one</p>
    </motion.div>
  );
}

const styles = create({
  base: {
    // size
    minHeight: '100vh',

    // content
    textAlign: 'center',

    // box
    backgroundColor: colors.background,
    padding: fixedSizes.m2,

    // layout
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    // content
    color: colors.text,
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    letterSpacing: '-0.01em',
  },
  emptyDescription: {
    // content
    color: colors.gray,
    fontSize: fontSizes.l,

    // box
    marginBottom: fixedSizes.m2,
  },
});
