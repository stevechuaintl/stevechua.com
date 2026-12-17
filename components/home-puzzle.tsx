"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ContactLink } from "@/components/contact-provider";
import { gridEdges, piecePath, type PieceEdges } from "@/lib/puzzle-path";

/** Hero-film puzzle colors. Faces stay warm stone; these tint the bevel and the edge. */
const PALETTE = [
  { accent: "#854bb5", ink: "#5c3478" },
  { accent: "#18a6c4", ink: "#0e6074" },
  { accent: "#0795d2", ink: "#0b5678" },
  { accent: "#ec5846", ink: "#8f3228" },
  { accent: "#d79c51", ink: "#7a5520" },
  { accent: "#bc6022", ink: "#6e3812" },
] as const;

const CARD_EDGES: PieceEdges[] = [
  { top: 1, right: -1, bottom: 0, left: 0 },
  { top: 1, right: -1, bottom: 0, left: 1 },
  { top: 1, right: 0, bottom: 0, left: 1 },
];

const GRID_LAYOUTS = [
  { cols: 1, depth: 6, neck: 0.085 },
  { cols: 2, depth: 6, neck: 0.1 },
  { cols: 4, depth: 6, neck: 0.105 },
] as const;

const SHEET_QUERY = "(max-width: 767px)";

export type PuzzlePiece = {
  id: string;
  title: string;
  body: string;
  inquiry?: string;
  href?: string;
  linkLabel?: string;
  kicker?: string;
};

type Tone = (typeof PALETTE)[number];
type PieceModel = PuzzlePiece & Tone;

type GroupContextValue = {
  selected: string | null;
  panelId: string;
  select: (event: MouseEvent<HTMLButtonElement>, id: string) => void;
};

const PieceGroupContext = createContext<GroupContextValue | null>(null);

function usePieceGroup() {
  const value = useContext(PieceGroupContext);
  if (!value) throw new Error("Puzzle pieces must render inside their group");
  return value;
}

function withTone(pieces: PuzzlePiece[], indexes: number[]): PieceModel[] {
  return pieces.map((piece, index) => {
    const tone = PALETTE[indexes[index] % PALETTE.length] ?? PALETTE[0];
    return { ...piece, ...tone };
  });
}

function safeId(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, "");
}

function cardPath(edges: PieceEdges) {
  return piecePath(edges, { x: 7, y: 9, w: 86, h: 86 }, 6, 0.1);
}

function PieceFace({ d, id, accent }: { d: string; id: string; accent: string }) {
  const face = `${id}-face`;
  const sheen = `${id}-sheen`;
  const clip = `${id}-clip`;
  const mix = (amount: string, base: string) => `color-mix(in srgb, ${accent} ${amount}, ${base})`;
  return (
    <>
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" style={{ stopColor: mix("30%", "#fff8f1") }} />
          <stop offset="48%" style={{ stopColor: mix("11%", "#f4efe4") }} />
          <stop offset="100%" style={{ stopColor: mix("20%", "#e4d8c6") }} />
        </linearGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="20%" stopColor={accent} stopOpacity="0.12" />
          <stop offset="42%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <path d={d} fill={`url(#${face})`} />
        <path d={d} fill={`url(#${sheen})`} />
        <path
          d={d}
          fill="none"
          stroke="#fffaf3"
          strokeWidth="2.2"
          strokeOpacity="0.8"
          transform="translate(-0.45 -0.6)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={d}
          fill="none"
          stroke={accent}
          strokeWidth="2.8"
          strokeOpacity="0.32"
          transform="translate(0.55 0.75)"
          vectorEffect="non-scaling-stroke"
        />
      </g>
      <path
        d={d}
        fill="none"
        stroke={accent}
        strokeWidth="1.25"
        strokeOpacity="0.9"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />
      <g className="home-piece-rim">
        <path d={d} fill="none" stroke="#bc6022" strokeWidth="2.6" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" />
        <path d={d} fill="none" stroke="#f3d78a" strokeWidth="1.15" strokeLinejoin="miter" vectorEffect="non-scaling-stroke" />
      </g>
    </>
  );
}

function PieceCopy({ piece, selected }: { piece: PieceModel; selected: boolean }) {
  return (
    <span className="home-piece-copy">
      <span className="home-piece-kicker">
        {piece.kicker ? <span className="home-piece-index">{piece.kicker}</span> : null}
        <span className="home-piece-state">{selected ? "Selected" : "Details"}</span>
      </span>
      <h3 className="home-piece-title">{piece.title}</h3>
      {piece.body ? <span className="home-piece-body">{piece.body}</span> : null}
    </span>
  );
}

