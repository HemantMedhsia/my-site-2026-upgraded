import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import EducationMilestone from "./EducationMilestone";
import { educationData, reverseEducationData } from "./data";

interface EducationTimelineProps {
    isReversed?: boolean;
}

const EducationTimeline: React.FC<EducationTimelineProps> = ({ isReversed }) => {
    const data = isReversed ? reverseEducationData : educationData;

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 65%", "end 55%"],
    });
    // smooth the fill so the spine "draws" itself as you scroll
    const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });

    return (
        <div ref={containerRef} className="relative mx-auto max-w-6xl">
            {/* static spine (faint rail) */}
            <div className="pointer-events-none absolute inset-y-0 left-6 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />

            {/* animated gradient fill that grows with scroll */}
            <motion.div
                style={{ scaleY: fill }}
                className="pointer-events-none absolute inset-y-0 left-6 w-[2px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_14px_rgba(122,90,248,0.7)] md:left-1/2"
            />

            <div className="flex flex-col gap-20 py-6 md:gap-28">
                {data.map((edu, index) => (
                    <EducationMilestone key={`${edu.year}-${edu.degree}`} edu={edu} index={index} />
                ))}
            </div>
        </div>
    );
};

export default EducationTimeline;
