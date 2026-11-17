import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Point = {
  x: number;
  y: number;
  z: number;
  accent: boolean;
  px: number;
  py: number;
  pz: number;
  ps: number;
};

const NODE_COUNT = 150;
const LINK_DISTANCE = 0.34;

function buildSphere() {
  const points: Point[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      accent: i % 11 === 0,
      px: 0,
      py: 0,
      pz: 0,
      ps: 1,
    });
  }
  const edges: [Point, Point][] = [];
  points.forEach((a, i) => {
    for (const b of points.slice(i + 1)) {
      if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < LINK_DISTANCE) edges.push([a, b]);
    }
  });
  return { points, edges };
}

/** Decorative rotating sphere of connected nodes, drawn on a canvas with design-token colors. */
export function NodeSphere({ className, label }: { className?: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const cyan = css.getPropertyValue("--cyan").trim();
    const amber = css.getPropertyValue("--amber").trim();
    const { points, edges } = buildSphere();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let angle = 0.6;
    let frame = 0;
    const tilt = 0.38;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const R = Math.min(width, height) * 0.42;
      const cx = width / 2;
      const cy = height / 2;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (const p of points) {
        const x1 = p.x * cosA + p.z * sinA;
        const z1 = -p.x * sinA + p.z * cosA;
        const y2 = p.y * cosT - z1 * sinT;
        const z2 = p.y * sinT + z1 * cosT;
        const s = 2.8 / (2.8 - z2);
        p.px = cx + x1 * R * s;
        p.py = cy + y2 * R * s;
        p.pz = z2;
        p.ps = s;
      }

      ctx.lineWidth = 0.7;
      ctx.strokeStyle = cyan;
      for (const [a, b] of edges) {
        const depth = ((a.pz + b.pz) / 2 + 1) / 2;
        ctx.globalAlpha = 0.04 + depth * 0.32;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }

      for (const p of points) {
        const depth = (p.pz + 1) / 2;
        const accent = p.accent;
        ctx.globalAlpha = 0.25 + depth * 0.75;
        ctx.fillStyle = accent ? amber : cyan;
        ctx.shadowColor = accent ? amber : cyan;
        ctx.shadowBlur = accent ? 14 : 6 * depth;
        ctx.beginPath();
        ctx.arc(p.px, p.py, (accent ? 2.6 : 1.3) * p.ps * (0.6 + depth * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      if (!reduced) {
        angle += 0.0022;
        frame = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div aria-hidden className="glow-orb absolute inset-[8%] rounded-full" />
      <canvas ref={canvasRef} role="img" aria-label={label} className="relative h-full w-full" />
    </div>
  );
}
