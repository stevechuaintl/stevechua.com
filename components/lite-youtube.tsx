"use client";

import { useState } from "react";

export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <iframe
        className="aspect-video h-auto w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="relative block w-full" onClick={() => setPlay(true)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        className="aspect-video w-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="bg-ink/80 px-4 py-2 font-sans text-sm text-cream">Play {title}</span>
      </span>
    </button>
  );
}
