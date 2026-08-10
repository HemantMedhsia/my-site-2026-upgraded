import { motion } from "motion/react";
import { Activity, TrendingUp, Gauge, Radar } from "lucide-react";
import AreaChart from "./charts/AreaChart";
import BarChart from "./charts/BarChart";
import RadarChart from "./charts/RadarChart";
import RadialGauge from "./charts/RadialGauge";
import { SpotlightCard, Badge } from "../../Ui";
import { revealItem, viewportOnce } from "../../lib";

/**
 * MiniDashboard
 * -------------
 * A fake-but-believable analytics panel that proves "data developer" energy.
 * All four charts are hand-built SVG (no chart library) and animate on view.
 */

// Mock time-series: agent response latency trending down (improving).
const latency = [92, 88, 95, 79, 83, 68, 72, 60, 55, 58, 47, 41];
const latencyLabels = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const throughput = [
  { label: "LLM", value: 82 },
  { label: "RAG", value: 88 },
  { label: "MCP", value: 76 },
  { label: "Agents", value: 71 },
  { label: "Java", value: 93 },
];

const skills = [
  { label: "Java", value: 92 },
  { label: "Spring AI", value: 80 },
  { label: "RAG", value: 88 },
  { label: "Agents", value: 82 },
  { label: "MCP", value: 78 },
  { label: "React", value: 90 },
];

const Card: React.FC<{
  title: string;
  icon: React.ReactNode;
  index: number;
  children: React.ReactNode;
  className?: string;
}> = ({ title, icon, index, children, className = "" }) => (
  <motion.div
    custom={index}
    variants={revealItem}
    initial="hidden"
    whileInView="show"
    viewport={viewportOnce}
    className={className}
  >
    <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-300">
        <span className="text-violet-400">{icon}</span>
        {title}
      </div>
      {children}
    </SpotlightCard>
  </motion.div>
);

const MiniDashboard: React.FC = () => {
  return (
    <div className="mt-12">
      <div className="mb-6 flex justify-center">
        <Badge pulse className="text-gray-400">
          live agent telemetry (illustrative, real charts)
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
        <Card
          title="Agent response latency (ms)"
          icon={<TrendingUp size={16} />}
          index={0}
          className="md:col-span-4"
        >
          <AreaChart data={latency} labels={latencyLabels} color="#7a5af8" />
        </Card>

        <Card
          title="Answer relevance"
          icon={<Gauge size={16} />}
          index={1}
          className="md:col-span-2"
        >
          <div className="flex h-full items-center justify-center py-2">
            <RadialGauge value={96} label="grounded" color="#14b8a6" />
          </div>
        </Card>

        <Card
          title="Stack throughput"
          icon={<Activity size={16} />}
          index={2}
          className="md:col-span-3"
        >
          <BarChart data={throughput} />
        </Card>

        <Card
          title="Skill coverage"
          icon={<Radar size={16} />}
          index={3}
          className="md:col-span-3"
        >
          <div className="flex items-center justify-center">
            <RadarChart data={skills} />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MiniDashboard;
