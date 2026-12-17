"use client";
import { useRef, useState, useLayoutEffect, type ReactNode } from "react";
import { ContactLink } from "./contact-provider";
import { BulbArt, core, Tile } from "./bulb-art";
import styles from "./work-puzzle.module.css";

type Topic = { heading: string; href: string; description: ReactNode };
const labels = [
  [184, 181, 116],
  [390, 187, 171],
  [195, 320, 153],
  [411, 322, 151],
  [201, 460, 178],
  [417, 462, 118],
  [225, 584, 136],
  [387, 582, 111],
];

export function WorkPuzzle({ heading, topics }: { heading: string; topics: Topic[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<SVGGElement | null>(null);
  const animations = useRef<Animation[]>([]);
  const topic = selected === null ? null : topics[selected];

  useLayoutEffect(() => {
    const modal = dialog.current,
      piece = opener.current;
    if (!modal || !piece || !topic) return;
    modal.showModal();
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
          { offset: 0.27, transform: "perspective(700px) translateZ(110px) rotateY(15deg)" },
          { offset: 0.5, transform: "perspective(700px) translateZ(150px) rotateY(90deg)", opacity: 1 },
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
        [
          { backgroundColor: "transparent" },
          { offset: 0.45, backgroundColor: "transparent" },
          { backgroundColor: "rgba(4,3,10,.76)" },
        ],
        options,
      ),
    ];
    return () => {
      animations.current.forEach((a) => a.cancel());
      modal.close();
    };
  }, [topic]);

  function finish() {
    dialog.current?.close();
    opener.current?.focus({ preventScroll: true });
    setSelected(null);
  }
  function close() {
    const list = animations.current;
    if (!list.length || list[0].playbackRate < 0) return;
    if (!list[0].effect?.getTiming().duration) {
      finish();
      return;
    }
    list[0].onfinish = finish;
    list.forEach((a) => a.reverse());
  }

  return (
    <section id="work" aria-labelledby="work-title" className={styles.hero}>
      <div className={styles.intro}>
        <h2 id="work-title" className="font-serif">
          {heading}
        </h2>
        <p>Choose a piece to explore.</p>
      </div>
      <svg className={styles.bulb} viewBox="0 0 600 1000" role="group" aria-label="Coaching topics">
        <BulbArt />
        {selected !== null && <path className={styles.light} d={core[selected].d} />}
        {core.map((tile, i) => {
          const [x, y, width] = labels[i];
          const title = topics[i].heading;
          const words = title.split(" ");
          function open(target: SVGGElement) {
            target.focus({ preventScroll: true });
            opener.current = target;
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
              onClick={(e) => open(e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (!e.repeat) open(e.currentTarget);
                }
              }}
            >
              <g className={styles.face}>
                <Tile tile={tile} />
                <text textAnchor="middle" aria-hidden="true" fill={i === 2 ? "#281702" : "white"}>
                  {words.map((word, j) => (
                    <tspan
                      key={word}
                      x={x}
                      y={y + 9 + (j - (words.length - 1) / 2) * 30}
                      textLength={Math.min(width, word.length * 14)}
                      lengthAdjust="spacingAndGlyphs"
                    >
                      {word}
                    </tspan>
                  ))}
                </text>
              </g>
            </g>
          );
        })}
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
        {topic && (
          <article className={styles.gold}>
            <button type="button" aria-label="Close topic" onClick={close}>
              ×
            </button>
            <div>
              <h3 className="font-serif" id="topic-title">
                {topic.heading}
              </h3>
              {topic.description}
              <footer>
                <a href={topic.href} onClick={finish}>
                  Explore coaching <span aria-hidden="true">→</span>
                </a>
                <ContactLink tone="ink" inquiryType="one-on-one-coaching" onOpen={finish}>
                  Contact Steve
                </ContactLink>
              </footer>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
