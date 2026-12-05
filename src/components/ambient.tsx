"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Csendes, egyszeri mozgások az egész oldalon:
 *  - a [data-reveal] elemek lassan előtűnnek, amikor a képernyőre érnek (egyszer, nem ismétlődik);
 *  - görgetéskor a fejléc vékonyabb lesz (html[data-scrolled]).
 *
 * Biztonsági elv: a tartalom alapból MINDIG látszik. Elrejteni csak azt az elemet rejtjük el
 * (.reveal-pending), amelyet ez a szkript ténylegesen figyel, és a képernyőn kívül van. Így ha a
 * szkript nem fut, hibára fut, vagy egy új oldalra navigálás után még nem ért oda, semmi nem marad
 * láthatatlan. Oldalváltáskor (pathname) és később megjelenő elemeknél újra lefut, és egy időkorlát
 * után minden függőben lévő elem mindenképp megjelenik.
 * Csökkentett mozgás beállításnál a CSS minden mozgást kikapcsol.
 */
export function Ambient() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = new Set<HTMLElement>();
    const show = (el: HTMLElement) => {
      el.classList.remove("reveal-pending");
      pending.delete(el);
    };
    const showAll = () => pending.forEach(show);

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0 },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (seen.has(el)) continue;
        seen.add(el);
        // Csak a képernyő alatt lévő elemet rejtjük el; ami már látszik vagy fölötte van, marad.
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add("reveal-pending");
          pending.add(el);
          io.observe(el);
        }
      }
    };
    scan();

    // Később (például streameléssel) megjelenő szakaszok.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Végső biztosíték: 6 másodperc után semmi nem maradhat rejtve, akárhogy is áll a görgetés.
    const failsafe = window.setTimeout(showAll, 6000);
    // Horgonyra ugrás, nyomtatás, vissza gomb (bfcache): mindent megjelenítünk.
    window.addEventListener("hashchange", showAll);
    window.addEventListener("beforeprint", showAll);
    window.addEventListener("pageshow", showAll);

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener("hashchange", showAll);
      window.removeEventListener("beforeprint", showAll);
      window.removeEventListener("pageshow", showAll);
      mo.disconnect();
      io.disconnect();
      showAll();
    };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      if (window.scrollY > 24) root.dataset.scrolled = "";
      else delete root.dataset.scrolled;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
