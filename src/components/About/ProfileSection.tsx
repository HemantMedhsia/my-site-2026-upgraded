import { motion } from "motion/react";
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Briefcase, ArrowRight, FileText } from "lucide-react";
import profileImage from "../../assets/Images/HelperImgs/cropedProfile2.jpg";
import hoverEffect from "hover-effect";
import gProfile from "../../assets/Images/HelperImgs/gProfile1.png";
import overlayImg from "../../assets/Images/HelperImgs/overlay.png";
import { Badge, MagneticButton, CountUp, GradientText } from "../../Ui";

const techPills = ["React", "Node.js", "TypeScript", "Java", "Spring Boot", "MongoDB"];

const stats = [
    { end: 2, suffix: "+", label: "Years Coding" },
    { end: 3, suffix: "", label: "Companies" },
    { end: 15, suffix: "+", label: "Technologies" },
];

const ProfileSection: React.FC = () => {
    const imageRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!imageRef.current) return;
        try {
            new hoverEffect({
                parent: imageRef.current,
                intensity: 0.3,
                image1: profileImage,
                image2: gProfile,
                displacementImage: overlayImg,
            });
        } catch (error) {
            console.error("Hover effect failed to initialize:", error);
        }
        return () => {
            if (imageRef.current) imageRef.current.innerHTML = "";
        };
    }, []);

    const scrollToProjects = () =>
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

    return (
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            {/* ---------- Portrait ---------- */}
            <motion.div
                className="flex flex-col items-center gap-5"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, type: "spring", stiffness: 100 }}
            >
                <div className="relative">
                    {/* soft aura */}
                    <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-teal-500 via-violet-500 to-pink-500 opacity-40 blur-2xl" />
                    {/* gradient ring */}
                    <div className="relative rounded-full bg-gradient-to-tr from-teal-400 via-violet-500 to-pink-500 p-[3px] float shadow-2xl shadow-violet-500/20">
                        <div
                            ref={imageRef}
                            className="h-52 w-52 overflow-hidden rounded-full bg-black lg:h-60 lg:w-60"
                        />
                    </div>
                </div>

                <Badge pulse>Open to opportunities</Badge>

                <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-400">
                    <span className="chip-sheen inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                        <MapPin className="h-3.5 w-3.5 text-pink-400/80" /> India
                    </span>
                    <span className="chip-sheen inline-flex items-center gap-1.5 rounded-full px-3 py-1">
                        <Briefcase className="h-3.5 w-3.5 text-teal-300/80" /> Full-Stack Dev
                    </span>
                </div>
            </motion.div>

            {/* ---------- Story ---------- */}
            <motion.div
                className="space-y-6"
                initial={{ x: 40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                <h2 className="text-center text-4xl font-extrabold leading-tight text-white md:text-left md:text-5xl">
                    Hey, I'm{" "}
                    <GradientText variant="animated">Hemant</GradientText>{" "}
                    <span className="inline-block">👋</span>
                </h2>

                <p className="text-base leading-relaxed text-gray-400 md:text-lg">
                    A developer who <span className="font-semibold text-white">thrives in the playground of the web</span> —
                    turning fuzzy ideas into products that feel effortless. Front-end sparkle or back-end
                    depth, I love making things <span className="text-white">come alive</span>.
                </p>

                <p className="text-base leading-relaxed text-gray-400 md:text-lg">
                    These days I'm going deeper into <span className="text-white">Java &amp; Spring Boot</span> to
                    level up my backend craft — building code that's as expressive as it is reliable.
                </p>

                {/* tech pills */}
                <div className="flex flex-wrap gap-2">
                    {techPills.map((t) => (
                        <span
                            key={t}
                            className="chip-sheen rounded-full px-3 py-1 text-xs font-medium tracking-wide text-gray-200"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* stats */}
                <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                    {stats.map((s) => (
                        <div key={s.label} className="text-center md:text-left">
                            <CountUp
                                end={s.end}
                                suffix={s.suffix}
                                className="animated-gradient-text text-2xl font-bold md:text-3xl"
                            />
                            <div className="mt-1 text-[11px] uppercase tracking-widest text-gray-500">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                    <MagneticButton
                        onClick={scrollToProjects}
                        className="shine flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
                    >
                        See my work <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                    <MagneticButton
                        onClick={() => navigate("/resume")}
                        className="glass flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 hover:text-white"
                    >
                        <FileText className="h-4 w-4" /> Resume
                    </MagneticButton>
                </div>
            </motion.div>
        </div>
    );
};

export default ProfileSection;
