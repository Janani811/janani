"use client";

import { useEffect, useRef } from "react";

import { employers } from "../constants/constants";
import { AMBER, moveStroke, paintMoon, Point, startStroke, Step } from "../lib/brush";
import { Moon } from "../types";

// The dark side of the moon, then the lit side painted inside the shape of its phase.
const phase = (moon: Moon, at: Point, r: number): Step[] => {
  const lit = new Path2D();
  if (moon === "full") {
    lit.arc(at.x, at.y, r, 0, Math.PI * 2);
  } else {
    lit.arc(at.x, at.y, r, -Math.PI / 2, Math.PI / 2);
    if (moon === "crescent") lit.ellipse(at.x, at.y, r * 0.55, r, 0, Math.PI / 2, -Math.PI / 2, true);
  }
  return [
    (ctx) => {
      ctx.fillStyle = "#1f1753";
      ctx.beginPath();
      ctx.arc(at.x, at.y, r, 0, 7);
      ctx.fill();
    },
    ...paintMoon(at, r).map((step): Step => (ctx) => {
      ctx.save();
      ctx.clip(lit);
      step(ctx);
      ctx.restore();
    }),
  ];
};

// One long stroke down the column. Each step waits until the page has been scrolled to its height.
const career = (w: number, h: number, moons: { moon: Moon; y: number }[]) => {
  const steps: { y: number; paint: Step }[] = [];
  const r = Math.min(w * 0.36, 105);
  const x = (y: number) => w / 2 + Math.sin(y / 150) * (w / 2 - r) * 0.6;
  const stroke = startStroke(Math.max(7, w * 0.05), AMBER);
  const waiting = [...moons];
  for (let y = 0; y <= h; y += 5) {
    steps.push({ y, paint: (ctx) => moveStroke(ctx, stroke, { x: x(y), y }, Math.min(1, 0.15 + (h - y) / 160)) });
    // a moon goes on once the stroke has passed behind it
    if (waiting.length && (y > waiting[0].y + r + 5 || y + 5 > h)) {
      const { moon, y: my } = waiting.shift()!;
      steps.push(...phase(moon, { x: x(my), y: my }, r).map((paint) => ({ y, paint })));
    }
  }
  return steps;
};

export const Career = () => {
  const list = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || !list.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const roles = [...list.current.querySelectorAll<HTMLElement>("[data-moon]")];
    let steps: ReturnType<typeof career> = [];
    let next = 0;
    let frame = 0;
    let reached = 0; // how far down the stroke has been, so a resize doesn't start it over

    const draw = () => {
      frame = 0;
      const seen = still ? Infinity : window.innerHeight * 0.8 - el.getBoundingClientRect().top;
      let due = next;
      while (due < steps.length && steps[due].y <= seen) due++;
      // a steady hand, but quicker when the page has scrolled far ahead
      const stop = still ? due : Math.min(due, next + Math.max(6, Math.ceil((due - next) / 25)));
      while (next < stop) steps[next++].paint(ctx);
      if (next > 0) reached = Math.max(reached, steps[next - 1].y / el.clientHeight);
      if (next < due) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const setUp = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const { clientWidth: w, clientHeight: h } = el;
      el.width = w * ratio;
      el.height = h * ratio;
      ctx.scale(ratio, ratio);
      const top = el.getBoundingClientRect().top;
      const r = Math.min(w * 0.36, 105);
      steps = career(w, h, roles.map((role) => ({
        moon: role.dataset.moon as Moon,
        // level with the job title, but never cut off by the top edge
        y: Math.max(r + 4, role.getBoundingClientRect().top - top + r * 0.75),
      })));
      next = 0;
      const done = still ? Infinity : reached * h;
      while (reached > 0 && next < steps.length && steps[next].y <= done) steps[next++].paint(ctx);
      wake();
    };

    const observer = new ResizeObserver(setUp);
    observer.observe(el);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="experience">
      <div className="wrap">
        <h2 data-paint="">Experience</h2>
        <div className="career" ref={list}>
          <canvas ref={canvas} aria-hidden="true" />
          {employers.map(({ company, location, roles }) => (
            <div key={company} className="employer">
              <p className="where"><strong>{company}</strong>, {location}</p>
              {roles.map((role) => (
                <article key={role.title} className="role" data-moon={role.moon}>
                  <h3>{role.title}</h3>
                  <p className="period">{role.period}</p>
                  <p className="large">{role.summary}</p>
                  <ul>
                    {role.results.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
