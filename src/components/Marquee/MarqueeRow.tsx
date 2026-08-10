import React, { useCallback, useEffect, useMemo } from "react";
import { motion, useAnimation } from "motion/react";

interface MarqueeRowProps<T> {
  direction?: "left" | "right";
  items: T[];
  renderItem: (item: T, idx: number) => React.ReactNode;
  /** seconds for one full loop */
  speed?: number;
}

/**
 * MarqueeRow
 * ----------
 * Performance / correctness rewrite:
 *  - Old bug: `slide` was a fresh array on every render and was in the effect's
 *    dependency array, so the marquee animation RESTARTED on every re-render
 *    (causing visible stutter).
 *  - The start/loop config was also duplicated between mount and mouse-leave.
 *  - Now a single memoised `startLoop` drives both, and the effect only runs
 *    when direction/speed actually change.
 */
const MarqueeRow = <T,>({
  direction = "left",
  items,
  renderItem,
  speed = 30,
}: MarqueeRowProps<T>) => {
  const isLeft = direction === "left";
  const controls = useAnimation();

  // Triple the list so the -50% translate loops seamlessly.
  const allItems = useMemo(() => [...items, ...items, ...items], [items]);

  const startLoop = useCallback(() => {
    controls.start({
      x: isLeft ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        x: { repeat: Infinity, repeatType: "loop", duration: speed, ease: "linear" },
      },
    });
  }, [controls, isLeft, speed]);

  useEffect(() => {
    startLoop();
  }, [startLoop]);

  return (
    <div
      className="overflow-hidden w-full"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={startLoop}
    >
      <motion.div
        className="flex gap-6 w-max will-change-transform"
        animate={controls}
      >
        {allItems.map((item, idx) => renderItem(item, idx))}
      </motion.div>
    </div>
  );
};

export default MarqueeRow;
