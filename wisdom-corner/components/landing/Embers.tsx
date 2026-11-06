"use client";

import { useEffect, useRef, type RefObject } from "react";
import { REDUCED } from "./gsap";

type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; r: number; seed: number };

/**
 * Sparks that lift off the flame and slow motes of lamplight drifting through
 * the dark. Pauses when off-screen and never runs for reduced-motion users.
 */
export default function Embers({ source, className }: { source: RefObject<Element | null>; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia(REDUCED).matches) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const sparks: Spark[] = [];
    // fewer motes on phones: same atmosphere, less work per frame
    const motes: Spark[] = Array.from({ length: w < 640 ? 18 : 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: rand(-0.004, 0.004),
      vy: rand(-0.012, -0.004),
      age: 0,
      life: 1,
      r: rand(0.6, 1.6),
      seed: Math.random() * 100,
    }));

    const flamePoint = () => {
      const el = source.current;
      if (!el) return null;
      const a = el.getBoundingClientRect();
      const b = canvas.getBoundingClientRect();
      return { x: a.left + a.width / 2 - b.left, y: a.top + a.height * 0.15 - b.top };
    };

    let raf = 0;
    let last = performance.now();
    let spawn = 0;
    let visible = true;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // drifting motes, spread across the whole scene
      for (const m of motes) {
        m.x += (m.vx + Math.sin(t * 0.3 + m.seed) * 0.003) * dt;
        m.y += m.vy * dt;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = Math.random();
        }
        const a = 0.18 + 0.14 * Math.sin(t * 0.8 + m.seed);
        dot(ctx, m.x * w, m.y * h, m.r, a);
      }

      // sparks rising off the flame
      const p = flamePoint();
      if (p) {
        spawn += dt * 5;
        while (spawn > 1) {
          spawn -= 1;
          sparks.push({
            x: p.x + rand(-6, 6),
            y: p.y,
            vx: rand(-10, 10),
            vy: rand(-48, -22),
            age: 0,
            life: rand(2.6, 5),
            r: rand(0.7, 1.7),
            seed: Math.random() * 100,
          });
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age > s.life) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += (s.vx + Math.sin(s.age * 1.6 + s.seed) * 14) * dt;
        s.y += s.vy * dt;
        s.vy *= 0.995;
        const k = s.age / s.life;
        dot(ctx, s.x, s.y, s.r * (1 - k * 0.5), Math.sin(Math.PI * k) * 0.85);
      }

      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [source]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) {
  ctx.fillStyle = `rgba(246, 183, 60, ${a * 0.16})`;
  ctx.beginPath();
  ctx.arc(x, y, r * 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(255, 228, 168, ${a})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
