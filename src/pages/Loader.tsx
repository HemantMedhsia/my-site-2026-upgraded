import React, { useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { PenTool } from "lucide-react";

const WRITE_DURATION = 3.1; // seconds for the signature to be "written"
const WRITE_EASE = [0.22, 1, 0.36, 1] as const;

const LoadingPage: React.FC = () => {
    const particles = useMemo(
        () =>
            Array.from({ length: 14 }, () => ({
                left: Math.random() * 100,
                top: Math.random() * 100,
                size: 2 + Math.random() * 2.5,
                delay: Math.random() * 2,
                dur: 2.4 + Math.random() * 2.5,
            })),
        []
    );

    const phrases = [
        "Warming up the neurons",
        "Compiling creativity",
        "Summoning the pixels",
        "Rendering innovation",
        "Almost there",
    ];

    const [phrase, setPhrase] = React.useState(0);
    const [pct, setPct] = React.useState(0);

    useEffect(() => {
        const id = setInterval(() => setPhrase((p) => (p + 1) % phrases.length), 1300);
        return () => clearInterval(id);
    }, []);

    useEffect(() => {
        let raf = 0;
        const start = performance.now();
        const tick = (t: number) => {
            const elapsed = t - start;
            const val = Math.min(99, Math.round((1 - Math.exp(-elapsed / 800)) * 100));
            setPct(val);
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);


    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black text-white"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
        >
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

            {/* twinkling particles */}
            {particles.map((p, i) => (
                <motion.span
                    key={i}
                    className="absolute rounded-full bg-white"
                    style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
                    animate={{ opacity: [0, 0.8, 0], y: [0, -16, 0] }}
                    transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}

            {/* Signature: cursive name written by a travelling pen */}
            <div className="relative flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                    {/* The drawn SVG Signature */}
                    <svg
                        viewBox="0 0 520 180"
                        className="w-[300px] h-auto md:w-[500px] overflow-visible"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            {/* Signature gradient */}
                            <linearGradient
                                id="textStroke"
                                x1="0"
                                y1="0"
                                x2="520"
                                y2="0"
                                gradientUnits="userSpaceOnUse"
                            >
                                <stop offset="0%" stopColor="#2dd4bf" />
                                <stop offset="45%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>

                            {/* Soft glow */}
                            <filter
                                id="signatureGlow"
                                x="-30%"
                                y="-50%"
                                width="160%"
                                height="200%"
                            >
                                <feGaussianBlur
                                    stdDeviation="3"
                                    result="blur"
                                />

                                <feMerge>
                                    {/* <feMergeNode in="blur" /> */}
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* =====================================================
        H
    ====================================================== */}

                        <motion.path
                            d="
            M 35 135
            C 40 110, 48 70, 58 35
            C 61 24, 68 20, 72 27
            C 75 34, 68 55, 63 76

            M 44 91
            C 67 78, 91 72, 113 73

            M 113 73
            C 105 91, 99 113, 101 126
            C 104 140, 118 132, 130 113
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.55,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        E
    ====================================================== */}

                        <motion.path
                            d="
            M 128 108
            C 137 91, 154 82, 163 91
            C 170 99, 158 108, 139 110

            C 139 125, 153 131, 169 121
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.42,
                                delay: 0.45,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        M
    ====================================================== */}

                        <motion.path
                            d="
            M 163 121
            C 169 103, 177 83, 183 82
            C 190 82, 186 111, 188 119

            C 193 105, 201 82, 208 84
            C 216 86, 207 116, 214 121

            C 221 126, 230 112, 237 101
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.48,
                                delay: 0.78,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        A
    ====================================================== */}

                        <motion.path
                            d="
            M 232 119
            C 239 101, 249 88, 258 91
            C 267 94, 257 119, 266 122

            C 274 125, 283 111, 290 97

            M 247 108
            C 259 105, 272 104, 282 106
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.45,
                                delay: 1.12,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        N
    ====================================================== */}

                        <motion.path
                            d="
            M 284 121
            C 290 104, 299 84, 305 87
            C 312 90, 304 116, 311 120

            C 319 124, 329 96, 338 88
            C 346 80, 340 111, 346 119
            C 353 127, 365 115, 374 101
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.48,
                                delay: 1.45,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        T
    ====================================================== */}

                        <motion.path
                            d="
            M 372 104
            C 382 78, 391 54, 398 36

            C 405 20, 411 22, 407 39
            C 402 60, 391 92, 391 109

            C 391 126, 407 128, 420 112
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.48,
                                delay: 1.78,
                                ease: "easeOut",
                            }}
                        />

                        {/* T cross */}
                        <motion.path
                            d="
            M 373 58
            C 398 52, 422 49, 445 48
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.3,
                                delay: 2.05,
                                ease: "easeOut",
                            }}
                        />

                        {/* =====================================================
        FINAL SIGNATURE FLOURISH
    ====================================================== */}

                        <motion.path
                            d="
            M 414 113
            C 435 126, 456 125, 472 111
            C 484 100, 490 88, 487 79

            C 483 69, 473 75, 474 84
            C 475 95, 491 102, 507 96
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 0.55,
                                delay: 2.12,
                                ease: "easeInOut",
                            }}
                        />

                        {/* =====================================================
        GLOW LAYER
    ====================================================== */}

                        <motion.path
                            d="
            M 35 135
            C 40 110, 48 70, 58 35
            C 61 24, 68 20, 72 27
            C 75 34, 68 55, 63 76
            M 44 91
            C 67 78, 91 72, 113 73
            C 105 91, 99 113, 101 126
            C 104 140, 118 132, 130 113

            M 128 108
            C 137 91, 154 82, 163 91
            C 170 99, 158 108, 139 110
            C 139 125, 153 131, 169 121

            M 163 121
            C 169 103, 177 83, 183 82
            C 190 82, 186 111, 188 119
            C 193 105, 201 82, 208 84
            C 216 86, 207 116, 214 121
            C 221 126, 230 112, 237 101

            M 232 119
            C 239 101, 249 88, 258 91
            C 267 94, 257 119, 266 122
            C 274 125, 283 111, 290 97

            M 284 121
            C 290 104, 299 84, 305 87
            C 312 90, 304 116, 311 120
            C 319 124, 329 96, 338 88
            C 346 80, 340 111, 346 119
            C 353 127, 365 115, 374 101

            M 372 104
            C 382 78, 391 54, 398 36
            C 405 20, 411 22, 407 39
            C 402 60, 391 92, 391 109
            C 391 126, 407 128, 420 112
        "
                            fill="none"
                            stroke="url(#textStroke)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            opacity="0.18"
                            filter="url(#signatureGlow)"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 2.6,
                                ease: "easeInOut",
                            }}
                        />
                    </svg>

                    {/* the pen nib riding the writing tip */}
                    <motion.div
                        className="pointer-events-none absolute -top-4 left-0 md:-top-6"
                        initial={{ left: "0%" }}
                        animate={{ left: "100%" }}
                        transition={{ duration: WRITE_DURATION, ease: WRITE_EASE }}
                    >
                        <motion.div
                            animate={{ y: [0, -3, 0, 3, 0], x: [0, 3, 0, -3, 0] }}
                            transition={{ duration: 0.25, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <PenTool className="h-6 w-6 -rotate-90 text-white drop-shadow-[0_0_10px_rgba(139,92,246,0.9)] md:h-8 md:w-8" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* inked flourish underline */}
                <svg
                    viewBox="0 0 320 26"
                    className="mt-1 w-[240px] md:w-[340px]"
                    fill="none"
                >
                    <motion.path
                        d="M6 16 C 70 2, 130 24, 196 10 S 300 2, 314 15"
                        stroke="url(#sigStroke)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.9, delay: WRITE_DURATION * 0.7, ease: "easeInOut" }}
                    />
                    <defs>
                        <linearGradient id="sigStroke" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#14b8a6" />
                            <stop offset="0.5" stopColor="#7a5af8" />
                            <stop offset="1" stopColor="#ec4899" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* tagline reveal after the signature settles */}
                <motion.p
                    className="text-shimmer mt-5 text-[0.6rem] font-semibold tracking-[0.45em] md:text-xs"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: WRITE_DURATION + 0.3, duration: 0.6 }}
                >
                    FULL-STACK · GEN-AI DEVELOPER
                </motion.p>
            </div>

            <div className="mt-10 w-64 max-w-[80vw]">
                <div className="flex items-center justify-between text-xs text-gray-400">
                    <motion.span
                        key={phrase}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="tracking-wide"
                    >
                        {phrases[phrase]}…
                    </motion.span>
                    <span className="font-mono tabular-nums text-gray-300">{pct}%</span>
                </div>
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-teal-400 via-violet-500 to-pink-500"
                        animate={{ width: `${pct}%` }}
                        transition={{ ease: "easeOut", duration: 0.25 }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default LoadingPage