function PieceButton({
  piece,
  selected,
  panelId,
  onSelect,
  className,
  children,
}: {
  piece: PieceModel;
  selected: boolean;
  panelId: string;
  onSelect: (event: MouseEvent<HTMLButtonElement>, id: string) => void;
  className: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      data-puzzle-piece={piece.id}
      style={{ "--accent": piece.accent, "--accent-ink": piece.ink } as CSSProperties}
      aria-pressed={selected}
      aria-expanded={selected}
      aria-controls={selected ? panelId : undefined}
      aria-haspopup="dialog"
      onClick={(event) => onSelect(event, piece.id)}
    >
      {children}
      <PieceCopy piece={piece} selected={selected} />
    </button>
  );
}

function CardPiece({ piece, edges }: { piece: PieceModel; edges: PieceEdges }) {
  const { selected, panelId, select } = usePieceGroup();
  const uid = safeId(useId());
  return (
    <PieceButton
      piece={piece}
      selected={selected === piece.id}
      panelId={panelId}
      onSelect={select}
      className="home-piece-hit home-card-piece"
    >
      <svg className="home-piece-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <PieceFace d={cardPath(edges)} id={`${uid}-card`} accent={piece.accent} />
      </svg>
    </PieceButton>
  );
}

function GridLayout({
  pieces,
  cols,
  depth,
  neck,
}: {
  pieces: PieceModel[];
  cols: number;
  depth: number;
  neck: number;
}) {
  const rows = Math.ceil(pieces.length / cols);
  const { selected, panelId, select } = usePieceGroup();
  const uid = safeId(useId());
  return (
    <div className={`home-piece-layout is-${cols}`} data-cols={cols} style={{ "--cols": String(cols), "--rows": String(rows) } as CSSProperties}>
      <div className="home-piece-board">
        <ol className="home-piece-hits">
          {pieces.map((piece, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;
            const d = piecePath(gridEdges(row, col, rows, cols), { x: col * 100, y: row * 100, w: 100, h: 100 }, depth, neck);
            return (
              <li key={piece.id}>
                <PieceButton
                  piece={piece}
                  selected={selected === piece.id}
                  panelId={panelId}
                  onSelect={select}
                  className="home-piece-hit"
                >
                  <svg
                    className="home-piece-svg home-piece-svg-grid"
                    viewBox={`0 0 ${cols * 100} ${rows * 100}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    style={{ width: `${cols * 100}%`, height: `${rows * 100}%`, left: `${-col * 100}%`, top: `${-row * 100}%` }}
                  >
                    <PieceFace d={d} id={`${uid}-${cols}-${safeId(piece.id)}`} accent={piece.accent} />
                  </svg>
                </PieceButton>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function RevealPanel({
  piece,
  panelId,
  titleId,
  titleRef,
  dialogRef,
  sheet,
  onClose,
}: {
  piece: PieceModel;
  panelId: string;
  titleId: string;
  titleRef: RefObject<HTMLHeadingElement | null>;
  dialogRef: RefObject<HTMLDivElement | null>;
  sheet: boolean;
  onClose: (restoreFocus: boolean) => void;
}) {
  return (
    <div
      ref={dialogRef}
      id={panelId}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={sheet ? "home-reveal home-reveal-sheet" : "home-reveal"}
      style={{ "--accent": piece.accent, "--accent-ink": piece.ink } as CSSProperties}
    >
      <div className="home-reveal-bar" aria-hidden="true" />
      <div className="home-reveal-head">
        <p className="home-reveal-kicker">{piece.kicker ?? "Details"}</p>
        <button type="button" className="home-reveal-close" onClick={() => onClose(true)}>
          Close
        </button>
      </div>
      <h3 id={titleId} ref={titleRef} tabIndex={-1} className="home-reveal-title">
        {piece.title}
      </h3>
      {piece.body ? <p className="home-reveal-body">{piece.body}</p> : null}
      <div className="home-reveal-actions">
        <ContactLink inquiryType={piece.inquiry} onOpen={() => onClose(false)}>
          Contact Steve
        </ContactLink>
        {piece.href && piece.linkLabel ? (
          <Link href={piece.href} className="home-reveal-link">
            {piece.linkLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function PuzzleGroup({
  label,
  pieces,
  variant,
  children,
}: {
  label: string;
  pieces: PieceModel[];
  variant: "cards" | "grid";
  children: ReactNode;
}) {
  const groupId = useId();
  const panelId = safeId(useId());
  const titleId = safeId(useId());
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocus = useRef(true);
  const keyboardOpen = useRef(false);
  const wasOpen = useRef(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const active = pieces.find((piece) => piece.id === selected) ?? null;

  function select(event: MouseEvent<HTMLButtonElement>, id: string) {
    triggerRef.current = event.currentTarget;
    keyboardOpen.current = event.detail === 0;
    restoreFocus.current = true;
    setSelected((current) => {
      const next = current === id ? null : id;
      if (next) window.dispatchEvent(new CustomEvent("home-piece-open", { detail: groupId }));
      return next;
    });
  }

  function close(restore = true) {
    restoreFocus.current = restore;
    setSelected(null);
  }

  useEffect(() => {
    const media = window.matchMedia(SHEET_QUERY);
    const sync = () => setSheet(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    function onOther(event: Event) {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== groupId) setSelected(null);
    }
    window.addEventListener("home-piece-open", onOther);
    return () => window.removeEventListener("home-piece-open", onOther);
  }, [groupId]);

  useEffect(() => {
    const card = rootRef.current?.closest(".story-card");
    if (!(card instanceof HTMLElement)) return;
    if (selected && sheet) card.setAttribute("data-piece-lift", "");
    else card.removeAttribute("data-piece-lift");
    return () => card.removeAttribute("data-piece-lift");
  }, [selected, sheet]);

  useEffect(() => {
    if (!selected) {
      if (wasOpen.current && restoreFocus.current) triggerRef.current?.focus({ preventScroll: true });
      restoreFocus.current = true;
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (keyboardOpen.current) titleRef.current?.focus({ preventScroll: true });
    if (!sheet) dialogRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });

    function onDocumentClick(event: globalThis.MouseEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (dialogRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-puzzle-piece]") && rootRef.current?.contains(target)) return;
      setSelected(null);
    }
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setSelected(null);
    }
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [selected, sheet]);

  function onArrows(event: KeyboardEvent<HTMLDivElement>) {
    if (!rootRef.current) return;
    if (event.target instanceof Element && event.target.closest("[role='dialog']")) return;
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowUp" && key !== "ArrowDown") return;
    const buttons = [...rootRef.current.querySelectorAll<HTMLButtonElement>("[data-puzzle-piece]")].filter(
      (button) => button.getClientRects().length > 0,
    );
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    const layout = [...rootRef.current.querySelectorAll<HTMLElement>(".home-piece-layout")].find((node) => node.getClientRects().length > 0);
    const cols = layout ? Number(layout.dataset.cols || 1) : window.matchMedia("(min-width: 1024px)").matches ? buttons.length : 1;
    let next = index;
    if (key === "ArrowRight") next = Math.min(buttons.length - 1, index + 1);
    if (key === "ArrowLeft") next = Math.max(0, index - 1);
    if (key === "ArrowDown") next = Math.min(buttons.length - 1, index + cols);
    if (key === "ArrowUp") next = Math.max(0, index - cols);
    if (next === index) return;
    event.preventDefault();
    buttons[next]?.focus();
  }

  const panel = active ? (
    <RevealPanel
      piece={active}
      panelId={panelId}
      titleId={titleId}
      titleRef={titleRef}
      dialogRef={dialogRef}
      sheet={sheet}
      onClose={close}
    />
  ) : null;

  return (
    <PieceGroupContext.Provider value={{ selected, panelId, select }}>
      <div ref={rootRef} className={`home-piece-group is-${variant}`} data-puzzle-group={label} onKeyDown={onArrows}>
        <div role="group" aria-label={label}>
          {children}
        </div>
        <p className="sr-only" aria-live="polite">
          {active ? `${active.title} details open` : ""}
        </p>
        {panel && sheet ? createPortal(<div className="home-reveal-scrim" />, document.body) : null}
        {panel && sheet ? createPortal(panel, document.body) : null}
        {panel && !sheet ? panel : null}
      </div>
    </PieceGroupContext.Provider>
  );
}

export function HomePuzzleCards({ pieces }: { pieces: PuzzlePiece[] }) {
  const toned = withTone(pieces, [0, 1, 3]);
  return (
    <PuzzleGroup label="Ways to work with Steve" pieces={toned} variant="cards">
      <div className="home-card-grid">
        {toned.map((piece, index) => (
          <CardPiece key={piece.id} piece={piece} edges={CARD_EDGES[index % CARD_EDGES.length] ?? CARD_EDGES[0]} />
        ))}
      </div>
    </PuzzleGroup>
  );
}

export function HomePuzzleGrid({ pieces }: { pieces: PuzzlePiece[] }) {
  const toned = withTone(pieces, [0, 1, 2, 3, 4, 5, 0, 1]);
  return (
    <PuzzleGroup label="Coaching focuses" pieces={toned} variant="grid">
      {GRID_LAYOUTS.map((layout) => (
        <GridLayout key={layout.cols} pieces={toned} cols={layout.cols} depth={layout.depth} neck={layout.neck} />
      ))}
    </PuzzleGroup>
  );
}
