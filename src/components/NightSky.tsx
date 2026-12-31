"use client";

import { PointerEvent, ReactNode, useCallback, useEffect, useRef, useState } from "react";

import { AMBER, moveStroke, Paint, Point, startStroke, Step, Stroke } from "../lib/brush";
import { Swing } from "./Swing";

const PAINTS: { name: string; color: Paint }[] = [
  { name: "Amber", color: AMBER },
  { name: "White", color: [255, 255, 255] },
  { name: "Violet", color: [122, 98, 236] },
];
const WHITE = PAINTS[1].color;

const moonAt = (w: number, h: number) =>
  w < 800 ? { x: w * 0.79, y: 192, r: Math.min(w * 0.17, 90) } : { x: w * 0.8, y: h * 0.43, r: Math.min(w * 0.16, h * 0.29) };

// The opening picture as a list of small steps: stars, a crescent moon, shooting stars.
const nightSky = (w: number, h: number): Step[] => {
  const steps: Step[] = [];
  const phone = w < 800;
  const { r, ...moon } = moonAt(w, h);

  for (let i = 0; i < (phone ? 22 : 70); i++) {
    // kept away from the text, where they would look like stray dots
    const x = phone ? Math.random() * w : w * (0.56 + Math.random() * 0.44);
    const y = phone ? 128 + Math.random() * 116 : 90 + Math.random() * (h - 180);
    const size = 0.6 + Math.random() * 1.5;
    steps.push((ctx) => {
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.35 + Math.random() * 0.5;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  }

  // one sweep down the right side, thin at both tips
  const sweep = startStroke(r * 0.62, AMBER);
  for (let i = 0; i <= 90; i++) {
    const t = i / 90;
    const angle = (t - 0.5) * Math.PI * 1.25 - 0.35;
    const to = { x: moon.x + Math.cos(angle) * r * 0.75, y: moon.y + Math.sin(angle) * r * 0.75 };
    steps.push((ctx) => moveStroke(ctx, sweep, to, 0.03 + Math.sin(t * Math.PI) * 0.97));
  }

  const streaks = phone
    ? [[0.52, 142, 0.24]]
    : [[0.63, h * 0.2, 0.09], [0.98, h * 0.13, 0.1], [0.94, h * 0.62, 0.1], [0.66, h * 0.66, 0.07]];
  for (const [sx, y, length] of streaks) {
    const streak = startStroke(phone ? 5 : 9, WHITE);
    const parts = 16;
    // thin tail to bright head
    for (let i = 0; i <= parts; i++) {
      const to = { x: w * (sx - (length * i) / parts), y: y + (w * length * 0.42 * i) / parts };
      steps.push((ctx) => moveStroke(ctx, streak, to, 0.1 + (i / parts) * 0.9));
    }
  }
  return steps;
};

export const NightSky = ({ children, swing = false }: { children: ReactNode; swing?: boolean }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paint, setPaint] = useState(PAINTS[0]);
  const stroke = useRef<Stroke | null>(null);
  const frame = useRef(0);

  // Clears the canvas and paints the opening picture, step by step unless motion is reduced.
  const start = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    cancelAnimationFrame(frame.current);
    const ratio = Math.min(window.devicePixelRatio, 2);
    const { clientWidth: w, clientHeight: h } = el;
    el.width = w * ratio;
    el.height = h * ratio;
    ctx.scale(ratio, ratio);
    for (const [name, value] of Object.entries(moonAt(w, h))) el.parentElement!.style.setProperty(`--${name}`, `${value}px`);
    const steps = nightSky(w, h);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const draw = () => {
      const end = still ? steps.length : Math.min(i + 4, steps.length);
      for (; i < end; i++) steps[i](ctx);
      if (i < steps.length) frame.current = requestAnimationFrame(draw);
    };
    draw();
  }, []);

  // Repaint when the size really changes; ignore small height changes from a phone's address bar.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let width = 0;
    let height = 0;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width && Math.abs(el.clientHeight - height) < 120) return;
      width = el.clientWidth;
      height = el.clientHeight;
      start();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [start]);

  const point = (e: PointerEvent): Point => {
    const box = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  return (
    <div id="top" className={swing ? "sky" : "sky full"}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          stroke.current = startStroke(26, paint.color);
          stroke.current.last = point(e);
        }}
        onPointerMove={(e) => {
          const ctx = canvas.current?.getContext("2d");
          if (!stroke.current || !ctx) return;
          const next = point(e);
          const { last } = stroke.current;
          if (last && Math.hypot(next.x - last.x, next.y - last.y) < 4) return;
          moveStroke(ctx, stroke.current, next);
        }}
        onPointerUp={() => { stroke.current = null; }}
        onPointerCancel={() => { stroke.current = null; }}
      />
      {swing && <Swing />}
      {children}
      <div className="tray wrap" role="group" aria-label="Paint on the sky">
        <span>Drag to paint</span>
        {PAINTS.map((p) => (
          <button key={p.name} type="button" className="swatch" aria-label={p.name} aria-pressed={p === paint} style={{ background: `rgb(${p.color.join(" ")})` }} onClick={() => setPaint(p)} />
        ))}
        <button type="button" onClick={start}>Start over</button>
      </div>
    </div>
  );
};
