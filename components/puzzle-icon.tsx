export const PUZZLE_TONES = {
  gold: "#e2b340",
  teal: "#2fbfb3",
  coral: "#ef7a6a",
  violet: "#8d6adf",
  sky: "#4aa3e2",
} as const;

export type PuzzleTone = keyof typeof PUZZLE_TONES;

const PIECE =
  "M18 12h8c0-5 4.2-7 7-5.2C35.6 5 40 7 40 12h8v9c5 0 7 4.2 5.2 7C55.4 30.6 53 35 48 35v9h-8c0 5-4.2 7-7 5.2C30.4 47 26 45 26 40h-8v-9c-5 0-7-4.2-5.2-7C14.6 21.4 17 17 22 17V12z";

export function PuzzleIcon({
  tone = "gold",
  className = "h-5 w-5",
  rotate = 0,
}: {
  tone?: PuzzleTone;
  className?: string;
  rotate?: number;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}>
      <path d={PIECE} fill={PUZZLE_TONES[tone]} />
    </svg>
  );
}

export function puzzleToneFor(href: string): PuzzleTone {
  if (href.startsWith("/coaching")) return "gold";
  if (href.startsWith("/faith")) return "violet";
  if (href.startsWith("/resources")) return "teal";
  if (href.startsWith("/podcast")) return "sky";
  if (href.startsWith("/speaking")) return "coral";
  if (href.startsWith("/blog")) return "gold";
  if (href.startsWith("/about") || href.startsWith("/media")) return "teal";
  if (href.startsWith("/contact")) return "coral";
  return "sky";
}

const ROW: { tone: PuzzleTone; rotate: number }[] = [
  { tone: "gold", rotate: 0 },
  { tone: "teal", rotate: 90 },
  { tone: "coral", rotate: 180 },
  { tone: "violet", rotate: 270 },
  { tone: "sky", rotate: 0 },
];

export function PuzzleRow({ className = "mb-4 flex items-center" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {ROW.map((piece, index) => (
        <PuzzleIcon key={piece.tone + index} tone={piece.tone} rotate={piece.rotate} className="-ml-1.5 h-7 w-7 first:ml-0" />
      ))}
    </div>
  );
}
