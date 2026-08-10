import React from "react";
import { cn } from "../lib";

/**
 * GradientText
 * ------------
 * The gradient `bg-clip-text` string was copy-pasted into ~8 headings. Now
 * there is ONE component with named variants. Need a new brand gradient?
 * Add it to `variants` once.
 *
 * It is polymorphic via the `as` prop, so it can render a <span>, <h1>, etc.
 */

export type GradientVariant = "brand" | "warm" | "animated";

const variants: Record<GradientVariant, string> = {
  // teal → purple → pink (primary brand gradient)
  brand:
    "bg-gradient-to-r from-teal-200 via-purple-200 to-pink-400 bg-clip-text text-transparent",
  // warm yellow → pink → purple (used on education/contact)
  warm:
    "bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-500 bg-clip-text text-transparent",
  // the animated shifting gradient defined in App.css
  animated: "animated-gradient-text",
};

interface GradientTextProps {
  as?: React.ElementType;
  variant?: GradientVariant;
  className?: string;
  children: React.ReactNode;
}

const GradientText: React.FC<GradientTextProps> = ({
  as: Tag = "span",
  variant = "brand",
  className,
  children,
}) => {
  return <Tag className={cn(variants[variant], className)}>{children}</Tag>;
};

export default GradientText;
