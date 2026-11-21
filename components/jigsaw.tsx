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

type PieceStyle = CSSProperties & { "--c": number; "--r": number; "--drift": string };

function pieces(variant: "hero" | "banner") {
  const count = variant === "hero" ? 12 : 6;
  const cols = variant === "hero" ? 4 : 6;
  return Array.from({ length: count }, (_, index) => {
    const column = index % cols;
    return { word: WORDS[index], index, column, row: Math.floor(index / cols) };
  });
}

export function JigsawBoard({ variant }: { variant: "hero" | "banner" }) {
  return (
    <div className={`jigsaw-board jigsaw-board-${variant}`} aria-hidden="true">
      {pieces(variant).map((piece) => (
        <div
          key={piece.word ?? "portrait"}
          className="jigsaw-piece"
          style={
            {
              "--c": piece.column,
              "--r": piece.row,
              "--drift": piece.column % 2 === 0 ? "8px" : "-8px",
            } as PieceStyle
          }
        >
          {piece.word ? <span>{piece.word}</span> : null}
          <i className="jigsaw-tab" />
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
