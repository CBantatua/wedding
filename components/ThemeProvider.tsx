"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { THEMES, type Theme } from "@/lib/themes";
import { onColor } from "@/lib/themeUtils";

// Re-export so existing imports keep working.
export { THEMES };
export type { Theme };

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: THEMES[0],
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(THEMES[0]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--theme-primary", theme.primary);
    root.style.setProperty("--theme-secondary", theme.secondary);
    root.style.setProperty("--theme-accent", theme.accent);
    root.style.setProperty("--theme-background", theme.background);
    root.style.setProperty("--theme-muted", theme.muted);

    // Text is derived per surface so it always contrasts with what it sits on.
    // Body sits on `primary` (dark); light cards sit on `background`.
    root.style.setProperty("--theme-text", onColor(theme.primary));
    root.style.setProperty("--theme-text-on-bg", onColor(theme.background));

    root.style.setProperty("--theme-font-heading", theme.fontHeading);
    root.style.setProperty("--theme-font-body", theme.fontBody);
    root.style.setProperty("--theme-font-accent", theme.fontAccent);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
