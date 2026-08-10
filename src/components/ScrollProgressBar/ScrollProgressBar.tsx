import { motion, useScroll, useSpring } from "motion/react";

/**
 * ScrollProgressBar
 * -----------------
 * Performance rewrite:
 *  - The old version listened to `scroll`, read `scrollHeight` (a layout read
 *    that can cause reflow) and called setState on every scroll tick.
 *  - Now `useScroll` exposes a MotionValue (0→1) that we bind directly to a
 *    CSS `scaleX` transform. Transforms are GPU-composited, so the bar updates
 *    on the compositor thread with ZERO React re-renders. A spring smooths it.
 */
const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 h-[3px] w-full z-50 origin-left bg-gradient-to-r from-[#14b8a6] via-[#8b5cf6] to-[#ec4899] shadow-lg"
    />
  );
};

export default ScrollProgressBar;
