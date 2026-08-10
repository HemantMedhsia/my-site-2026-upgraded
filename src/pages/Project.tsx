import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, ChevronDown } from "lucide-react";
import FeaturedShowcase from "../components/Projects/FeaturedShowcase";
import ProjectTile from "../components/Projects/ProjectTile";
import ProjectHeader from "../components/Projects/ProjectHeader";
import projectData from "../Data/projectsData";
import { Badge, MagneticButton } from "../Ui";

const INITIAL_GRID = 6;

const Project: React.FC = () => {
    // Featured projects keep the dramatic full-width showcase; the rest live in
    // a compact grid so the section stays short no matter how many I add.
    const featured = projectData.filter((p) => p.featured);
    const showcase = featured.length > 0 ? featured : projectData.slice(0, 2);
    const rest = projectData.filter((p) => !showcase.includes(p));

    const [showAll, setShowAll] = useState(false);
    const visibleRest = showAll ? rest : rest.slice(0, INITIAL_GRID);

    return (
        <div className="px-4 md:px-0">
            <ProjectHeader />

            {/* Featured — cinematic horizontal pinned showcase */}
            <FeaturedShowcase projects={showcase} />

            {/* Compact grid for everything else */}
            {rest.length > 0 && (
                <div className="mx-auto mt-10 max-w-6xl pb-24">
                    <div className="mb-8 flex flex-col items-center gap-3 text-center">
                        <Badge icon={<LayoutGrid size={15} />}>More builds</Badge>
                        <h3 className="text-2xl font-bold text-white md:text-3xl">
                            The rest of the workshop
                        </h3>
                        <p className="max-w-md text-sm text-gray-400">
                            Smaller experiments, client work and things I shipped along the way.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <AnimatePresence initial={false}>
                            {visibleRest.map((project, index) => (
                                <ProjectTile
                                    key={project.projectName}
                                    project={project}
                                    index={index}
                                />
                            ))}
                        </AnimatePresence>
                    </div>

                    {rest.length > INITIAL_GRID && (
                        <div className="mt-10 flex justify-center">
                            <MagneticButton
                                onClick={() => setShowAll((v) => !v)}
                                className="glass flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 hover:text-white"
                            >
                                {showAll ? "Show less" : `Show all ${rest.length} projects`}
                                <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
                                    <ChevronDown className="h-4 w-4" />
                                </motion.span>
                            </MagneticButton>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Project;
