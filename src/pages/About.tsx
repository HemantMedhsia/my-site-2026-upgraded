import React, { useRef } from "react";
import { motion, useScroll } from "motion/react";
import IntroHeading from "../components/About/IntroHeading";
import ProfileSection from "../components/About/ProfileSection";
import useSpotlight from "../Ui/useSpotlight";
import { Badge, GradientText } from "../Ui";

const About: React.FC = () => {
    const sectionRef = useRef(null);
    const spotlight = useSpotlight<HTMLDivElement>();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    return (
        <section className="">
            <div className="min-h-screen w-full py-20 md:px-0 px-3  md:my-20 flex flex-col items-center justify-center relative overflow-hidden ">
                <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
                <IntroHeading scrollYProgress={scrollYProgress} />

                <div className="hidden lg:flex flex-col items-center absolute top-20 right-8">
                                    <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
                                        ABOUT ME
                                    </span>
                                    <span className="h-36 w-[2px] bg-[#1a1443]"></span>
                                </div>

                <motion.div
                    className="z-10 mb-10 flex w-full max-w-5xl flex-col items-center gap-4 md:items-start"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Badge>✦ About me</Badge>
                    <h2 className="text-center text-4xl font-bold leading-tight md:text-left md:text-6xl">
                        The human behind{" "}
                        <GradientText variant="brand">the commits</GradientText>
                        <span className="animated-gradient-text">.</span>
                    </h2>
                    <p className="max-w-xl text-center text-sm text-gray-400 md:text-left">
                        Coffee-fueled, curiosity-driven, and always shipping. Here's the short story.
                    </p>
                </motion.div>

                <motion.div
                    onMouseMove={spotlight}
                    className="w-full max-w-5xl gradient-border spotlight z-10"
                    initial={{ scale: 0.96, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="glass rounded-[1.2rem] p-6 md:p-10">
                        <ProfileSection />
                    </div>
                </motion.div>
            </div>

        </section>
    );
};

export default About;

