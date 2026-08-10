import React from "react";
import { cn } from "../lib";

/**
 * Badge
 * -----
 * The little glass "pill" (optionally with a pulsing status dot or an icon)
 * appeared inline in the hero, the AI lab, and the dashboard. One primitive
 * now covers all three.
 */

interface BadgeProps {
  children: React.ReactNode;
  /** show the animated ping dot (e.g. "Available", "live") */
  pulse?: boolean;
  /** optional leading icon */
  icon?: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  pulse = false,
  icon,
  className,
}) => {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-gray-300",
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-400" />
        </span>
      )}
      {icon}
      {children}
    </span>
  );
};

export default Badge;
