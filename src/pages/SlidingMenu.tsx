import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useVelocity,
  useTransform,
  type Variants,
} from "motion/react";
import { useMusic } from "../context/MusicContext";
import { useNavigate, useLocation } from "react-router-dom";
import { ImGithub, ImLinkedin2 } from "react-icons/im";
import { IoLogoInstagram } from "react-icons/io5";
import {
  X,
  ArrowUpRight,
  Home as HomeIcon,
  Briefcase,
  GraduationCap,
  FileText,
  Mail,
  type LucideIcon,
} from "lucide-react";
import hlogo from "../assets/Images/HelperImgs/h-logo.jpg";

type NavLink = {
  label: string;
  path: string;
  icon: LucideIcon;
  tag: string;
  gradient: string;
};

const links: NavLink[] = [
  { label: "Home", path: "/", icon: HomeIcon, tag: "The hero & overview", gradient: "from-teal-500/50 to-cyan-500/20" },
  { label: "Experience", path: "/experience", icon: Briefcase, tag: "Roles & code stories", gradient: "from-violet-500/50 to-indigo-500/20" },
  { label: "Education", path: "/education", icon: GraduationCap, tag: "Chalkboards to code", gradient: "from-amber-500/50 to-orange-500/20" },
  { label: "Resume", path: "/resume", icon: FileText, tag: "One-page snapshot", gradient: "from-pink-500/50 to-rose-500/20" },
  { label: "Contact", path: "/contactme", icon: Mail, tag: "Let's build together", gradient: "from-fuchsia-500/50 to-purple-500/20" },
];

const socials = [
  { icon: ImGithub, href: "https://github.com/hemantmedhsia", label: "GitHub" },
  { icon: ImLinkedin2, href: "https://www.linkedin.com/in/hemantmedhsia/", label: "LinkedIn" },
  { icon: IoLogoInstagram, href: "https://www.instagram.com/hemant_____g/", label: "Instagram" },
];

const ORIGIN = "92% 7%"; // near the header hamburger (top-right)

