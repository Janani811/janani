export interface Point {
  x: number;
  y: number;
}

// [red, green, blue]
export type Paint = [number, number, number];

const NAVY: Paint = [10, 4, 42];

// Starts a stroke: many thin bristles side by side, each with its own shade of the paint. Every
// bristle remembers where it was, so its line stays unbroken around curves.
export const startStroke = (size: number, paint: Paint) => ({
  last: null as Point | null,
  bristles: Array.from({ length: Math.round(size * 0.8) + 2 }, () => {
    const dark = Math.random() ** 2 * 0.42;
    return {
      offset: (Math.random() - 0.5) * size,
      width: 0.8 + Math.random() * (size / 12),
      color: `rgb(${paint.map((c, i) => Math.round(c + (NAVY[i] - c) * dark)).join(" ")})`,
      at: null as Point | null,
    };
  }),
});

export type Stroke = ReturnType<typeof startStroke>;

// Moves the stroke on to a point. The bristles spread across the direction of travel.
export const moveStroke = (ctx: CanvasRenderingContext2D, stroke: Stroke, to: Point, scale = 1) => {
  const { last, bristles } = stroke;
  stroke.last = to;
  if (!last) return;
  const length = Math.hypot(to.x - last.x, to.y - last.y) || 1;
  const nx = (-(to.y - last.y) / length) * scale;
  const ny = ((to.x - last.x) / length) * scale;
  ctx.lineCap = "round";
  for (const b of bristles) {
    const from = b.at ?? { x: last.x + nx * b.offset, y: last.y + ny * b.offset };
    b.at = { x: to.x + nx * b.offset, y: to.y + ny * b.offset };
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width * scale;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(b.at.x, b.at.y);
    ctx.stroke();
  }
};

export type Step = (ctx: CanvasRenderingContext2D) => void;

export const AMBER: Paint = [255, 190, 11];

// A full moon in slanted strokes, back and forth from top to bottom. Slightly too long, so clip it to
// the shape of the moon.
export const paintMoon = (moon: Point, r: number): Step[] => {
  const steps: Step[] = [];
  const rows = 11;
  const [cos, sin] = [Math.cos(-0.6), Math.sin(-0.6)];
  for (let row = 0; row < rows; row++) {
    const v = -r + ((row + 0.5) * 2 * r) / rows;
    const half = Math.sqrt(r * r - v * v);
    const [left, right] = [half + r * (0.1 + Math.random() * 0.1), half + r * (0.1 + Math.random() * 0.1)];
    const stroke = startStroke(r * 0.32, AMBER);
    for (let i = 0; i <= 20; i++) {
      const t = row % 2 ? 1 - i / 20 : i / 20;
      const u = -left + (left + right) * t;
      const to = { x: moon.x + u * cos - v * sin, y: moon.y + u * sin + v * cos };
      steps.push((ctx) => moveStroke(ctx, stroke, to));
    }
  }
  return steps;
};
