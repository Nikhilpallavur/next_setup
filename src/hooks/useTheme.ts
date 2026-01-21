"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("system");
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    // ✅ SSR-safe: always return a cleanup function
    if (typeof window === "undefined") {
      return () => {};
    }

    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      let resolvedDark = false;

      if (theme === "dark") {
        resolvedDark = true;
      } else if (theme === "light") {
        resolvedDark = false;
      } else {
        // system
        resolvedDark = media.matches;
      }

      root.classList.toggle("dark", resolvedDark);
      setIsDark(resolvedDark);
    };

    // Apply theme immediately
    applyTheme();

    // Listen to system theme changes ONLY in system mode
    const listener = () => {
      if (theme === "system") {
        applyTheme();
      }
    };

    media.addEventListener("change", listener);

    // ✅ Cleanup (always returned)
    return () => {
      media.removeEventListener("change", listener);
    };
  }, [theme]);

  return {
    theme,        // "light" | "dark" | "system"
    setTheme,     // manual control
    isDark,       // true | false | null (null = not hydrated yet)
  };
}
