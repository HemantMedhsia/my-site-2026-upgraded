import { SectionHeader, GradientText } from "../../Ui";

const TestimonialMarqueeHeader: React.FC = () => (
  <SectionHeader
    className="bg-[#000]"
    gradientTitle={false}
    title={
      <>
        💌{" "}
        <GradientText>Love Letters? Nah... Just Really Nice Feedback</GradientText>{" "}
        😄
      </>
    }
    description="💬 From fellow devs 👨‍💻 to internet strangers 🌍 — these are the sweet little messages 🍬 that fuel my motivation 🚀 (and my coffee addiction ☕). Wanna drop one too? Slide in like a smooth console.log() 🛷😉"
  />
);

export default TestimonialMarqueeHeader;
