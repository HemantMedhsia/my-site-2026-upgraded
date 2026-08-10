import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Github, MousePointer2 } from "lucide-react";
import { Badge, MagneticButton } from "../../Ui";
import ProjectTile from "./ProjectTile";
import type { Project } from "../../Data/projectsData";

interface FeaturedShowcaseProps {
    projects: Project[];
}


const FeaturedShowcase: React.FC<FeaturedShowcaseProps> = ({ projects }) => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    const n = projects.length;
    // Move the track from the first panel to the last one.
    const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((n - 1) / n) * 100}%`]);

    return (
        <>
            {/* ---------- Desktop: pinned horizontal scroll ---------- */}
            <section
                ref={targetRef}
                className="relative hidden md:block"
                style={{ height: `${n * 100}vh` }}
            >
                <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                    <motion.div style={{ x }} className="flex">
                        {projects.map((project, i) => (
                            <article
                                key={project.projectName}
                                className="flex h-screen w-screen shrink-0 items-center justify-center px-10 lg:px-20"
                            >
                                <div className="grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
                                    {/* Image */}
                                    <div className="gradient-border rounded-[1.6rem]">
                                        <div className="group relative overflow-hidden rounded-[1.5rem]">
                                            <img
                                                src={project.secImg}
                                                alt={project.projectName}
                                                className="h-[300px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 lg:h-[440px]"
                                            />
                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="relative">
                                        <img
                                            src={project.svgNumberImg}
                                            alt=""
                                            aria-hidden
                                            className="pointer-events-none absolute -right-4 -top-28 w-40 opacity-20"
                                        />
                                        <Badge>
                                            Featured · {String(i + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
                                        </Badge>
                                        <h3 className="mt-5 text-4xl font-bold leading-tight text-white lg:text-6xl">
                                            {project.projectName}
                                        </h3>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.techStack.split(",").map((t) => (
                                                <span
                                                    key={t}
                                                    className="chip-sheen rounded-full px-3 py-1 text-xs font-medium tracking-wide text-gray-300"
                                                >
                                                    {t.trim()}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-8 flex flex-wrap gap-3">
                                            {project.liveLink && (
                                                <MagneticButton
                                                    onClick={() => window.open(project.liveLink, "_blank")}
                                                    className="shine flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
                                                >
                                                    Visit site <ArrowUpRight className="h-4 w-4" />
                                                </MagneticButton>
                                            )}
                                            {project.githubLink && (
                                                <MagneticButton
                                                    onClick={() => window.open(project.githubLink, "_blank")}
                                                    className="glass flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 hover:text-white"
                                                >
                                                    <Github className="h-4 w-4" /> Code
                                                </MagneticButton>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </motion.div>

                    {/* scroll hint */}
                    <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.25em] text-gray-500">
                        <MousePointer2 className="h-4 w-4" /> scroll to explore
                    </div>

                    {/* horizontal progress bar */}
                    <motion.div
                        style={{ scaleX: scrollYProgress }}
                        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-teal-400 via-violet-500 to-pink-500"
                    />
                </div>
            </section>

            {/* ---------- Mobile: simple stacked tiles ---------- */}
            <div className="grid grid-cols-1 gap-6 px-1 py-6 sm:grid-cols-2 md:hidden">
                {projects.map((project, i) => (
                    <ProjectTile key={project.projectName} project={project} index={i} />
                ))}
            </div>
        </>
    );
};

export default FeaturedShowcase;
