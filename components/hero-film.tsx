"use client";

import { useEffect, useRef, useState } from "react";
import { ContactLink } from "@/components/contact-provider";
import type { HomeModel } from "@/components/home-beats";

const COACHING = "one-on-one-coaching";
const PHONE = "(max-width: 767px) and (orientation: portrait)";
const WIDE_VIDEO = "/videos/hero-intro-v7.mp4";
const PHONE_VIDEO = "/videos/hero-intro-v7-mobile.mp4";
const WIDE_POSTER = "/images/hero-poster-v7.webp";
const PHONE_POSTER = "/images/hero-poster-v7-mobile.webp";

function fileName(url: string) {
  const clean = url.split("?")[0] ?? "";
  return clean.slice(clean.lastIndexOf("/") + 1);
}

export function HeroFilm({ model }: { model: HomeModel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia(PHONE);
    let requested = "";

    const sync = () => {
      const want = phone.matches ? PHONE_VIDEO : WIDE_VIDEO;
      video.poster = phone.matches ? PHONE_POSTER : WIDE_POSTER;
      const have = fileName(video.currentSrc || video.src || "");
      // <source media> picks the cut on first load. If a browser ignores it,
      // or the phone rotates, swap to the matching file without restarting from zero.
      if (have && have !== fileName(want) && requested !== want) {
        const time = video.currentTime;
        requested = want;
        video.src = want;
        video.addEventListener(
          "loadedmetadata",
          () => {
            if (time > 0.25 && Number.isFinite(video.duration)) {
              video.currentTime = Math.min(time, Math.max(0, video.duration - 0.05));
            }
          },
          { once: true },
        );
      }
      if (motion.matches) {
        video.pause();
        setDone(true);
        return;
      }
      video.play().catch(() => setDone(true));
    };
    sync();
    video.addEventListener("loadedmetadata", sync);
    motion.addEventListener("change", sync);
    phone.addEventListener("change", sync);
    return () => {
      video.removeEventListener("loadedmetadata", sync);
      motion.removeEventListener("change", sync);
      phone.removeEventListener("change", sync);
    };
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
          poster="/images/hero-poster-v7.webp"
          aria-hidden="true"
          onEnded={() => setDone(true)}
        >
          <source
            src="/videos/hero-intro-v7-mobile.mp4"
            type="video/mp4"
            media="(max-width: 767px) and (orientation: portrait)"
          />
          <source src="/videos/hero-intro-v7.mp4" type="video/mp4" />
        </video>
        <img src="/images/hero-poster-v7.webp" alt="" className="hero-film-poster hero-film-poster-wide" />
        <img src="/images/hero-poster-v7-mobile.webp" alt="" className="hero-film-poster hero-film-poster-phone" />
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
