"use client";

import { useEffect, useRef, useState } from "react";
import { ContactLink } from "@/components/contact-provider";
import type { HomeModel } from "@/components/home-beats";

const COACHING = "one-on-one-coaching";

export function HeroFilm({ model }: { model: HomeModel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) {
        video.pause();
        return;
      }
      video.play().catch(() => undefined);
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <section className={`hero-film${done ? " is-done" : ""}`}>
      <div className="hero-film-sticky">
        <video
          ref={videoRef}
          className="hero-film-video"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          aria-hidden="true"
          onEnded={() => setDone(true)}
        >
          <source src="/videos/hero-intro.webm" type="video/webm" />
          <source src="/videos/hero-intro.mp4" type="video/mp4" />
        </video>
        <img src="/images/hero-poster.webp" alt="" className="hero-film-poster" />
        <div className="hero-film-veil" />
        <div className="hero-film-copy">
          <p className="font-sans text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">{model.eyebrow}</p>
          <h1 className="mt-3 max-w-xl text-balance font-serif text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.05] font-medium tracking-tight text-white">
            {model.h1}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{model.heroBody}</p>
          <div className="mt-8">
            <ContactLink inquiryType={COACHING}>{model.heroButton}</ContactLink>
          </div>
        </div>
      </div>
    </section>
  );
}
