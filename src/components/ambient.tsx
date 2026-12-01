"use client";

import { useEffect } from "react";

/**
 * Csendes, egyszeri mozgások az egész oldalon:
 *  - a [data-reveal] elemek lassan előtűnnek, amikor a képernyőre érnek (egyszer, nem ismétlődik);
 *  - görgetéskor a fejléc vékonyabb lesz (html[data-scrolled]).
 * Csökkentett mozgás beállításnál a CSS minden mozgást kikapcsol.
 */
export function Ambient() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && els.length > 0) {
      root.classList.add("reveal-ready");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      for (const el of els) {
        // Ami betöltéskor már látszik, ne villanjon el.
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
        else io.observe(el);
      }
    }

    const onScroll = () => {
      if (window.scrollY > 24) root.dataset.scrolled = "";
      else delete root.dataset.scrolled;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
