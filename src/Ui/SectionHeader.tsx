import React from "react";
import { motion } from "motion/react";
import { cn, fadeDown, fadeIn, staggerContainer } from "../lib";
import GradientText, { type GradientVariant } from "./GradientText";
import SocialCue from "./SocialCue";

/**
 * SectionHeader
 * -------------
 * ONE component that replaces the seven near-identical page headers
 * (Projects, Experience, Tech Stack, Testimonials, Resume, Education, Contact).
 *
 * Everything that used to be copy-pasted — the entrance animation, the
 * gradient heading, the description, the highlight line, the bouncing arrow and
 * the social row — is now expressed through props. Each real header becomes a
 * ~10 line configuration instead of ~60 lines of duplicated JSX.
 *
 * The heading + paragraphs reveal in a gentle cascade via a `staggerContainer`.
 */

interface SectionHeaderProps {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** bold gradient one-liner under the description */
  highlight?: React.ReactNode;
  /** wrap the title in a gradient. Pass `false` if the title has its own. */
  gradientTitle?: GradientVariant | false;
  align?: "left" | "center";
  showArrow?: boolean;
  showSocials?: boolean;
  /** optional decorative slot rendered inside the header */
  children?: React.ReactNode;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  title,
  description,
  highlight,
  gradientTitle = "brand",
  align = "left",
  showArrow = false,
  showSocials = false,
  children,
  className,
}) => {
  const titleContent = gradientTitle ? (
    <GradientText variant={gradientTitle}>{title}</GradientText>
  ) : (
    title
  );

  return (
    <motion.header
      id={id}
      className={cn("relative w-full py-16 px-6 text-center", className)}
      variants={fadeDown}
      initial="hidden"
      animate="show"
    >
      {children}

      <motion.div variants={staggerContainer(0.25, 0.15)} initial="hidden" animate="show">
        <motion.h1
          variants={fadeIn}
          className={cn(
            "font-extrabold leading-tight text-4xl md:text-5xl",
            align === "left"
              ? "w-full md:w-2xl md:mx-40 text-left"
              : "w-full md:w-2xl mx-auto text-center"
          )}
        >
          {titleContent}
        </motion.h1>

        {description && (
          <motion.p
            variants={fadeIn}
            className={cn(
              "text-gray-400 text-sm mt-6",
              align === "left"
                ? "max-w-md md:mx-46 text-justify"
                : "max-w-2xl mx-auto text-justify leading-relaxed"
            )}
          >
            {description}
          </motion.p>
        )}

        {highlight && (
          <motion.p
            variants={fadeIn}
            className="text-white text-xl font-semibold mt-10"
          >
            {highlight}
          </motion.p>
        )}

        {showArrow && (
          <motion.div
            variants={fadeIn}
            className="text-teal-400 mt-8 text-2xl animate-bounce"
          >
            ↓
          </motion.div>
        )}

        {showSocials && <SocialCue />}
      </motion.div>
    </motion.header>
  );
};

export default SectionHeader;
