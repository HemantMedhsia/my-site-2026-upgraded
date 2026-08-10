import { motion } from "motion/react";
import { Sprout, Compass, Code2, Pause, Rocket, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib";
import useSpotlight from "../../Ui/useSpotlight";
import { GradientText } from "../../Ui";
import type { EducationItem, EduIcon } from "./data";

const iconMap: Record<EduIcon, LucideIcon> = {
    sprout: Sprout,
    compass: Compass,
    code: Code2,
    pause: Pause,
    rocket: Rocket,
};

interface EducationMilestoneProps {
    edu: EducationItem;
    index: number;
}

const EducationMilestone: React.FC<EducationMilestoneProps> = ({ edu, index }) => {
    const spotlight = useSpotlight<HTMLElement>();
    const isLeft = index % 2 === 0;
    const Icon = iconMap[edu.icon];

    return (
        <div className="relative">
            {/* Milestone node sitting on the spine */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="absolute left-[1.5rem] md:left-1/2 top-2 z-20 -translate-x-1/2"
            >
                <span className="node-halo node-glow chip-sheen grid h-12 w-12 place-items-center rounded-full text-violet-200">
                    <Icon className="h-5 w-5" />
                </span>
            </motion.div>

            {/* Card wrapper — alternates sides on desktop */}
            <div
                className={cn(
                    "pl-20 md:w-[calc(50%-3.5rem)] md:pl-0",
                    isLeft ? "md:mr-auto md:pr-14" : "md:ml-auto md:pl-14"
                )}
            >
                <motion.article
                    onMouseMove={spotlight}
                    initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="gradient-border spotlight group relative overflow-hidden rounded-2xl"
                >
                    <div className="glass rounded-2xl p-6 md:p-7">
                        {/* year + chapter */}
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="chip-sheen rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-gray-200">
                                {edu.year}
                            </span>
                            <span className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300/80">
                                {edu.chapter}
                            </span>
                        </div>

                        {/* logo + degree */}
                        <div className="mt-5 flex items-center gap-4">
                            <img
                                src={edu.logo}
                                alt={edu.institution}
                                className="h-14 w-14 shrink-0 rounded-full border border-white/15 object-cover shadow-lg shadow-black/40"
                            />
                            <div>
                                <h3 className="text-base font-bold leading-snug md:text-lg">
                                    <GradientText variant="brand">{edu.degree}</GradientText>
                                </h3>
                                <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-400">
                                    <MapPin className="h-3.5 w-3.5 text-pink-400/80" />
                                    <span className="text-gray-300">{edu.institution}</span>
                                    <span className="text-gray-600">·</span>
                                    {edu.location}
                                </p>
                            </div>
                        </div>

                        {/* story */}
                        <p className="mt-5 text-sm leading-relaxed text-gray-300/90">
                            {edu.story}
                        </p>
                    </div>
                </motion.article>
            </div>
        </div>
    );
};

export default EducationMilestone;
