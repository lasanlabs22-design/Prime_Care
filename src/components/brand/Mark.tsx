import { SNAKE, STAFF, RING } from "./geometry";

/**
 * Prime Care mark: the Rod of Asclepius (one serpent coiled on a staff)
 * inside a care ring. Drawn from the same geometry as the particle intro,
 * with the coil split into back/front passes so it wraps the staff.
 * Replace with the client's official logo once supplied.
 */
const S = 13; // svg units per geometry unit
const C = 32;
const toX = (x: number) => +(C + x * S).toFixed(2);
const toY = (y: number) => +(C - y * S).toFixed(2);

function coilPaths() {
  const back: string[] = [];
  const front: string[] = [];
  let cur: string[] = [];
  let curFront: boolean | null = null;
  const steps = 140;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const { x, y, z } = SNAKE.at(t);
    const isFront = z >= 0;
    if (curFront !== null && isFront !== curFront) {
      cur.push(`${toX(x)} ${toY(y)}`);
      (curFront ? front : back).push("M" + cur.join(" L"));
      cur = [];
    }
    curFront = isFront;
    cur.push(`${toX(x)} ${toY(y)}`);
  }
  if (cur.length > 1) (curFront ? front : back).push("M" + cur.join(" L"));
  return { back, front };
}

const { back, front } = coilPaths();
const head = SNAKE.head;

export function Mark({ className = "", mono = false }: { className?: string; mono?: boolean }) {
  const ring = mono ? "currentColor" : "var(--brand)";
  const staff = mono ? "currentColor" : "var(--ink)";
  const snake = mono ? "currentColor" : "url(#pc-snake)";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="pc-snake" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#10a58f" />
          <stop offset="1" stopColor="#0a5bd3" />
        </linearGradient>
      </defs>
      <circle cx={C} cy={C} r={RING.r * S} stroke={ring} strokeWidth="2" opacity={mono ? 0.55 : 0.9} />
      {back.map((d, i) => (
        <path key={`b${i}`} d={d} stroke={snake} strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      ))}
      <line x1={C} y1={toY(STAFF.bottom)} x2={C} y2={toY(STAFF.top)} stroke={staff} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={C} cy={toY(STAFF.top + 0.16)} r="2" fill={staff} />
      {front.map((d, i) => (
        <path key={`f${i}`} d={d} stroke={snake} strokeWidth="3.2" strokeLinecap="round" />
      ))}
      <ellipse
        cx={toX(head.x)}
        cy={toY(head.y)}
        rx="2.9"
        ry="2"
        transform={`rotate(-28 ${toX(head.x)} ${toY(head.y)})`}
        fill={mono ? "currentColor" : "#0a5bd3"}
      />
    </svg>
  );
}
