const springy = { type: 'spring', duration: 0.5, bounce: 0.4 } as const;

export const transitions = {
  /** Springs everything that animates */
  springy,
  /** Springs only size and position changes */
  springyLayout: { layout: springy },
  /** Delayed fade-in for the content of morphing elements */
  fadeIn: { delay: 0.1, duration: 0.2 },
};
