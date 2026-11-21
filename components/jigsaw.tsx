import type { ReactNode } from "react";

const WORDS = [
  "Identity",
  "Leadership",
  "Purpose",
  "Destiny",
  "Empowerment",
  "Joy",
  "Alignment",
  "Security",
  "Significance",
  "Succession",
  "Success",
] as const;

const TONES = ["stone-a", "stone-b", "stone-c", "stone-d", "stone-e"] as const;

type Edge = -1 | 0 | 1;

function kind(seed: number): Edge {
  return seed % 2 === 0 ? 1 : -1;
}

function edgePath(x0: number, y0: number, x1: number, y1: number, edge: Edge) {
  if (edge === 0) return `L ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = uy;
  const ny = -ux;
  const depth = 13 * edge;
  const half = len * 0.16;
  const ax = (x0 + x1) / 2 - ux * half;
  const ay = (y0 + y1) / 2 - uy * half;
  const bx = (x0 + x1) / 2 + ux * half;
  const by = (y0 + y1) / 2 + uy * half;
  const cx = (x0 + x1) / 2 + nx * depth;
  const cy = (y0 + y1) / 2 + ny * depth;
  const neck = 0.42;
  const f = (n: number) => n.toFixed(1);
  return [
    `L ${f(ax)} ${f(ay)}`,
    `C ${f(ax + nx * depth * neck)} ${f(ay + ny * depth * neck)} ${f(cx - ux * half * 0.72)} ${f(cy - uy * half * 0.72)} ${f(cx)} ${f(cy)}`,
    `C ${f(cx + ux * half * 0.72)} ${f(cy + uy * half * 0.72)} ${f(bx + nx * depth * neck)} ${f(by + ny * depth * neck)} ${f(bx)} ${f(by)}`,
    `L ${f(x1)} ${f(y1)}`,
  ].join(" ");
}

function piecePath(top: Edge, right: Edge, bottom: Edge, left: Edge) {
  const x0 = 16;
  const y0 = 16;
  const x1 = 124;
  const y1 = 124;
  return [
    `M ${x0} ${y0}`,
    edgePath(x0, y0, x1, y0, top),
    edgePath(x1, y0, x1, y1, right),
    edgePath(x1, y1, x0, y1, bottom),
    edgePath(x0, y1, x0, y0, left),
    "Z",
  ].join(" ");
}

function fontSize(word: string) {
  if (word.length > 10) return 15;
  if (word.length > 7) return 18;
  return 24;
}

const ROWS = 11;
const STRIPS = 6;

function Piece({
  word,
  tone,
  top,
  right,
  bottom,
  left,
  id,
}: {
  word: string;
  tone: string;
  top: Edge;
  right: Edge;
  bottom: Edge;
  left: Edge;
  id: string;
}) {
  const d = piecePath(top, right, bottom, left);
  const size = fontSize(word);
  return (
    <svg className="puzzle-piece" viewBox="0 0 140 140">
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill="#06140e" opacity="0.4" transform="translate(4 6)" />
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={`url(#${tone})`} />
        <path d={d} fill="none" stroke="rgba(255,248,230,0.55)" strokeWidth="8" />
        <path d={d} fill="none" stroke="rgba(4,16,10,0.4)" strokeWidth="9" transform="translate(2.5 3.5)" />
        <ellipse cx="52" cy="42" rx="34" ry="16" fill="rgba(255,255,255,0.2)" />
        <g className="puzzle-label">
          <text className="puzzle-etch" x="70" y="72" textAnchor="middle" dominantBaseline="middle" fontSize={size} fill="#07140e" opacity="0.55">
            {word}
          </text>
          <text className="puzzle-etch" x="70" y="70.4" textAnchor="middle" dominantBaseline="middle" fontSize={size} fill="#f6f1e7">
            {word}
          </text>
        </g>
      </g>
    </svg>
  );
}

export function JigsawBoard({ variant }: { variant: "hero" | "banner" }) {
  const strips = Array.from({ length: STRIPS }, (_, strip) =>
    Array.from({ length: ROWS * 2 }, (_, row) => {
      const source = row % ROWS;
      const vertical = kind(source + strip);
      const shared = kind(source * 2 + strip);
      return [0, 1].map((side) => ({
        id: `${variant}-${strip}-${row}-${side}`,
        word: WORDS[(strip * 2 + source + side) % WORDS.length],
        tone: TONES[(strip + source + side) % TONES.length],
        top: (source === 0 ? kind(strip + 3) : -kind(source - 1 + strip)) as Edge,
        bottom: vertical,
        left: side === 0 ? 0 : ((-shared) as Edge),
        right: side === 1 ? 0 : shared,
      }));
    }),
  );

  return (
    <div className={`puzzle-wall puzzle-wall-${variant}`} aria-hidden="true">
      <svg className="puzzle-defs" aria-hidden="true">
        <defs>
          <linearGradient id="stone-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d5e2a4" />
            <stop offset="42%" stopColor="#7d9a4c" />
            <stop offset="100%" stopColor="#2d4a28" />
          </linearGradient>
          <linearGradient id="stone-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c5d7b4" />
            <stop offset="48%" stopColor="#5d7d52" />
            <stop offset="100%" stopColor="#1d3a2c" />
          </linearGradient>
          <linearGradient id="stone-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e4efc0" />
            <stop offset="40%" stopColor="#8ea85a" />
            <stop offset="100%" stopColor="#3e5a22" />
          </linearGradient>
          <linearGradient id="stone-d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b7c99a" />
            <stop offset="50%" stopColor="#4f6b45" />
            <stop offset="100%" stopColor="#1a3328" />
          </linearGradient>
          <linearGradient id="stone-e" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0f4d4" />
            <stop offset="38%" stopColor="#9aaf62" />
            <stop offset="100%" stopColor="#3a5224" />
          </linearGradient>
        </defs>
      </svg>
      {strips.map((rows, strip) => (
        <div key={strip} className={`puzzle-strip${strip % 2 === 0 ? "" : " puzzle-strip-rev"}`}>
          <div className="puzzle-track">
            {rows.map((pair, row) => (
              <div className="puzzle-row" key={row}>
                {pair.map((piece) => (
                  <Piece key={piece.id} {...piece} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function JigsawBanner({ children }: { children: ReactNode }) {
  return (
    <header className="jigsaw-stage jigsaw-page">
      <JigsawBoard variant="banner" />
      <div className="jigsaw-shade" />
      <div className="jigsaw-glow" />
      <div className="jigsaw-copy relative z-10 mx-auto flex h-full w-full max-w-6xl items-center px-5">
        <div className="max-w-3xl py-8">{children}</div>
      </div>
    </header>
  );
}
