export type Edge = -1 | 0 | 1;

export type PieceBox = { x: number; y: number; w: number; h: number };

export type PieceEdges = { top: Edge; right: Edge; bottom: Edge; left: Edge };

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * Clockwise puzzle outline. Positive edges push a shallow tab outward;
 * negative edges cut the matching socket. Zero edges stay straight so a
 * grid of complementary pieces keeps a square outer silhouette.
 */
export function piecePath(edges: PieceEdges, box: PieceBox, depth = 7, neck = 0.12): string {
  const x0 = box.x;
  const y0 = box.y;
  const x1 = box.x + box.w;
  const y1 = box.y + box.h;
  return [
    `M ${round(x0)} ${round(y0)}`,
    edgePath(x0, y0, x1, y0, edges.top, depth, neck),
    edgePath(x1, y0, x1, y1, edges.right, depth, neck),
    edgePath(x1, y1, x0, y1, edges.bottom, depth, neck),
    edgePath(x0, y1, x0, y0, edges.left, depth, neck),
    "Z",
  ].join(" ");
}

function edgePath(x0: number, y0: number, x1: number, y1: number, edge: Edge, depth: number, neck: number) {
  if (edge === 0) return `L ${round(x1)} ${round(y1)}`;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = uy;
  const ny = -ux;
  const reach = depth * edge;
  const half = Math.min(len * neck, 14);
  const midX = (x0 + x1) / 2;
  const midY = (y0 + y1) / 2;
  const ax = midX - ux * half;
  const ay = midY - uy * half;
  const bx = midX + ux * half;
  const by = midY + uy * half;
  const cx = midX + nx * reach;
  const cy = midY + ny * reach;
  const spread = half * 0.82;
  const pull = 0.36;
  return [
    `L ${round(ax)} ${round(ay)}`,
    `C ${round(ax + nx * reach * pull)} ${round(ay + ny * reach * pull)} ${round(cx - ux * spread)} ${round(cy - uy * spread)} ${round(cx)} ${round(cy)}`,
    `C ${round(cx + ux * spread)} ${round(cy + uy * spread)} ${round(bx + nx * reach * pull)} ${round(by + ny * reach * pull)} ${round(bx)} ${round(by)}`,
    `L ${round(x1)} ${round(y1)}`,
  ].join(" ");
}

function invert(edge: Edge): Edge {
  if (edge === 0) return 0;
  return edge === 1 ? -1 : 1;
}

function verticalSeam(col: number, row: number): Edge {
  return (col + row) % 2 === 0 ? 1 : -1;
}

function horizontalSeam(row: number, col: number): Edge {
  return (row + col) % 2 === 0 ? -1 : 1;
}

/** Inner tabs only. The perimeter of the grid stays a right-angled rectangle. */
export function gridEdges(row: number, col: number, rows: number, cols: number): PieceEdges {
  return {
    top: row === 0 ? 0 : invert(verticalSeam(col, row - 1)),
    right: col === cols - 1 ? 0 : horizontalSeam(row, col),
    bottom: row === rows - 1 ? 0 : verticalSeam(col, row),
    left: col === 0 ? 0 : invert(horizontalSeam(row, col - 1)),
  };
}
