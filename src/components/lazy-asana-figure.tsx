"use client";

import { useEffect, useRef, useState } from "react";
import type { Pose } from "@/lib/asana-figure";
import { AsanaFigure } from "@/components/asana-figure";

/**
 * Az ászana-rajz csak akkor készül el, amikor a kártya a képernyő közelébe ér (audit, 2026. december 14.).
 * A gyűjtemény listaoldalán (és az ászanacsoportok oldalán) így a sok rajz SVG-je (kb. 1,6, illetve 3,3 MB) nem kerül a HTML-be; a helyét azonos méretű,
 * üres keret tartja, ezért nincs elmozdulás. A téma színei (világos, sötét) változatlanul a CSS-változókból jönnek.
 */
export function LazyAsanaFigure({
  pose,
  title,
  className = "",
  size = "sm",
}: {
  pose: Pose;
  title: string;
  className?: string;
  size?: "xs" | "sm";
}) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || shown) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return shown ? (
    <AsanaFigure pose={pose} title={title} size={size} className={className} />
  ) : (
    <div ref={box} role="img" aria-label={title} className={className} />
  );
}
