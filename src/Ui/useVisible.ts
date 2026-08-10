import { useEffect, useRef } from "react";

/**
 * useVisible
 * ----------
 * Tracks whether an element is on-screen AND the browser tab is visible.
 *
 * Why it returns a *ref* (not state):
 *  Animation loops (requestAnimationFrame / three.js) run up to 60×/second.
 *  If we exposed React state, every visibility change would re-render. Instead
 *  we expose a mutable ref (`visible.current`) that the loop can poll for free.
 *
 * Usage:
 *   const { ref, visible } = useVisible<HTMLCanvasElement>();
 *   // attach: <canvas ref={ref} />
 *   // in loop: if (!visible.current) return;  // skip expensive work
 *
 * This is THE trick that keeps heavy canvases from draining battery/CPU when
 * they are scrolled off-screen or the user switches tabs.
 */
export function useVisible<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const visible = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let onScreen = true;
    const update = () => {
      visible.current = onScreen && !document.hidden;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        update();
      },
      { threshold: 0 }
    );
    io.observe(el);

    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return { ref, visible };
}

export default useVisible;
