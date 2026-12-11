"use client";

import { useEffect, useRef } from "react";

export function HeroBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (!video) return;
      if (motion.matches) {
        video.pause();
        video.removeAttribute("autoplay");
      }
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        className="hero-bg-video"
        autoPlay
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-poster.webp"
        aria-hidden="true"
      >
        <source src="/videos/hero-intro.webm" type="video/webm" />
        <source src="/videos/hero-intro.mp4" type="video/mp4" />
      </video>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/hero-poster.webp" alt="" className="hero-bg-poster" />
    </>
  );
}
