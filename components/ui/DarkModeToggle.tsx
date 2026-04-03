"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  getPreferredTheme,
  setPreferredTheme,
  subscribeTheme,
} from "@/components/ThemeProvider";

export function DarkModeToggle() {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  );
  const theme = useSyncExternalStore(
    subscribeTheme,
    getPreferredTheme,
    () => "light"
  );

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      type="button"
      onClick={() => setPreferredTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full bg-muted hover:bg-border transition-colors text-muted-foreground hover:text-foreground"
      aria-label="Toggle Dark Mode"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
