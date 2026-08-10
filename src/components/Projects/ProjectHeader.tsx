import { SectionHeader, GradientText } from "../../Ui";

const ProjectHeader: React.FC = () => (
  <SectionHeader
    id="projects"
    className="bg-[#000]"
    title="Turning Ideas into Impact"
    description="Hey, I’m Hemant 👋 A backend engineer who loves building tools that solve real-world problems. I believe code isn't just logic — it’s storytelling, and every project I build tells a story of purpose, precision, and passion."
    highlight={
      <GradientText variant="animated">
        Every line of code counts. Every project is personal.
      </GradientText>
    }
    showArrow
    showSocials
  />
);

export default ProjectHeader;
