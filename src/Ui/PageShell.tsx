import React from "react";
import { cn } from "../lib";

/**
 * PageShell
 * ---------
 * A single, reusable luxury backdrop that mirrors the Home / Hero treatment
 * (aurora mesh gradient + faint tech grid + soft vignette). Wrapping every
 * standalone route in this shell is what makes the whole site feel like one
 * cohesive, minimal-luxury product instead of a set of flat black pages.
 *
 * Layers (back -> front):
 *   1. aurora-bg      -> slow drifting northern-lights glow
 *   2. grid-bg        -> faint engineering grid, edge-masked
 *   3. vignette       -> keeps foreground text crisp and readable
 *   4. children       -> the actual page content (z-[1])
 */
interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  /** dial the grid intensity down on dense pages */
  gridOpacity?: number;
}

const PageShell: React.FC<PageShellProps> = ({
  children,
  className,
  gridOpacity = 0.4,
}) => {
  return (
    <div
      className={cn(
        "relative w-full min-h-screen overflow-hidden aurora-bg",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 grid-bg"
        style={{ opacity: gridOpacity }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
};

export default PageShell;
