"use client";

import { useCallback, useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";

const STORAGE_KEY = "commerce-theme";
const DEFAULT_CHOICE: ThemeChoice = "system";

function isThemeChoice(value: string | null): value is ThemeChoice {
  return value === "system" || value === "light" || value === "dark";
}

function applyResolvedTheme(choice: ThemeChoice, systemPrefersDark: boolean) {
  const resolved =
    choice === "system" ? (systemPrefersDark ? "dark" : "light") : choice;

  document.documentElement.setAttribute("data-theme", resolved);
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

/**
 * Persists user theme choice (`system`, `light`, `dark`) and keeps the
 * document root attributes synchronized with OS color-scheme changes.
 */
export function useThemePreference() {
  const [choice, setChoice] = useState<ThemeChoice>(DEFAULT_CHOICE);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const saved = localStorage.getItem(STORAGE_KEY);
    const initialChoice: ThemeChoice =
      saved === "green-dark"
        ? "dark"
        : isThemeChoice(saved)
          ? saved
          : DEFAULT_CHOICE;

    queueMicrotask(() => setChoice(initialChoice));
    applyResolvedTheme(initialChoice, mediaQuery.matches);

    const handleSystemChange = (event: MediaQueryListEvent) => {
      const currentSaved = localStorage.getItem(STORAGE_KEY);
      const activeChoice: ThemeChoice = isThemeChoice(currentSaved)
        ? currentSaved
        : DEFAULT_CHOICE;
      if (activeChoice === "system") {
        applyResolvedTheme("system", event.matches);
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
    };
  }, []);

  const updateTheme = useCallback((nextValue: ThemeChoice | null) => {
    if (!nextValue) return;
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    setChoice(nextValue);
    localStorage.setItem(STORAGE_KEY, nextValue);
    applyResolvedTheme(nextValue, systemPrefersDark);
  }, []);

  return { choice, updateTheme };
}
