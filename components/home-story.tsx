"use client";

import { useEffect, useRef, type ReactNode } from "react";

const DESKTOP_COUNT = 193;
const FIRST_BATCH = 20;
const HOLD = 18;

function pad(frame: number) {
  return String(frame).padStart(4, "0");
}

function canScrub() {
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(hover: none) and (pointer: coarse)").matches
  );
}

export function ScrubStage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const scrim = scrimRef.current;
    if (!root || !canvas || !scrim) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = Array(DESKTOP_COUNT).fill(null);
    const pending = new Set<number>();
    let current = 0;
    let raf = 0;
    let alive = true;

    const drawImage = (img: HTMLImageElement) => {
      const w = canvas.width;
      const h = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!w || !h || !iw || !ih) return;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    const nearest = (index: number) => {
      if (images[index]) return images[index];
      for (let step = 1; step < DESKTOP_COUNT; step += 1) {
        if (index - step >= 0 && images[index - step]) return images[index - step];
        if (index + step < DESKTOP_COUNT && images[index + step]) return images[index + step];
      }
      return null;
    };

    const draw = () => {
      const img = nearest(current);
      if (!img) return;
      drawImage(img);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
    };

    const prune = (center: number) => {
      for (let i = FIRST_BATCH; i < DESKTOP_COUNT; i += 1) {
        if (!images[i]) continue;
        if (Math.abs(i - center) > HOLD) images[i] = null;
      }
    };

    const load = (index: number) => {
      if (!alive || index < 0 || index >= DESKTOP_COUNT || images[index] || pending.has(index)) return;
      if (pending.size >= 4 && index >= FIRST_BATCH) return;
      pending.add(index);
      const img = new Image();
      img.decoding = "async";
      img.src = `/frames/desktop/frame_${pad(index + 1)}.webp`;
      img.onload = () => {
        pending.delete(index);
        if (!alive) return;
        images[index] = img;
        if (index === current || !images[current]) draw();
        pump(current);
      };
      img.onerror = () => {
        pending.delete(index);
        pump(current);
      };
    };

    const pump = (center: number) => {
      if (!alive || !canScrub()) return;
      for (let i = 0; i < FIRST_BATCH; i += 1) load(i);
      for (let step = 0; step < DESKTOP_COUNT && pending.size < 4; step += 1) {
        load(center + step);
        if (step) load(center - step);
      }
    };

    const panels = () => Array.from(root.querySelectorAll<HTMLElement>("[data-from]"));

    const update = () => {
      raf = 0;
      if (!canScrub()) return;
      const mid = window.innerHeight * 0.46;
      const list = panels();
      let frame = 0;
      let placed = false;
      for (const panel of list) {
        const rect = panel.getBoundingClientRect();
        const from = Number(panel.dataset.from) - 1;
        const to = Number(panel.dataset.to) - 1;
        if (mid < rect.top && !placed && panel === list[0]) {
          frame = from;
          placed = true;
        }
        if (mid >= rect.top && mid <= rect.bottom) {
          const span = Math.max(rect.height, 1);
          const t = Math.min(1, Math.max(0, (mid - rect.top) / span));
          frame = Math.round(from + t * (to - from));
          placed = true;
          break;
        }
      }
      if (!placed && list.length) {
        const last = list[list.length - 1];
        frame = mid > last.getBoundingClientRect().bottom ? Number(last.dataset.to) - 1 : 0;
      }
      frame = Math.min(DESKTOP_COUNT - 1, Math.max(0, frame));
      const changed = frame !== current;
      current = frame;
      scrim.classList.toggle("is-gold", frame >= 159);
      if (changed) {
        prune(frame);
        draw();
      }
      pump(frame);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.18 },
    );
    root.querySelectorAll(".story-reveal").forEach((node) => reveal.observe(node));

    const onResize = () => {
      resize();
      update();
    };

    resize();
    pump(0);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      alive = false;
      reveal.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="story-track">
      <div className="story-sticky" aria-hidden="true">
        <canvas ref={canvasRef} className="story-canvas" />
        <div ref={scrimRef} className="story-scrim" />
      </div>
      <div className="story-content">{children}</div>
    </div>
  );
}
