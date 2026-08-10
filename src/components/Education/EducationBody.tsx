import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpDown, GraduationCap } from "lucide-react";
import EducationTimeline from "./EducationTimeline";

const EducationBody: React.FC = () => {
    const [isReversed, setIsReversed] = useState<boolean>(false);

    return (
        <section className="relative px-4 pb-28 pt-4">
            {/* Flip control — minimal glass pill */}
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

            <EducationTimeline isReversed={isReversed} />

            {/* Closing note */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7 }}
                className="mx-auto mt-24 flex max-w-xl flex-col items-center text-center"
            >
                <span className="node-glow chip-sheen mb-5 grid h-14 w-14 place-items-center rounded-full text-teal-200">
                    <GraduationCap className="h-6 w-6" />
                </span>
                <p className="text-lg font-semibold text-white">
                    The story continues<span className="animated-gradient-text"> — one commit at a time.</span>
                </p>
                <p className="mt-2 text-sm text-gray-400">
                    Every degree was a chapter; every project since has been a new page.
                </p>
            </motion.div>
        </section>
    );
};

export default EducationBody;
