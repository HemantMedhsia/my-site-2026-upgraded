import { useEffect } from "react";
import * as THREE from "three";
import { useVisible } from "../../Ui";

/**
 * NeuralField
 * -----------
 * A live WebGL particle field that behaves like a floating neural network.
 *
 * What it teaches:
 *  - Setting up a minimal three.js scene (scene, camera, renderer) in React.
 *  - Driving thousands of vertices with a single BufferGeometry (fast!).
 *  - A tiny "flow field" so particles drift organically instead of randomly.
 *  - Mouse interaction: particles gently get pushed away from the cursor.
 *  - Drawing dynamic connection lines between nearby particles (the "synapses").
 *  - Correct cleanup so React never leaks GPU memory on unmount.
 *
 * It is purely decorative, so it sits behind content with pointer-events off.
 */

interface NeuralFieldProps {
  /** number of particles. Keep <= ~160 because connections are O(n^2). */
  count?: number;
  /** max distance (in world units) at which two particles get a line. */
  linkDistance?: number;
  className?: string;
}

const NeuralField: React.FC<NeuralFieldProps> = ({
  count = 130,
  linkDistance = 2.2,
  className = "",
}) => {
  // useVisible gives us the mount ref AND a cheap "is it on screen?" flag we
  // poll inside the render loop to pause work when scrolled away.
  const { ref: mountRef, visible } = useVisible<HTMLDivElement>();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Respect accessibility preference — skip the heavy animation entirely.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // --- 1. Renderer -------------------------------------------------------
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // Device without WebGL: silently do nothing (background stays dark).
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // --- 2. Scene + Camera -------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.z = 14;

    // --- 3. Particle data --------------------------------------------------
    // We keep our own JS arrays for position + velocity, then copy positions
    // into the GPU buffer each frame. This is the standard particle pattern.
    const SPREAD = 18; // how wide the cloud is on X/Y
    const DEPTH = 8; // how deep on Z
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const basePhase = new Float32Array(count); // per-particle offset for flow

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * SPREAD;
      positions[i * 3 + 1] = (Math.random() - 0.5) * SPREAD;
      positions[i * 3 + 2] = (Math.random() - 0.5) * DEPTH;
      velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
      basePhase[i] = Math.random() * Math.PI * 2;
    }

    // --- 4. Glowing points -------------------------------------------------
    // A small radial-gradient texture makes each point a soft glowing dot
    // instead of a hard square.
    const makeGlowTexture = () => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      const g = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.25, "rgba(160,180,255,0.85)");
      g.addColorStop(1, "rgba(120,90,248,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(canvas);
      return tex;
    };
    const glow = makeGlowTexture();

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const pointsMat = new THREE.PointsMaterial({
      size: 0.5,
      map: glow,
      transparent: true,
      depthWrite: false, // so overlapping glows blend nicely
      blending: THREE.AdditiveBlending,
      color: new THREE.Color("#8ea2ff"),
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // --- 5. Connection lines ("synapses") ---------------------------------
    // Pre-allocate a big buffer; we only fill the segments we need each frame
    // and hide the rest by collapsing them to the origin.
    const maxSegments = count * 6; // generous cap
    const linePositions = new Float32Array(maxSegments * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeo.setAttribute("position", linePosAttr);
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#7a5af8"),
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // --- 6. Mouse tracking -------------------------------------------------
    // We convert the cursor to a point on the z=0 plane so particles can be
    // pushed away from wherever the user hovers.
    const mouse = new THREE.Vector2(-999, -999);
    const mouseWorld = new THREE.Vector3(-999, -999, 0);
    const raycaster = new THREE.Raycaster();
    const planeZ0 = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(planeZ0, mouseWorld);
    };
    window.addEventListener("pointermove", onPointerMove);

    // --- 7. Resize handling ------------------------------------------------
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // --- 8. Animation loop -------------------------------------------------
    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      // Skip all computation + GPU work while off-screen or tab hidden.
      if (!visible.current) return;

      const t = clock.getElapsedTime();

      // Move particles along a gentle sinusoidal flow field + drift.
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        // flow field: velocity nudged by smooth trig noise
        velocities[ix] += Math.sin(t * 0.3 + basePhase[i]) * 0.00016;
        velocities[ix + 1] += Math.cos(t * 0.25 + basePhase[i]) * 0.00016;

        // mouse repulsion (only if cursor is on the canvas)
        if (mouseWorld.x > -900) {
          const dx = positions[ix] - mouseWorld.x;
          const dy = positions[ix + 1] - mouseWorld.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 9) {
            const f = (9 - distSq) * 0.0009;
            const d = Math.sqrt(distSq) || 1;
            velocities[ix] += (dx / d) * f;
            velocities[ix + 1] += (dy / d) * f;
          }
        }

        // integrate + damp so it never flies off
        positions[ix] += velocities[ix];
        positions[ix + 1] += velocities[ix + 1];
        positions[ix + 2] += velocities[ix + 2];
        velocities[ix] *= 0.96;
        velocities[ix + 1] *= 0.96;
        velocities[ix + 2] *= 0.96;

        // soft wrap-around so the cloud stays on screen
        if (positions[ix] > SPREAD / 2) positions[ix] = -SPREAD / 2;
        if (positions[ix] < -SPREAD / 2) positions[ix] = SPREAD / 2;
        if (positions[ix + 1] > SPREAD / 2) positions[ix + 1] = -SPREAD / 2;
        if (positions[ix + 1] < -SPREAD / 2) positions[ix + 1] = SPREAD / 2;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      // Rebuild the connection lines between nearby particles.
      let seg = 0;
      const linkSq = linkDistance * linkDistance;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const ax = positions[i * 3];
          const ay = positions[i * 3 + 1];
          const az = positions[i * 3 + 2];
          const bx = positions[j * 3];
          const by = positions[j * 3 + 1];
          const bz = positions[j * 3 + 2];
          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq < linkSq && seg < maxSegments) {
            const o = seg * 6;
            linePositions[o] = ax;
            linePositions[o + 1] = ay;
            linePositions[o + 2] = az;
            linePositions[o + 3] = bx;
            linePositions[o + 4] = by;
            linePositions[o + 5] = bz;
            seg++;
          }
        }
      }
      // Collapse any leftover (previous-frame) segments to a single point.
      for (let s = seg; s < maxSegments; s++) {
        const o = s * 6;
        for (let k = 0; k < 6; k++) linePositions[o + k] = 0;
      }
      lineGeo.setDrawRange(0, seg * 2);
      linePosAttr.needsUpdate = true;

      // Slowly orbit the whole cloud for extra depth.
      points.rotation.y = Math.sin(t * 0.05) * 0.25;
      lines.rotation.y = points.rotation.y;

      // Parallax: nudge camera toward the cursor.
      camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 1.0 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    // Render one static frame even when motion is reduced.
    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(tick);
    }

    // --- 9. Cleanup (super important in React!) ---------------------------
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      glow.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [count, linkDistance]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
};

export default NeuralField;
