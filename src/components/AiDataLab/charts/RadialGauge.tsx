import { useId } from "react";
import { motion } from "motion/react";

/**
 * RadialGauge (hand-built SVG)
 * ----------------------------
 * A circular progress ring — perfect for "accuracy", "confidence", etc.
 *
 * Learning notes:
 *  - The classic ring trick: a stroked circle whose length equals its
 *    circumference (2πr). We animate `strokeDashoffset` from full -> the
 *    remaining gap, so the coloured arc appears to fill up.
 *  - `pathLength={1}` normalises the dash math to 0..1 so we don't have to
 *    compute the circumference by hand.
 */

interface RadialGaugeProps {
  value: number; // 0..100
  label?: string;
  size?: number;
  color?: string;
  className?: string;
}

const RadialGauge: React.FC<RadialGaugeProps> = ({
  value,
  label,
  size = 130,
  color = "#14b8a6",
  className = "",
}) => {
  const uid = useId().replace(/:/g, "");
  const stroke = 10;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const pct = Math.max(0, Math.min(100, value)) / 100;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          width={size}
          height={size}
        >
          <defs>
            <linearGradient id={`gauge-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor="#7a5af8" />
            </linearGradient>
          </defs>

          {/* track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={stroke}
          />

          {/* progress */}
          <motion.circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={`url(#gauge-${uid})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            initial={{ strokeDashoffset: 1 }}
            whileInView={{ strokeDashoffset: 1 - pct }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{value}%</span>
        </div>
      </div>
      {label && <span className="mt-2 text-xs text-gray-400">{label}</span>}
    </div>
  );
};

export default RadialGauge;
