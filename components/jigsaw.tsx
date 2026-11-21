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
type PieceStyle = CSSProperties & { "--tone": string };

function kind(seed: number): Edge {
  return seed % 2 === 0 ? 1 : -1;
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
  const depth = 0.12 * edge;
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

function piecePath(row: number, column: number) {
  const bottom = kind(row + column * 2);
  const top = row === 0 ? kind(column + 5) : ((-kind(row - 1 + column * 2)) as Edge);
  const left = kind(row + column + 1);
  const right = kind(row * 3 + column);
  const m = 0.1;
  const x0 = m;
  const y0 = m;
  const x1 = 1 - m;
  const y1 = 1 - m;
  return [
    `M ${x0} ${y0}`,
    edgePath(x0, y0, x1, y0, top),
    edgePath(x1, y0, x1, y1, right),
    edgePath(x1, y1, x0, y1, bottom),
    edgePath(x0, y1, x0, y0, left),
    "Z",
  ].join(" ");
}

const COLUMNS = 5;
const ROWS = 6;

export function JigsawBoard({ variant }: { variant: "hero" | "banner" }) {
  const tiles = Array.from({ length: COLUMNS }, (_, column) =>
    Array.from({ length: ROWS }, (_, row) => ({
      column,
      row,
      word: WORDS[(column * 2 + row) % WORDS.length],
      tone: TONES[(column + row * 3) % TONES.length],
      id: `${variant}-${column}-${row}`,
    })),
  );

  return (
    <div className={`jigsaw-wall jigsaw-wall-${variant}`} aria-hidden="true">
      <svg className="jigsaw-defs">
        <defs>
          {tiles.flat().map((tile) => (
            <clipPath key={tile.id} id={tile.id} clipPathUnits="objectBoundingBox">
              <path d={piecePath(tile.row, tile.column)} />
            </clipPath>
          ))}
        </defs>
      </svg>
      {tiles.map((column) => (
        <div
          key={column[0].column}
          className={`jigsaw-col ${column[0].column % 2 === 0 ? "jigsaw-col-up" : "jigsaw-col-down"}`}
        >
          {column.map((tile) => (
            <div
              key={tile.id}
              className="jigsaw-piece"
              style={{ "--tone": tile.tone, clipPath: `url(#${tile.id})` } as PieceStyle}
            >
              <span>{tile.word}</span>
            </div>
          ))}
        </div>
      ))}
      <span className="jigsaw-shine" />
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
