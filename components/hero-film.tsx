"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ContactLink } from "@/components/contact-provider";
import type { HomeModel } from "@/components/home-beats";

const COACHING = "one-on-one-coaching";

export function HeroFilm({ model }: { model: HomeModel }) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const tick = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const distance = Math.max(root.offsetHeight - window.innerHeight, 1);
      const t = Math.min(1, Math.max(0, -rect.top / distance));
      const scale = motion.matches ? 1 : 1 + t * 0.46;
      video.style.transform = `scale(${scale})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const syncMotion = () => {
      if (motion.matches) {
        video.pause();
        video.removeAttribute("autoplay");
      } else {
        video.play().catch(() => undefined);
      }
      tick();
    };

    syncMotion();
    motion.addEventListener("change", syncMotion);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      motion.removeEventListener("change", syncMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={rootRef} className="hero-film">
      <div className="hero-film-sticky">
        <video
          ref={videoRef}
          className="hero-film-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.webp"
          aria-hidden="true"
        >
          <source src="/videos/hero-intro.webm" type="video/webm" />
          <source src="/videos/hero-intro.mp4" type="video/mp4" />
        </video>
        <img src="/images/hero-poster.webp" alt="" className="hero-film-poster" />
        <div className="hero-film-veil" />
        <div className="hero-film-copy">
          <img
            src="/images/brand/sci-logo-white-1200.png"
            alt="Steve Chua International"
            width={1200}
            height={706}
            className="mb-5 h-16 w-auto max-w-full md:h-24"
          />
          <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#c6d36a] uppercase">{model.eyebrow}</p>
          <p className="mt-4 max-w-3xl font-serif text-3xl leading-tight text-[#f6f1e7] md:text-5xl">
            Transform your life, transform your world.
          </p>
          <p className="mt-3 max-w-xl font-serif text-xl leading-snug text-[#f6f1e7]/80 md:text-2xl">
            Some pieces still feel out of place.
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[0.95] font-medium tracking-tight text-[#f6f1e7] md:text-6xl">
            {model.h1}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#f6f1e7]/90">{model.heroBody}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ContactLink inquiryType={COACHING}>{model.heroButton}</ContactLink>
            {model.explore ? (
              <Link href={model.explore.href} className="font-sans text-sm text-[#c6d36a] underline-offset-4 hover:underline">
                {model.explore.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