const overlayVariants: Variants = {
  hidden: {
    clipPath: `circle(0% at ${ORIGIN})`,
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
  visible: {
    clipPath: `circle(150% at ${ORIGIN})`,
    transition: {
      duration: 0.7,
      ease: [0.76, 0, 0.24, 1],
      when: "beforeChildren",
      staggerChildren: 0.07,
      delayChildren: 0.18,
    },
  },
  exit: {
    clipPath: `circle(0% at ${ORIGIN})`,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: 20, filter: "blur(4px)", transition: { duration: 0.2 } },
};

const SlidingMenu = () => {
  const { isOpen, closeMenu } = useMusic();
  const navigate = useNavigate();
  const location = useLocation();

  // Cursor-following thumbnail preview (desktop only)
  const [hovered, setHovered] = useState<number | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px = useSpring(mouseX, { stiffness: 240, damping: 28, mass: 0.5 });
  const py = useSpring(mouseY, { stiffness: 240, damping: 28, mass: 0.5 });
  // subtle tilt driven by horizontal cursor velocity for a lively feel
  const tilt = useTransform(useVelocity(px), [-1400, 1400], [-14, 14], {
    clamp: true,
  });

  const handleTrack = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handleEnter = (i: number, e: React.MouseEvent) => {
    // Snap the follower to the cursor so the card doesn't slide in from a corner.
    mouseX.jump(e.clientX);
    mouseY.jump(e.clientY);
    px.jump(e.clientX);
    py.jump(e.clientY);
    setHovered(i);
  };

  // Clear the hover preview whenever the menu closes.
  useEffect(() => {
    if (!isOpen) setHovered(null);
  }, [isOpen]);

  const go = (path: string) => {
    navigate(path);
    closeMenu();
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.nav
          key="overlay-menu"
          className="fixed inset-0 z-[60] overflow-hidden aurora-bg"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

          {/* Floating thumbnail preview that follows the cursor (desktop) */}
          <motion.div
            style={{ x: px, y: py }}
            className="pointer-events-none fixed left-0 top-0 z-[65] hidden lg:block"
          >
            <AnimatePresence mode="wait">
              {hovered !== null && (
                <motion.div
                  key={hovered}
                  initial={{ opacity: 0, scale: 0.8, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  style={{ rotate: tilt }}
                  className="relative w-72 -translate-y-1/2 translate-x-8 overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
                >
                  {(() => {
                    const PreviewIcon = links[hovered].icon;
                    return (
                      <div
                        className={`relative h-44 w-full bg-gradient-to-br ${links[hovered].gradient}`}
                      >
                        <div className="absolute inset-0 grid-bg opacity-20" />
                        {/* faux browser chrome */}
                        <div className="flex items-center gap-1.5 p-3">
                          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        </div>
                        {/* watermark icon */}
                        <PreviewIcon
                          className="absolute -bottom-3 right-2 h-24 w-24 text-white/15"
                          strokeWidth={1.25}
                        />
                        {/* label */}
                        <div className="absolute bottom-4 left-4">
                          <div className="text-xl font-bold text-white drop-shadow">
                            {links[hovered].label}
                          </div>
                          <div className="mt-0.5 text-xs tracking-wide text-white/70">
                            {links[hovered].tag}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="relative z-10 flex h-full flex-col p-6 md:p-10">
            {/* Top bar: logo + close */}
            <div className="flex items-center justify-between">
              <motion.button
                variants={item}
                onClick={() => go("/")}
                className="group flex items-center gap-3"
                aria-label="Home"
              >
                <span className="relative">
                  <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-teal-400 via-violet-500 to-pink-500 opacity-70 blur-[3px] transition group-hover:opacity-100" />
                  <img src={hlogo} alt="Hemant Medhsia logo" className="relative h-10 w-10 rounded-xl object-cover" />
                </span>
                <span className="hidden flex-col leading-none sm:flex">
                  <span className="text-sm font-bold tracking-wide text-white">Hemant Medhsia</span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">Full-Stack · Gen-AI</span>
                </span>
              </motion.button>

              <motion.button
                variants={item}
                onClick={closeMenu}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full chip-sheen text-gray-200 transition-all duration-300 hover:rotate-90 hover:text-white"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Body: links + info panel */}
            <div className="flex flex-1 flex-col justify-center gap-12 lg:flex-row lg:items-center lg:justify-between">
              <ul
                className="flex flex-col gap-1 md:gap-2"
                onMouseMove={handleTrack}
              >
                {links.map((l, i) => {
                  const active = location.pathname === l.path;
                  return (
                    <motion.li key={l.path} variants={item}>
                      <button
                        onClick={() => go(l.path)}
                        onMouseEnter={(e) => handleEnter(i, e)}
                        onMouseLeave={() => setHovered((cur) => (cur === i ? null : cur))}
                        className="group flex items-baseline gap-4 md:gap-6"
                      >
                        <span
                          className={`font-mono text-xs transition-colors ${active ? "text-teal-300" : "text-gray-600 group-hover:text-teal-300"
                            }`}
                        >
                          0{i + 1}
                        </span>

                        <span className="relative block overflow-hidden text-4xl font-bold leading-[1.06] sm:text-5xl md:text-7xl">
                          {active ? (
                            <span className="block animated-gradient-text">{l.label}</span>
                          ) : (
                            <>
                              <span className="block text-white/90 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                                {l.label}
                              </span>
                              <span className="absolute inset-0 block translate-y-full animated-gradient-text transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                                {l.label}
                              </span>
                            </>
                          )}
                        </span>

                        <ArrowUpRight className="mb-1 h-5 w-5 -translate-x-2 text-teal-300 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:h-7 md:w-7" />
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Info / CTA panel (desktop) */}
              <motion.div variants={item} className="hidden max-w-xs lg:block">
                <div className="relative w-fit">
                  <span className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-teal-400 via-violet-500 to-pink-500 opacity-60 blur-lg" />
                  <img src={hlogo} alt="" aria-hidden className="relative h-24 w-24 rounded-2xl object-cover" />
                </div>
                <p className="mt-6 text-sm leading-relaxed text-gray-400">
                  Full-Stack &amp; Gen-AI developer crafting premium, motion-rich web
                  experiences — RAG, agents &amp; clean Java backends.
                </p>
                <button
                  onClick={() => go("/contactme")}
                  className="shine mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
                >
                  Let's talk <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            </div>

            {/* Bottom bar: socials */}
            <motion.div
              variants={item}
              className="flex items-center justify-between border-t border-white/10 pt-6 text-gray-400"
            >
              <span className="text-xs tracking-wide">
                © {new Date().getFullYear()} Hemant Medhsia
              </span>
              <div className="flex items-center gap-5">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-teal-300"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default SlidingMenu;
