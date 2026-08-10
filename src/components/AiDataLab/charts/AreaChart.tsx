import { useId, useRef, useState } from "react";
import { motion } from "motion/react";

/**
 * AreaChart (hand-built SVG, no chart library)
 * --------------------------------------------
 * A smooth gradient area chart that draws itself when scrolled into view and
 * shows a tooltip on hover.
 *
 * Learning notes:
 *  - We map data values into SVG coordinates ourselves (the core of ANY chart
 *    lib): x spreads evenly, y is inverted because SVG's origin is top-left.
 *  - A Catmull-Rom -> Bezier conversion turns our points into a smooth curve.
 *  - motion animates `pathLength` from 0 -> 1 to "draw" the line.
 *  - For the tooltip we translate the mouse's clientX back into a data index.
 */

interface AreaChartProps {
  data: number[];
  labels?: string[];
  height?: number;
  color?: string;
  className?: string;
}

const W = 320; // internal viewBox width (svg scales to its container)
const PAD = 14;

// Build a smooth SVG path through the given points using a cardinal spline.
const smoothPath = (pts: { x: number; y: number }[]) => {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
};

const AreaChart: React.FC<AreaChartProps> = ({
  data,
  labels,
  height = 160,
  color = "#7a5af8",
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  const H = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => ({
    x: PAD + (i / (data.length - 1)) * (W - PAD * 2),
    y: H - PAD - ((v - min) / range) * (H - PAD * 2),
    value: v,
  }));

  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1].x} ${H - PAD} L ${points[0].x} ${H - PAD} Z`;

  const handleMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W; // back to viewBox units
    // nearest data index
    let idx = Math.round(((relX - PAD) / (W - PAD * 2)) * (data.length - 1));
    idx = Math.max(0, Math.min(data.length - 1, idx));
    setHover(idx);
  };

  return (
    <div className={className}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ height }}
        onMouseMove={handleMove}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.45" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* horizontal grid lines */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={PAD}
            x2={W - PAD}
            y1={PAD + f * (H - PAD * 2)}
            y2={PAD + f * (H - PAD * 2)}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* filled area fades in */}
        <motion.path
          d={area}
          fill={`url(#area-${uid})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />

        {/* the line draws itself */}
        <motion.path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />

        {/* hover indicator */}
        {hover !== null && (
          <g>
            <line
              x1={points[hover].x}
              x2={points[hover].x}
              y1={PAD}
              y2={H - PAD}
              stroke="rgba(255,255,255,0.2)"
              strokeDasharray="3 3"
            />
            <circle
              cx={points[hover].x}
              cy={points[hover].y}
              r="4.5"
              fill="#fff"
              stroke={color}
              strokeWidth="2"
            />
          </g>
        )}
      </svg>

      {/* tooltip / footer read-out */}
      <div className="mt-1 flex h-5 items-center justify-center text-xs text-gray-400">
        {hover !== null ? (
          <span>
            <span className="text-white font-semibold">
              {data[hover].toLocaleString()}
            </span>
            {labels?.[hover] ? ` · ${labels[hover]}` : ""}
          </span>
        ) : (
          <span className="opacity-60">hover the graph</span>
        )}
      </div>
    </div>
  );
};

export default AreaChart;
