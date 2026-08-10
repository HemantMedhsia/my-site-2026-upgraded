import { motion } from "motion/react";
import {
  Brain,
  Database,
  Sparkles,
  LineChart,
  Network,
  Coffee,
  Cpu,
} from "lucide-react";
import NeuralNetworkCanvas from "./NeuralNetworkCanvas";
import AgentPipeline from "./AgentPipeline";
import MiniDashboard from "./MiniDashboard";
import { SpotlightCard, CountUp, Badge, GradientText } from "../../Ui";
import { revealItem, viewportOnce } from "../../lib";

/**
 * AiDataLab
 * ---------
 * A showcase section that argues "I ship real Gen-AI products".
 * It combines a live neural-network canvas, an agentic RAG/MCP pipeline, a
 * telemetry dashboard, a bento grid of capabilities, and animated stats —
 * all revealing on scroll and grounded in an advanced-Java + React skillset.
 */

const capabilities = [
  {
    icon: Brain,
    title: "Generative AI Engineering",
    desc: "LLM apps, prompt & context design, streaming responses and eval-driven iteration — models turned into real products.",
    accent: "from-violet-500/20 to-fuchsia-500/10",
  },
  {
    icon: Database,
    title: "RAG Pipelines",
    desc: "Embeddings, vector search, chunking & re-ranking — grounded, cited answers instead of confident hallucinations.",
    accent: "from-teal-500/20 to-cyan-500/10",
  },
  {
    icon: Network,
    title: "Agents & MCP",
    desc: "Tool-calling agents orchestrated over the Model Context Protocol — planning, memory and safe tool execution.",
    accent: "from-cyan-500/20 to-sky-500/10",
  },
  {
    icon: Coffee,
    title: "Java + Spring Boot AI",
    desc: "Scalable AI microservices with Spring AI — enterprise-grade backends that expose LLMs, tools and retrieval as APIs.",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    icon: Sparkles,
    title: "React AI Interfaces",
    desc: "Streaming chat UIs, generative & motion-rich frontends that make AI feel responsive, premium and alive.",
    accent: "from-pink-500/20 to-rose-500/10",
  },
  {
    icon: LineChart,
    title: "Evals & Telemetry",
    desc: "Eval harnesses, tracing and dashboards that keep agents reliable — measuring latency, relevance and drift.",
    accent: "from-sky-500/20 to-indigo-500/10",
  },
];

const stats = [
  { end: 10, suffix: "+", label: "RAG pipelines" },
  { end: 8, suffix: "+", label: "AI agents shipped" },
  { end: 15, suffix: "+", label: "MCP tools wired" },
  { end: 5, suffix: "+", label: "LLMs integrated" },
];

const AiDataLab: React.FC = () => {
  return (
    <section
      id="ai-data-lab"
      className="relative w-full overflow-hidden py-24 md:py-32 px-4 md:px-10 aurora-bg"
    >
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-14 flex flex-col items-center text-center"
        >
          <Badge icon={<Cpu size={16} />} className="text-teal-300">
            Gen-AI Lab
          </Badge>
          <h2 className="mt-5 text-4xl md:text-6xl font-bold text-white">
            Building with <span className="text-shimmer">Gen AI</span>,{" "}
            <GradientText variant="animated">agents &amp; RAG</GradientText>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-gray-400">
            An advanced Java engineer &amp; React UI designer shipping real LLM
            products — retrieval-augmented, tool-calling agents over MCP, wrapped
            in interfaces that feel alive. Hover the network to fire its neurons.
          </p>
        </motion.div>

        {/* Live neural network panel */}
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="gradient-border mb-10"
        >
          <div className="relative overflow-hidden rounded-[1.2rem] bg-[#06070d]">
            <div className="h-[340px] w-full md:h-[420px]">
              <NeuralNetworkCanvas />
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-xs md:text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Network size={16} className="text-violet-400" />
                input → hidden × 3 → output
              </span>
              <span className="hidden md:block">signals firing in real time</span>
            </div>
          </div>
        </motion.div>

        {/* Agentic RAG / MCP pipeline */}
        <AgentPipeline />

        {/* Live telemetry dashboard */}
        <MiniDashboard />

        {/* Capability bento grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                custom={i}
                variants={revealItem}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
              >
                <SpotlightCard className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-transform duration-300 hover:-translate-y-1.5">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.accent} ring-1 ring-white/10`}
                  >
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {c.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Animated stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              variants={revealItem}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-bold animated-gradient-text">
                <CountUp end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs md:text-sm text-gray-400">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiDataLab;
