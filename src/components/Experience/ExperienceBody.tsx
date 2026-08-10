import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpDown } from "lucide-react";
import ExperienceList from "./ExperienceList";

export const ExperienceBody: React.FC = () => {
    const [isReversed, setIsReversed] = useState<boolean>(false);

    const timelineRef = useRef<HTMLUListElement>(null);
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start 65%", "end 55%"],
    });
    const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.4 });

    return (
        <section className="relative px-4 pb-24 pt-4">
            {/* Flip control — matches the Education timeline pill */}
            <div className="mb-16 flex justify-center">
                <motion.button
                    onClick={() => setIsReversed((v) => !v)}
                    whileTap={{ scale: 0.96 }}
                    className="group flex items-center gap-2.5 rounded-full chip-sheen px-5 py-2.5 text-sm font-medium tracking-wide text-gray-200 transition-colors hover:text-white cursor-pointer"
                >
                    <ArrowUpDown className="h-4 w-4 text-violet-300 transition-transform duration-500 group-hover:rotate-180" />
                    {isReversed ? "Newest → Oldest" : "Oldest → Newest"}
                </motion.button>
            </div>

            {/* Timeline with a scroll-drawn gradient spine */}
            <ul ref={timelineRef} className="relative">
                {/* static rail */}
                <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
                {/* animated fill */}
                <motion.div
                    style={{ scaleY: fill }}
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_14px_rgba(122,90,248,0.7)]"
                />

                <ExperienceList isReversed={isReversed} />
            </ul>
        </section>
    );
};


export default ExperienceBody;
