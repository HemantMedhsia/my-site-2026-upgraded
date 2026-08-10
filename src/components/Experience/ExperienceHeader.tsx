import { motion } from "motion/react";
import { SectionHeader, GradientText, Badge } from "../../Ui";

const ExperienceHeader: React.FC = () => (
  <div className="relative">
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="flex justify-center pt-28 md:pt-36"
    >
      <Badge>💼 3 roles · MERN → Java · 2024 — present</Badge>
    </motion.div>

    <SectionHeader
      className="!py-10"
      title="From Chaos to Clean Code: My Experience Trail"
      description="Nothing came easy — but every tough task taught me something powerful. These roles weren’t just jobs, they were coding classrooms. And I? I was the full-stack sponge. 🧽💡"
      highlight={
        <GradientText variant="animated">
          Keep going… the code stories are waiting below ⬇️📜
        </GradientText>
      }
      showArrow
      showSocials
    />
  </div>
);

export default ExperienceHeader;
