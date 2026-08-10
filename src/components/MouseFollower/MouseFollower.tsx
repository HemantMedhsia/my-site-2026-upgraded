import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * MouseFollower
 * -------------
 * A signature two-part cursor: a crisp inner dot that tracks fast, and a larger
 * ring that lags behind with softer spring physics. Over interactive elements
 * the dot collapses and the ring expands into a "target" — a premium touch seen
 * on award-winning sites. `mix-blend-difference` keeps it legible on any color.
 *
 * Performance: position lives in motion values (no re-render per pixel); React
 * state only flips when the hover state actually changes.
 */
const MouseFollower = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // fast dot
  const dotX = useSpring(mouseX, { stiffness: 500, damping: 30, mass: 0.3 });
  const dotY = useSpring(mouseY, { stiffness: 500, damping: 30, mass: 0.3 });
  // lagging ring
  const ringX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.5 });

  const [hovering, setHovering] = useState(false);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const interactive = !!(e.target as HTMLElement)?.closest?.(
        "button, a, [role='button'], input, textarea, label"
      );
      if (interactive !== hoveringRef.current) {
        hoveringRef.current = interactive;
        setHovering(interactive);
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <div className="hidden md:block">
      {/* lagging ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ mixBlendMode: "difference" }}
          animate={{
            width: hovering ? 64 : 34,
            height: hovering ? 64 : 34,
            borderColor: hovering
              ? "rgba(139,92,246,0.9)"
              : "rgba(255,255,255,0.55)",
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />
      </motion.div>

      {/* fast dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          style={{ mixBlendMode: "difference" }}
          animate={{ width: hovering ? 0 : 7, height: hovering ? 0 : 7 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </motion.div>
    </div>
  );
};

export default MouseFollower;
