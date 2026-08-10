import React, { useEffect } from "react";
import { motion, type Variants } from "motion/react";
import leftHand from "../assets/Images/HelperImgs/hand-left.webp";
import rightHand from "../assets/Images/HelperImgs/hand-right.webp";
import bgimg from "../assets/Images/HelperImgs/wwwhirl.svg";
import ScrollHint from "../components/ScrollHint/ScrollHint";
import NeuralField from "../components/Backgrounds/NeuralField";
import { RoleRotator, MagneticButton, Badge } from "../Ui";
import { staggerContainer } from "../lib";

const containerVariants = staggerContainer(0.08, 0.15);

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 16 },
  },
};

const headlineLine1 = "Hi, I'm Hemant —".split(" ");
const headlineLine2 = "I build".split(" ");

const stats = [
  { value: "20+", label: "Projects Shipped" },
  { value: "5+", label: "Tech Stacks" },
  { value: "∞", label: "Cups of Coffee" },
];

const Home: React.FC = () => {
  useEffect(() => {
    const loadPages = async () => {
      await Promise.all([
        import("../pages/Experience"),
        import("../pages/Education"),
      ]);
    };
    loadPages();
  }, []);

  useEffect(() => {
    const shouldScroll = localStorage.getItem("scrollToProjects");
    if (shouldScroll === "true") {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        localStorage.removeItem("scrollToProjects");
      }
    }
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden aurora-bg">
      <div className="absolute inset-0 z-0 grid-bg opacity-70" />

      <div className="absolute inset-0 z-0 opacity-25">
        <img src={bgimg} alt="" className="w-full h-full object-cover" />
      </div>

      {/* WebGL neural particle field */}
      <NeuralField className="z-[1] opacity-90" />

      {/* soft vignette so text stays readable */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/30 via-transparent to-black/70" />

      <motion.img
        src={leftHand}
        alt="Left Hand"
        className="absolute left-0 top-10 w-32 sm:w-40 lg:w-62 z-[3] float"
        initial={{ x: -200, opacity: 0, rotate: -30 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 10, duration: 1 }}
        whileHover={{ scale: 1.1, rotate: -10 }}
      />

      <div className="relative z-[4] text-center px-4 mt-60">

        <div className="mx-auto max-w-5xl px-2 sm:px-6">
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-left font-bold text-white text-4xl sm:text-5xl lg:text-7xl leading-tight"
          >
            <span className="inline-flex flex-wrap justify-center gap-x-3">
              {headlineLine1.map((w, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block">
                  {w}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="mt-2 inline-flex flex-wrap items-baseline justify-start gap-x-3">
              {headlineLine2.map((w, i) => (
                <motion.span key={i} variants={wordVariants} className="inline-block">
                  {w}
                </motion.span>
              ))}
              <motion.span variants={wordVariants} className="text-cyan-300 inline-block">
                experiences
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block">
                that leave an
              </motion.span>
              <motion.span
                variants={wordVariants}
                className="animated-gradient-text inline-block text-6xl sm:text-7xl lg:text-9xl"
              >
                impact.
              </motion.span>
            </span>
          </motion.h1>

          {/* role rotator */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-6 text-xl sm:text-2xl text-gray-300"
          >
            I'm a{" "}
            <RoleRotator
              roles={[
                "Full-Stack Developer",
                "Creative AI Engineer",
                "Data Developer",
                "UI/UX Tinkerer",
              ]}
            />
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollTo("projects")}
              className="shine rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-violet-500/25"
            >
              View My Work
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo("ai-data-lab")}
              className="rounded-full border border-white/15 glass px-7 py-3 text-base font-semibold text-gray-200 hover:text-white"
            >
              Explore the AI Lab
            </MagneticButton>
          </motion.div>

          {/* stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="mt-12 flex items-center justify-center gap-8 sm:gap-12"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {s.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-gray-400">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 flex justify-center mt-10"
          >
            <Badge pulse>Available for freelance &amp; full-time</Badge>
          </motion.div>
        </div>

        <div className="mt-8">
          <ScrollHint />
        </div>
      </div>

      <motion.img
        src={rightHand}
        alt="Right Hand"
        className="absolute right-0 bottom-0 w-32 sm:w-40 lg:w-52 z-[3] float"
        initial={{ x: 200, opacity: 0, rotate: 30 }}
        animate={{ x: 0, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 10, duration: 1 }}
        whileHover={{ scale: 1.1, rotate: 10 }}
      />
    </div>
  );
};

export default Home;
