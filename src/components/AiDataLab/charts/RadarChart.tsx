import { motion } from "motion/react";

/**
 * RadarChart (hand-built SVG)
 * ---------------------------
 * A skill "web" — each axis is a skill, the filled polygon shows proficiency.
 *
 * Learning notes:
 *  - Points sit on a circle: angle = -90° (top) + i * (360/n). We convert
 *    polar (angle, radius) -> cartesian (x, y) with cos/sin.
 *  - Radius per axis = value/100 * maxRadius.
 *  - The polygon scales up from the centre when it enters the viewport.
 */

interface RadarChartProps {
  data: { label: string; value: number }[]; // value 0..100
  size?: number;
  className?: string;
}

const RadarChart: React.FC<RadarChartProps> = ({
  data,
  size = 220,
  className = "",
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 34;
  const n = data.length;

  const pointAt = (i: number, r: number) => {
    const angle = (-90 + (360 / n) * i) * (Math.PI / 180);
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  };

  // concentric grid rings
  const rings = [0.25, 0.5, 0.75, 1];

  // data polygon
  const dataPts = data.map((d, i) => pointAt(i, (d.value / 100) * maxR));
  const polygon = dataPts.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={`w-full ${className}`} style={{ maxHeight: size }}>
      {/* grid rings */}
      {rings.map((f) => (
        <polygon
          key={f}
          points={data
            .map((_, i) => {
              const p = pointAt(i, maxR * f);
              return `${p.x},${p.y}`;
            })
            .join(" ")}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
        />
      ))}

      {/* axes + labels */}
      {data.map((d, i) => {
        const edge = pointAt(i, maxR);
        const labelPt = pointAt(i, maxR + 16);
        return (
          <g key={d.label}>
            <line
              x1={cx}
              y1={cy}
              x2={edge.x}
              y2={edge.y}
              stroke="rgba(255,255,255,0.08)"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="9"
              fill="rgba(255,255,255,0.6)"
            >
              {d.label}
            </text>
          </g>
        );
      })}

      {/* the skill polygon grows from the centre */}
      <motion.polygon
        points={polygon}
        fill="rgba(122,90,248,0.30)"
        stroke="#7a5af8"
        strokeWidth="2"
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.2 }}
      />

      {/* vertices */}
      {dataPts.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3"
          fill="#fff"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 + i * 0.05 }}
        />
      ))}
    </svg>
  );
};

export default RadarChart;
