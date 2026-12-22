"use client";
import { useRef, useState, useLayoutEffect, type ReactNode } from "react";
import { ContactLink } from "./contact-provider";
import { BulbArt, core, Tile, RevealPiece } from "./bulb-art";
import styles from "./work-puzzle.module.css";

type Topic = { heading: string; href: string; description: ReactNode };
const shortTopics = [
  "Culture",
  "Communication",
  "Relationships",
  "Teams",
  "Troubleshooting",
  "Balance",
  "Identity",
  "Purpose",
];

function PieceFace({ tile, title }: { tile: (typeof core)[number]; title: string }) {
  const [x, y, size] = tile.label;
  const words = title.split(" ");
  return (
    <g className={styles.face}>
      <Tile tile={tile} />
      <text textAnchor="middle" aria-hidden="true" fill="#fffaf0" fontSize={size}>
        {words.map((word, j) => (
          <tspan key={word} x={x} y={y + 9 + (j - (words.length - 1) / 2) * 36}>
            {word}
          </tspan>
        ))}
      </text>
      <path className={styles.rim} d={tile.d} />
    </g>
  );
}

export function WorkPuzzle({ heading, topics }: { heading: string; topics: Topic[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [lifted, setLifted] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<SVGGElement | null>(null);
  const animations = useRef<Animation[]>([]);
  const closing = useRef(false);
  const restoringFocus = useRef(false);
  const topic = selected === null ? null : topics[selected];

  useLayoutEffect(() => {
    const modal = dialog.current,
      piece = opener.current;
    if (!modal || !piece || !topic) return;
    closing.current = false;
    setAnimating(true);
    modal.showModal();
    modal.scrollTop = 0;
    const panel = modal.firstElementChild!;
    const face = piece.firstElementChild!;
    const start = face.getBoundingClientRect(),
      end = panel.getBoundingClientRect();
    const dx = start.left + start.width / 2 - end.left - end.width / 2;
    const dy = start.top + start.height / 2 - end.top - end.height / 2;
    const origin = `translate(${dx}px,${dy}px) scale(${start.width / end.width},${start.height / end.height})`;
    const options: KeyframeAnimationOptions = {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850,
      fill: "both",
      easing: "cubic-bezier(.42,0,.22,1)",
    };
    animations.current = [
      face.animate(
        [
          { transform: "none" },
          { offset: 0.25, transform: "perspective(700px) translateZ(115px) rotateZ(-7deg) rotateY(18deg)" },
          {
            offset: 0.5,
            transform: "perspective(700px) translateZ(150px) rotateZ(10deg) rotateY(90deg)",
            opacity: 1,
          },
          { offset: 0.51, opacity: 0 },
          { opacity: 0, transform: "rotateY(90deg)" },
        ],
        options,
      ),
      panel.animate(
        [
          { transform: origin + " rotateY(-90deg)", opacity: 0 },
          { offset: 0.49, transform: origin + " rotateY(-90deg)", opacity: 0 },
          { offset: 0.51, transform: origin + " rotateY(-85deg)", opacity: 1 },
          { transform: "none", opacity: 1 },
        ],
        options,
      ),
      modal.animate(
        [{ opacity: 0 }, { offset: 0.41, opacity: 0 }, { offset: 0.65, opacity: 1 }, { opacity: 1 }],
        options,
      ),
    ];
    return () => {
      animations.current.forEach((a) => a.cancel());
      modal.close();
      setAnimating(false);
    };
  }, [topic]);

  function finish() {
    const piece = opener.current;
    animations.current.forEach((animation) => {
      animation.onfinish = null;
      animation.cancel();
    });
    animations.current = [];
    dialog.current?.close();
    closing.current = false;
    restoringFocus.current = true;
    setLifted(null);
    setAnimating(false);
    setSelected(null);
    piece?.focus({ preventScroll: true });
    restoringFocus.current = false;
  }
  function close() {
    const list = animations.current;
    if (closing.current || !list.length) return;
    if (!list[0].effect?.getTiming().duration) {
      finish();
      return;
    }
    closing.current = true;
    list[0].onfinish = finish;
    list.forEach((animation) => animation.reverse());
  }

  return (
    <section id="work" aria-labelledby="work-title" className={styles.hero}>
      <div className={styles.intro}>
        <h2 id="work-title" className="font-serif">
          {heading}
        </h2>
      </div>
      <svg
        className={styles.bulb}
        viewBox="0 0 600 972"
        role="group"
        aria-label="Coaching topics"
        data-animating={animating || selected !== null}
      >
        <BulbArt />
        {selected !== null && <path className={styles.light} d={core[selected].d} />}
        {core.map((tile, i) => {
          const title = topics[i].heading;
          function open(target: SVGGElement) {
            target.focus({ preventScroll: true });
            opener.current = target;
            setLifted(null);
            setSelected(i);
          }
          return (
            <g
              key={title}
              role="button"
              aria-label={title}
              aria-haspopup="dialog"
              tabIndex={0}
              className={styles.piece}
              data-active={selected === i}
              data-lifted={lifted === i}
              onMouseEnter={() => setLifted(i)}
              onMouseLeave={() => setLifted((current) => (current === i ? null : current))}
              onFocus={() => {
                if (!restoringFocus.current) setLifted(i);
              }}
              onBlur={() => setLifted((current) => (current === i ? null : current))}
              onClick={(e) => open(e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (!e.repeat) open(e.currentTarget);
                }
              }}
            >
              <PieceFace tile={tile} title={title} />
            </g>
          );
        })}
        {lifted !== null && selected === null && (
          <g className={styles.lifted} pointerEvents="none" aria-hidden="true">
            <path className={styles.backlight} d={core[lifted].d} />
            <path className={styles.backlightEdge} d={core[lifted].d} />
            <PieceFace tile={core[lifted]} title={topics[lifted].heading} />
          </g>
        )}
      </svg>
      <dialog
        ref={dialog}
        className={styles.modal}
        aria-labelledby="topic-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {topic && selected !== null && (
          <article className={styles.gold}>
            <button type="button" aria-label="Close topic" onClick={close}>
              ×
            </button>
            <div className={styles.art}>
              <RevealPiece index={selected} title={topic.heading} />
            </div>
            <div className={styles.copy}>
              <div className={styles.eyebrow}>{String(selected + 1).padStart(2, "0")} · COACHING FOCUS</div>
              <h3 className="font-serif" id="topic-title">
                {topic.heading}
              </h3>
              {topic.description}
              <footer>
                <ContactLink tone="ink" inquiryType="one-on-one-coaching" onOpen={finish}>
                  Contact Steve
                </ContactLink>
                <a href={topic.href} onClick={finish}>
                  Explore {shortTopics[selected]} <span aria-hidden="true">→</span>
                </a>
              </footer>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
