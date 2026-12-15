export const THEME_KEY = "tarsasag-theme";

/**
 * Az oldal megjelenése előtt fut (a <head>-ben), hogy ne villanjon fel a rossz szín.
 * Automatikus módban a látogató eszközének beállítását követi (prefers-color-scheme), 2026. december 7. óta;
 * korábban a napszak döntött, ami az esti látogatóknak a márka világos arculata helyett sötét oldalt mutatott.
 *
 * Külön modulban van (nem a „use client” komponensben), mert az admin aldomain tartalombiztonsági szabálya
 * (`src/lib/csp.ts`) a szöveg SHA-256 kivonatával engedélyezi; a szöveg módosításakor a kivonat magától frissül.
 */
export const themeInitScript = `(function(){var d=document.documentElement;var m=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;try{var c=localStorage.getItem("${THEME_KEY}");d.dataset.theme=c==="light"||c==="dark"?c:(m?"dark":"light");}catch(e){d.dataset.theme=m?"dark":"light";}})();`;
