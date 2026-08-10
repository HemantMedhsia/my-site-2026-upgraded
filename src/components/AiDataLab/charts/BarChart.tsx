import { motion } from "motion/react";

/**
 * BarChart (hand-built SVG)
 * -------------------------
 * Vertical bars that grow from the baseline with a staggered spring when the
 * chart scrolls into view.
 *
 * Learning notes:
 *  - Each bar is a <motion.rect>. We animate `scaleY` from 0 -> 1 and set
 *    transformOrigin to the bottom so it grows upward (SVG scales from origin).
 *  - `staggerChildren` on the parent group creates the cascading effect.
 */

interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  className?: string;
}

const W = 320;
const PAD = 16;

const BarChart: React.FC<BarChartProps> = ({
  data,
  height = 170,
  className = "",
}) => {
  const H = height;
  const max = Math.max(...data.map((d) => d.value)) || 1;
  const slot = (W - PAD * 2) / data.length;
  const barW = slot * 0.5;
  const colors = ["#14b8a6", "#7a5af8", "#ec4899", "#00dbde", "#f59e0b"];

  return (
    <div className={className}>
      <motion.svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ height }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        {/* baseline */}
        <line
          x1={PAD}
          x2={W - PAD}
          y1={H - PAD}
          y2={H - PAD}
          stroke="rgba(255,255,255,0.12)"
        />

        {data.map((d, i) => {
          const barH = (d.value / max) * (H - PAD * 2);
          const x = PAD + slot * i + (slot - barW) / 2;
          const y = H - PAD - barH;
          const color = colors[i % colors.length];
          return (
            <g key={d.label}>
              <motion.rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={4}
                fill={color}
                style={{ transformOrigin: `${x + barW / 2}px ${H - PAD}px` }}
                variants={{
                  hidden: { scaleY: 0, opacity: 0 },
                  show: {
                    scaleY: 1,
                    opacity: 1,
                    transition: { type: "spring", stiffness: 120, damping: 14 },
                  },
                }}
              />
              <text
                x={x + barW / 2}
                y={H - PAD + 12}
                textAnchor="middle"
                fontSize="9"
                fill="rgba(255,255,255,0.55)"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </motion.svg>
    </div>
  );
};

export default BarChart;
