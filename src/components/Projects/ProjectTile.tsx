import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import useSpotlight from "../../Ui/useSpotlight";
import type { Project } from "../../Data/projectsData";

interface ProjectTileProps {
    project: Project;
    index: number;
}

const ProjectTile: React.FC<ProjectTileProps> = ({ project, index }) => {
    const spotlight = useSpotlight<HTMLDivElement>();
    const techs = project.techStack.split(",").map((t) => t.trim()).filter(Boolean);

    return (
        <motion.article
            onMouseMove={spotlight}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            className="spotlight group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-transform duration-300 hover:-translate-y-1.5"
        >
            {/* thumbnail */}
            <div className="relative h-44 overflow-hidden md:h-48">
                <img
                    src={project.secImg}
                    alt={project.projectName}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* hover action buttons */}
                <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {project.liveLink && (
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open live site"
                            className="chip-sheen grid h-9 w-9 place-items-center rounded-full text-teal-200 hover:text-white"
                        >
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    )}
                    {project.githubLink && (
                        <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open GitHub repo"
                            className="chip-sheen grid h-9 w-9 place-items-center rounded-full text-gray-200 hover:text-white"
                        >
                            <Github className="h-4 w-4" />
                        </a>
                    )}
                </div>
            </div>

            {/* body */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white">{project.projectName}</h3>

                <div className="mt-3 flex flex-wrap gap-1.5">
                    {techs.slice(0, 4).map((t) => (
                        <span
                            key={t}
                            className="chip-sheen rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-gray-300"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-auto flex items-center gap-4 pt-4 text-xs uppercase tracking-widest">
                    {project.liveLink && (
                        <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="border-b border-teal-300/70 pb-0.5 text-teal-300 transition hover:opacity-80"
                        >
                            Live
                        </a>
                    )}
                    {project.githubLink && (
                        <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="border-b border-gray-500/70 pb-0.5 text-gray-300 transition hover:opacity-80"
                        >
                            Code
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
};

export default ProjectTile;
