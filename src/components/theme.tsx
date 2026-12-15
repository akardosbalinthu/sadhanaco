"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, SunMoon } from "lucide-react";
import { THEME_KEY as KEY, themeInitScript } from "@/lib/theme-script";

export { themeInitScript };

type Choice = "auto" | "light" | "dark";

const DARK_QUERY = "(prefers-color-scheme: dark)";

function resolve(choice: Choice): "light" | "dark" {
  if (choice !== "auto") return choice;
  return window.matchMedia?.(DARK_QUERY).matches ? "dark" : "light";
}

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "auto";
  } catch {
    return "auto";
  }
}

const NEXT: Record<Choice, Choice> = { auto: "light", light: "dark", dark: "auto" };
const LABEL: Record<Choice, string> = {
  auto: "Automatikus (az eszközöd beállítása szerint)",
  light: "Világos mód",
  dark: "Sötét mód",
};

export function ThemeToggle() {
  const [choice, setChoice] = useState<Choice>("auto");

  useEffect(() => {
    setChoice(read());
  }, []);

  // Automatikus módban követjük, ha az eszköz beállítása közben megváltozik (például esti automatikus váltás).
  useEffect(() => {
    document.documentElement.dataset.theme = resolve(choice);
    if (choice !== "auto" || !window.matchMedia) return;
    const mq = window.matchMedia(DARK_QUERY);
    const onChange = () => (document.documentElement.dataset.theme = resolve("auto"));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [choice]);

  function cycle() {
    const next = NEXT[choice];
    try {
      if (next === "auto") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch {
      /* a böngésző nem engedi a tárolást: csak erre a látogatásra érvényes */
    }
    setChoice(next);
  }

  const Icon = choice === "auto" ? SunMoon : choice === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={cycle}
      title={`${LABEL[choice]}. Kattints a váltáshoz.`}
      aria-label={`Megjelenés: ${LABEL[choice]}. Kattints a váltáshoz.`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink-soft transition-colors duration-300 hover:border-gold hover:text-gold-ink"
    >
      <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden />
    </button>
  );
}
