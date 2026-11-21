import type { CSSProperties, ReactNode } from "react";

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

const TONES = [
  "#1b4a36",
  "#215840",
  "#286848",
  "#326848",
  "#3d7040",
  "#4a7438",
  "#567a34",
  "#627f38",
  "#6e8b3d",
  "#1e4034",
  "#24543c",
  "#315c32",
];

type Edge = -1 | 0 | 1;
type PieceStyle = CSSProperties & { "--c": number; "--drift": string; "--tone": string };

function kind(seed: number): Edge {
  return seed % 2 === 0 ? 1 : -1;
}

function edges(row: number, column: number, rows: number, cols: number) {
  return {
    top: row === 0 ? 0 : (-kind((row - 1) * 5 + column + 1) as Edge),
    right: column === cols - 1 ? 0 : kind(row * 3 + column),
    bottom: row === rows - 1 ? 0 : kind(row * 5 + column + 1),
    left: column === 0 ? 0 : (-kind(row * 3 + (column - 1)) as Edge),
  };
}

function edgePath(x0: number, y0: number, x1: number, y1: number, edge: Edge) {
  if (edge === 0) return `L ${x1.toFixed(3)} ${y1.toFixed(3)}`;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = uy;
  const ny = -ux;
  const depth = 0.125 * edge;
  const half = 0.12 * len;
  const ax = (x0 + x1) / 2 - ux * half;
  const ay = (y0 + y1) / 2 - uy * half;
  const bx = (x0 + x1) / 2 + ux * half;
  const by = (y0 + y1) / 2 + uy * half;
  const cx = (x0 + x1) / 2 + nx * depth;
  const cy = (y0 + y1) / 2 + ny * depth;
  const neck = 0.35;
  const f = (n: number) => n.toFixed(3);
  return [
    `L ${f(ax)} ${f(ay)}`,
    `C ${f(ax + nx * depth * neck)} ${f(ay + ny * depth * neck)} ${f(cx - ux * half * 0.85)} ${f(cy - uy * half * 0.85)} ${f(cx)} ${f(cy)}`,
    `C ${f(cx + ux * half * 0.85)} ${f(cy + uy * half * 0.85)} ${f(bx + nx * depth * neck)} ${f(by + ny * depth * neck)} ${f(bx)} ${f(by)}`,
    `L ${f(x1)} ${f(y1)}`,
  ].join(" ");
}

export function jigsawPath(row: number, column: number, rows: number, cols: number) {
  const side = edges(row, column, rows, cols);
  const m = 0.1;
  const x0 = m;
  const y0 = m;
  const x1 = 1 - m;
  const y1 = 1 - m;
  return [
    `M ${x0} ${y0}`,
    edgePath(x0, y0, x1, y0, side.top),
    edgePath(x1, y0, x1, y1, side.right),
    edgePath(x1, y1, x0, y1, side.bottom),
    edgePath(x0, y1, x0, y0, side.left),
    "Z",
  ].join(" ");
}

function layout(variant: "hero" | "banner", wide: boolean) {
  if (variant === "hero") return wide ? { rows: 3, cols: 4, count: 12 } : { rows: 6, cols: 2, count: 12 };
  return wide ? { rows: 1, cols: 6, count: 6 } : { rows: 3, cols: 2, count: 6 };
}

function PieceBoard({
  variant,
  wide,
}: {
  variant: "hero" | "banner";
  wide: boolean;
}) {
  const { rows, cols, count } = layout(variant, wide);
  const prefix = `${variant}-${wide ? "wide" : "narrow"}`;
  const tiles = Array.from({ length: count }, (_, index) => {
    const column = index % cols;
    const row = Math.floor(index / cols);
    return { index, column, row, word: WORDS[index] };
  });

  return (
    <div className={`jigsaw-board jigsaw-board-${variant} ${wide ? "jigsaw-wide" : "jigsaw-narrow"}`}>
      <svg className="jigsaw-defs" aria-hidden="true">
        <defs>
          {tiles.map((tile) => (
            <clipPath key={tile.index} id={`${prefix}-${tile.index}`} clipPathUnits="objectBoundingBox">
              <path d={jigsawPath(tile.row, tile.column, rows, cols)} />
            </clipPath>
          ))}
        </defs>
      </svg>
      {tiles.map((tile) => (
        <div
          key={`${prefix}-${tile.word ?? "steve"}`}
          className={`jigsaw-piece${tile.word ? "" : " jigsaw-piece-name"}`}
          style={
            {
              "--c": tile.column,
              "--drift": tile.column % 2 === 0 ? "8px" : "-8px",
              "--tone": TONES[tile.index % TONES.length],
              clipPath: `url(#${prefix}-${tile.index})`,
            } as PieceStyle
          }
        >
          <span>{tile.word ?? "Steve"}</span>
        </div>
      ))}
      <span className="jigsaw-shine" />
    </div>
  );
}

export function JigsawBoard({ variant }: { variant: "hero" | "banner" }) {
  return (
    <div className="jigsaw-field" aria-hidden="true">
      <PieceBoard variant={variant} wide />
      <PieceBoard variant={variant} wide={false} />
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
