import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "../lib";

/**
 * MagneticButton
 * --------------
 * A button that "sticks" to the cursor — as you hover, it leans toward the
 * pointer and springs back when you leave.
 *
 * Learning notes:
 *  - useMotionValue holds an animatable value WITHOUT triggering React
 *    re-renders (great for high-frequency mouse updates).
 *  - useSpring wraps that value in spring physics so movement is smooth.
 *  - We measure the element's center on each move and translate by a
 *    fraction of the distance to the cursor (the "strength").
 */

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  strength?: number; // 0..1, how strongly it follows the cursor
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className,
  strength = 0.4,
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className={cn(className)}
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;
