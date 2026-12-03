"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDesktop,
  faMoon,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";

export type ThemePreference = "light" | "dark" | "system";

const storageKey = "commerce-theme";

const themeOptions: Array<{
  value: ThemePreference;
  label: string;
  icon: typeof faSun;
}> = [
  { value: "light", label: "Light", icon: faSun },
  { value: "dark", label: "Dark", icon: faMoon },
  { value: "system", label: "System", icon: faDesktop },
];

function applyResolvedTheme(preference: ThemePreference) {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved =
    preference === "system" ? (prefersDark ? "dark" : "light") : preference;

  document.documentElement.setAttribute(
    "data-theme",
    resolved === "dark" ? "dark" : "default",
  );
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

function readSavedTheme(): ThemePreference {
  if (typeof window === "undefined") return "system";
  const saved = localStorage.getItem(storageKey);
  if (saved === "light" || saved === "dark" || saved === "system") {
    return saved;
  }
  return "system";
}

/**
 * Syncs the saved or system color scheme to the document root on mount and
 * whenever the OS color scheme changes.
 */
export function ThemeSync() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => applyResolvedTheme(readSavedTheme());
    sync();

    mediaQuery.addEventListener("change", sync);
    return () => mediaQuery.removeEventListener("change", sync);
  }, []);

  return null;
}

export default function ThemeChanger() {
  const [preference, setPreference] = useState<ThemePreference>(readSavedTheme);

  useEffect(() => {
    applyResolvedTheme(preference);
    if (preference !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyResolvedTheme("system");
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [preference]);

  const selectTheme = (next: ThemePreference) => {
    setPreference(next);
    localStorage.setItem(storageKey, next);
    applyResolvedTheme(next);
  };

  return (
    <div className="space-y-1.5 px-2 py-1.5">
      <Separator className="mb-2" />
      <p className="text-xs font-medium text-muted-foreground">Theme</p>
      <div
        className="grid grid-cols-3 gap-1 rounded-md bg-muted p-1"
        role="group"
        aria-label="Color theme"
      >
        {themeOptions.map((option) => {
          const active = preference === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => selectTheme(option.value)}
              aria-pressed={active}
              className={`inline-flex items-center justify-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors hover:cursor-pointer ${
                active
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FontAwesomeIcon
                icon={option.icon}
                className="size-3"
                aria-hidden="true"
              />
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
