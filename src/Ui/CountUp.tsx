import { useEffect, useRef, useState } from "react";

/**
 * CountUp
 * -------
 * Animates a number from 0 to `end` the first time it scrolls into view.
 *
 * Learning notes:
 *  - IntersectionObserver tells us when the element enters the viewport.
 *  - requestAnimationFrame + an easing function gives buttery counting.
 *  - We use an "easeOutCubic" curve so it starts fast and settles gently.
 */

interface CountUpProps {
  end: number;
  duration?: number; // ms
  suffix?: string;
  prefix?: string;
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 1800,
  suffix = "",
  prefix = "",
  className,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setValue(Math.round(easeOutCubic(progress) * end));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
};

export default CountUp;
