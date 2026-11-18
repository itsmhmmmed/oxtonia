import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

const SIZE = 400;
const NODE_COUNT = 92;
const LINK_DISTANCE = 0.42;

/** Small deterministic PRNG so the server and the browser draw the same picture. */
function random(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Number(n.toFixed(2));

function buildSphere() {
  const rand = random(7);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const yaw = 0.6;
  const tilt = 0.38;
  const R = SIZE * 0.4;
  const c = SIZE / 2;

  const pts = Array.from({ length: NODE_COUNT }, (_, i) => {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const x = Math.cos(golden * i) * r;
    const z = Math.sin(golden * i) * r;
    const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
    const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
    const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
    const s = 3 / (3 - z2);
    return { x, y, z, sx: c + x1 * R * s, sy: c + y2 * R * s, depth: (z2 + 1) / 2 };
  });

  const edges: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    o: number;
    from: string;
    d: number;
  }[] = [];
  pts.forEach((a, i) => {
    for (const b of pts.slice(i + 1)) {
      if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) >= LINK_DISTANCE) continue;
      const mx = (a.sx + b.sx) / 2 - c;
      const my = (a.sy + b.sy) / 2 - c;
      const len = Math.hypot(mx, my) || 1;
      const push = 50 + rand() * 120;
      const dx = (mx / len) * push + (rand() - 0.5) * 140;
      const dy = (my / len) * push + (rand() - 0.5) * 140;
      const rot = (rand() - 0.5) * 220;
      edges.push({
        x1: f(a.sx),
        y1: f(a.sy),
        x2: f(b.sx),
        y2: f(b.sy),
        o: f(0.1 + ((a.depth + b.depth) / 2) * 0.5),
        from: `translate(${f(dx)}px, ${f(dy)}px) rotate(${f(rot)}deg) scale(${f(0.5 + rand() * 0.8)})`,
        d: Math.round(rand() * 450),
      });
    }
  });

  const nodes = pts.map((p) => ({
    cx: f(p.sx),
    cy: f(p.sy),
    r: f(1.1 + p.depth * 1.7),
    o: f(0.3 + p.depth * 0.7),
    d: 1250 + Math.round(rand() * 350),
  }));

  return { edges, nodes };
}

const SPHERE = buildSphere();

/**
 * Hero visual: translucent fragments scattered on load snap into a sphere of connected
 * nodes once, then stay still. Reduced-motion users see the finished sphere directly.
 */
export function AssemblingSphere({ label, className }: { label: string; className?: string }) {
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAssembled(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={label}
      data-state={assembled ? "assembled" : "scattered"}
      className={cn("overflow-visible text-foreground", className)}
    >
      <g stroke="currentColor" strokeWidth={0.8} strokeLinecap="round">
        {SPHERE.edges.map((e, i) => (
          <line
            key={i}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            className="sphere-frag"
            style={{ "--o": e.o, "--from": e.from, "--d": `${e.d}ms` } as CSSProperties}
          />
        ))}
      </g>
      <g fill="currentColor">
        {SPHERE.nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            className="sphere-node"
            style={{ "--o": n.o, "--d": `${n.d}ms` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
