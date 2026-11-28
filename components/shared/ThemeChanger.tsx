"use client";

import { Select } from "@base-ui/react/select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faChevronDown,
  faDesktop,
  faMoon,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import {
  useThemePreference,
  type ThemeChoice,
} from "@/components/shared/logic/useThemePreference";

const THEME_OPTIONS: ReadonlyArray<{
  value: ThemeChoice;
  label: string;
  icon: typeof faDesktop;
}> = [
  { value: "system", label: "System", icon: faDesktop },
  { value: "light", label: "Light", icon: faSun },
  { value: "dark", label: "Dark", icon: faMoon },
];

const THEME_LABELS: Record<ThemeChoice, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

export default function ThemeChanger({
  variant = "select",
}: {
  variant?: "select" | "segmented";
}) {
  const { choice, updateTheme } = useThemePreference();

  if (variant === "segmented") {
    return (
      <div className="space-y-1.5 px-2 py-1.5">
        <p className="text-xs font-medium text-muted-foreground">Theme</p>
        <div
          role="radiogroup"
          aria-label="Color theme"
          className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1"
        >
          {THEME_OPTIONS.map((option) => {
            const active = choice === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => updateTheme(option.value)}
                className={`inline-flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FontAwesomeIcon
                  icon={option.icon}
                  className="size-3.5"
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

  const activeOption =
    THEME_OPTIONS.find((option) => option.value === choice) ?? THEME_OPTIONS[0];

  return (
    <Select.Root<ThemeChoice>
      value={choice}
      onValueChange={updateTheme}
      items={THEME_LABELS}
      modal={false}
    >
      <Select.Trigger
        aria-label="Color theme"
        className="group inline-flex h-9 cursor-pointer items-center gap-2 rounded-2xl border border-border bg-card px-3 text-sm font-medium text-foreground shadow-sm transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-muted"
      >
        <FontAwesomeIcon
          icon={activeOption.icon}
          className="size-3.5 text-muted-foreground"
          aria-hidden="true"
        />
        <Select.Value className="hidden sm:inline" />
        <Select.Icon className="text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180">
          <FontAwesomeIcon
            icon={faChevronDown}
            className="size-3"
            aria-hidden="true"
          />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner side="bottom" sideOffset={8} align="end" className="z-50">
          <Select.Popup className="min-w-36 origin-(--transform-origin) rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,transform] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Select.List className="grid gap-0.5">
              {THEME_OPTIONS.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-sm text-popover-foreground transition-colors outline-none select-none data-highlighted:bg-muted data-selected:bg-muted data-selected:font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={option.icon}
                      className="size-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Select.ItemText>{option.label}</Select.ItemText>
                  </span>
                  <Select.ItemIndicator className="text-primary">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="size-3"
                      aria-hidden="true"
                    />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
