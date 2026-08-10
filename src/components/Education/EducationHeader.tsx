import { motion } from "motion/react";
import { SectionHeader, GradientText, Badge } from "../../Ui";

const EducationHeader: React.FC = () => (
  <div className="relative">
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="flex justify-center pt-28 md:pt-36"
    >
      <Badge>🎓 5 chapters · 2003 — 2025</Badge>
    </motion.div>

    <SectionHeader
      className="!py-10"
      align="center"
      gradientTitle="warm"
      title="My Educational Odyssey: From Chalkboards to Code"
      description="From the nervous days of 10th boards to late-night MCA coding marathons — this journey is more than just degrees. Every subject, every challenge, every 'try again' shaped the developer I am becoming."
      highlight={
        <GradientText variant="animated">
          Follow the trail below — each milestone tells a story.
        </GradientText>
      }
      showArrow
    />
  </div>
);

export default EducationHeader;
