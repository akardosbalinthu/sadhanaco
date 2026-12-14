"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export type Video = { kind: "youtube" | "instagram"; id: string; title: string; caption: string; url: string };

const SOURCE = { youtube: "a YouTube", instagram: "az Instagram" } as const;

function embedSrc(v: Video) {
  return v.kind === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`
    : `https://www.instagram.com/p/${v.id}/embed`;
}

/**
 * Külső videó, amely csak kattintásra töltődik be (2026. december 14.): a kattintás előtt a YouTube vagy az Instagram
 * felé semmilyen kérés nem megy, így süti sem kerül az eszközre (adatkezelési tájékoztató: #videok).
 */
export function VideoEmbed({ video }: { video: Video }) {
  const [on, setOn] = useState(false);
  const frame = video.kind === "youtube" ? "aspect-video" : "aspect-[4/5]";
  return (
    <figure>
      {on ? (
        <iframe
          src={embedSrc(video)}
          title={video.title}
          className={`${frame} w-full rounded-lg border border-line bg-paper-deep`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className={`${frame} group flex w-full flex-col items-center justify-center gap-3 rounded-lg border border-line bg-paper-deep/70 px-6 text-center transition-colors duration-500 hover:bg-paper-deep`}
          data-track={`video-${video.kind}`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-forest/40 text-forest transition-colors duration-500 group-hover:border-forest">
            <Play className="h-6 w-6" aria-hidden />
          </span>
          <span className="font-serif text-lg text-forest">{video.title}</span>
          <span className="max-w-xs text-xs leading-relaxed text-ink-soft">
            Kattintásra betöltöm a videót {SOURCE[video.kind]} oldaláról, amely ekkor sütiket helyezhet el.
          </span>
        </button>
      )}
      <figcaption className="mt-2 text-xs text-ink-soft">
        {video.caption}{" "}
        <a href={video.url} target="_blank" rel="noopener" className="underline decoration-gold/50 underline-offset-4">
          Megnézem {SOURCE[video.kind]} oldalán
        </a>
      </figcaption>
    </figure>
  );
}
