import React from "react";
import { motion } from "motion/react";
import { MessageSquare, BrainCircuit, Plug, Database, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "../../Ui";
import { revealItem, viewportOnce } from "../../lib";

/**
 * AgentPipeline
 * -------------
 * A compact, premium diagram of how an agentic Gen-AI system actually flows:
 * a user prompt is reasoned over by an agent, which calls tools over MCP,
 * grounds itself with RAG retrieval, and returns a grounded answer.
 * This is the "how I build" story for RAG / MCP / Agents work.
 */

interface Stage {
    icon: LucideIcon;
    title: string;
    sub: string;
    tint: string;
}

const stages: Stage[] = [
    { icon: MessageSquare, title: "Prompt", sub: "User intent", tint: "text-teal-300" },
    { icon: BrainCircuit, title: "Agent", sub: "Plans & reasons", tint: "text-violet-300" },
    { icon: Plug, title: "MCP Tools", sub: "Model Context Protocol", tint: "text-cyan-300" },
    { icon: Database, title: "RAG Retrieval", sub: "Vector search + grounding", tint: "text-pink-300" },
    { icon: Sparkles, title: "Answer", sub: "Grounded response", tint: "text-amber-200" },
];

const Connector: React.FC<{ i: number }> = ({ i }) => (
    <div className="flex items-center justify-center md:flex-1">
        {/* desktop: horizontal flowing rail */}
        <div className="relative hidden h-[2px] w-full overflow-hidden rounded-full bg-white/10 md:block">
            <motion.span
                className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]"
                animate={{ left: ["-5%", "105%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
            />
        </div>
        {/* mobile: vertical flowing rail */}
        <div className="relative h-6 w-[2px] overflow-hidden rounded-full bg-white/10 md:hidden">
            <motion.span
                className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]"
                animate={{ top: ["-20%", "120%"] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
            />
        </div>
    </div>
);

const AgentPipeline: React.FC = () => {
    return (
        <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="gradient-border mb-10"
        >
            <div className="rounded-[1.2rem] bg-[#06070d]/90 p-6 md:p-8">
                <div className="mb-6 flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
                    <div>
                        <h3 className="text-xl font-bold text-white md:text-2xl">
                            Anatomy of my agents
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            How a prompt becomes a grounded answer — reasoning, tools & retrieval.
                        </p>
                    </div>
                    <Badge pulse className="text-cyan-300">
                        RAG · MCP · Agents
                    </Badge>
                </div>

                <div className="flex flex-col md:flex-row md:items-stretch">
                    {stages.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <React.Fragment key={s.title}>
                                <motion.div
                                    custom={i}
                                    variants={revealItem}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={viewportOnce}
                                    className="flex-1"
                                >
                                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-transform duration-300 hover:-translate-y-1 md:flex-col md:text-center">
                                        <span className={`chip-sheen node-glow grid h-11 w-11 shrink-0 place-items-center rounded-xl ${s.tint}`}>
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <div className="text-sm font-semibold text-white">{s.title}</div>
                                            <div className="text-[11px] leading-tight text-gray-400">{s.sub}</div>
                                        </div>
                                    </div>
                                </motion.div>
                                {i < stages.length - 1 && <Connector i={i} />}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
};

export default AgentPipeline;
