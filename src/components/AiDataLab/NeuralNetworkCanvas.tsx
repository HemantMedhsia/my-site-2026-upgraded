import { useEffect } from "react";
import { useVisible } from "../../Ui";

/**
 * NeuralNetworkCanvas
 * -------------------
 * A hand-drawn (Canvas 2D) neural network that feels alive: layered neurons,
 * softly pulsing nodes, and "signals" that travel from the input layer to the
 * output layer along the edges — like activations firing through a net.
 *
 * Why Canvas 2D instead of WebGL here?
 *  - The shapes are simple (circles + lines) and we want crisp anti-aliased
 *    strokes with glow. Canvas 2D is perfect and easy to read/learn from.
 *
 * Key techniques demonstrated:
 *  - Device-pixel-ratio scaling for a sharp image on retina screens.
 *  - Building a graph (layers -> nodes -> edges) from a config array.
 *  - Particle "signals" that interpolate along an edge each frame.
 *  - Cursor proximity lighting (nodes near the mouse glow brighter).
 *  - Full teardown on unmount.
 */

interface NeuralNetworkCanvasProps {
  /** neurons per layer, left (input) to right (output). */
  layers?: number[];
  className?: string;
}

interface Node {
  x: number;
  y: number;
  layer: number;
  glow: number; // 0..1 current brightness
  phase: number; // for idle pulsing
}

interface Edge {
  from: number; // index into nodes[]
  to: number;
}

interface Signal {
  edge: number; // index into edges[]
  t: number; // 0..1 progress along the edge
  speed: number;
  hue: number;
}

const NeuralNetworkCanvas: React.FC<NeuralNetworkCanvasProps> = ({
  layers = [4, 7, 7, 5, 2],
  className = "",
}) => {
  const { ref: canvasRef, visible } = useVisible<HTMLCanvasElement>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let nodes: Node[] = [];
    let edges: Edge[] = [];
    const signals: Signal[] = [];
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let dpr = 1;

    // ---- Build the graph and position nodes to fill the canvas ----------
    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      edges = [];

      const padX = width * 0.12;
      const usableW = width - padX * 2;

      layers.forEach((countInLayer, layerIndex) => {
        const x =
          layers.length === 1
            ? width / 2
            : padX + (usableW * layerIndex) / (layers.length - 1);
        const gap = height / (countInLayer + 1);
        for (let n = 0; n < countInLayer; n++) {
          nodes.push({
            x,
            y: gap * (n + 1),
            layer: layerIndex,
            glow: 0,
            phase: Math.random() * Math.PI * 2,
          });
        }
      });

      // Fully connect consecutive layers.
      let offset = 0;
      for (let l = 0; l < layers.length - 1; l++) {
        const startA = offset;
        const startB = offset + layers[l];
        for (let a = 0; a < layers[l]; a++) {
          for (let b = 0; b < layers[l + 1]; b++) {
            edges.push({ from: startA + a, to: startB + b });
          }
        }
        offset += layers[l];
      }
    };

    // ---- Spawn a signal on a random edge in the first "gap" -------------
    const spawnSignal = () => {
      if (edges.length === 0) return;
      // Prefer edges leaving the input layer so signals travel the full net.
      const edge = Math.floor(Math.random() * edges.length);
      signals.push({
        edge,
        t: 0,
        speed: 0.012 + Math.random() * 0.02,
        hue: 250 + Math.random() * 60, // violet -> pink range
      });
    };

    // ---- Draw one frame -------------------------------------------------
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // edges
      for (const e of edges) {
        const a = nodes[e.from];
        const b = nodes[e.to];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        const lit = Math.max(a.glow, b.glow);
        ctx.strokeStyle = `rgba(122, 90, 248, ${0.05 + lit * 0.25})`;
        ctx.lineWidth = 0.6 + lit * 1.2;
        ctx.stroke();
      }

      // signals travel along edges; when they reach the end, hop to a
      // connected edge in the next layer so they flow across the whole net.
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i];
        s.t += s.speed;
        const e = edges[s.edge];
        const a = nodes[e.from];
        const b = nodes[e.to];

        if (s.t >= 1) {
          // Light up the node we just reached.
          b.glow = Math.min(1, b.glow + 0.6);
          // Find an onward edge starting at node b.
          const onward: number[] = [];
          for (let k = 0; k < edges.length; k++) {
            if (edges[k].from === e.to) onward.push(k);
          }
          if (onward.length > 0) {
            s.edge = onward[Math.floor(Math.random() * onward.length)];
            s.t = 0;
          } else {
            signals.splice(i, 1); // reached output layer
          }
          continue;
        }

        const x = a.x + (b.x - a.x) * s.t;
        const y = a.y + (b.y - a.y) * s.t;

        // glowing trail
        const grd = ctx.createRadialGradient(x, y, 0, x, y, 9);
        grd.addColorStop(0, `hsla(${s.hue}, 90%, 75%, 0.95)`);
        grd.addColorStop(1, `hsla(${s.hue}, 90%, 60%, 0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const node of nodes) {
        // idle shimmer
        const idle = 0.5 + Math.sin(time * 0.002 + node.phase) * 0.5;

        // cursor proximity boost
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) node.glow = Math.min(1, node.glow + (1 - dist / 110) * 0.08);

        const brightness = Math.max(idle * 0.35, node.glow);
        const r = 3 + brightness * 4;

        // outer glow
        const grd = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          r * 4
        );
        grd.addColorStop(0, `rgba(160, 180, 255, ${0.35 + brightness * 0.5})`);
        grd.addColorStop(1, "rgba(160, 180, 255, 0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fill();

        // solid core
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 255, ${0.7 + brightness * 0.3})`;
        ctx.fill();

        // decay glow toward idle
        node.glow *= 0.94;
      }
    };

    // ---- Loop + timers --------------------------------------------------
    let raf = 0;
    let lastSpawn = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      // Pause drawing while off-screen or the tab is hidden.
      if (!visible.current) return;
      if (time - lastSpawn > 260) {
        spawnSignal();
        lastSpawn = time;
      }
      render(time);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onResize = () => layout();

    layout();
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    if (reduceMotion) {
      render(0); // one static frame
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [layers]);

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};

export default NeuralNetworkCanvas;
