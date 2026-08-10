import { SectionHeader, GradientText } from "../../Ui";

const ResumeHeader: React.FC = () => (
  <SectionHeader
    className="pt-28 md:pt-40"
    gradientTitle={false}
    title={
      <>
        🛠️{" "}
        <GradientText>Things I Know, Stuff I’ve Done</GradientText>
      </>
    }
    description="Want to know what I’ve been up to (professionally 💼, not on weekends 🍕)? My resume’s got all the juicy dev details 💻📜."
    highlight={
      <>
        <GradientText variant="animated">
          Download my resume and let’s build something awesome!
        </GradientText>{" "}
        🚀
      </>
    }
  />
);

export default ResumeHeader;
