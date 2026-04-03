"use client";

import * as React from "react";

type ThemeProviderProps = {
  children: React.ReactNode;
};

const STORAGE_KEY = "ketiktekno-theme";
const THEME_EVENT = "ketiktekno-theme-change";
const DARK_CLASS = "dark";
const MEDIA_QUERY = "(prefers-color-scheme: dark)";

export type ResolvedTheme = "light" | "dark";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia(MEDIA_QUERY).matches ? "dark" : "light";
}

export function getStoredTheme(): ResolvedTheme | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.localStorage.getItem(STORAGE_KEY);
  return value === "dark" || value === "light" ? value : null;
}

export function getPreferredTheme(): ResolvedTheme {
  return getStoredTheme() || getSystemTheme();
}

export function applyTheme(theme: ResolvedTheme) {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.classList.toggle(DARK_CLASS, theme === "dark");
}

export function setPreferredTheme(theme: ResolvedTheme) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme);
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const mediaQuery = window.matchMedia(MEDIA_QUERY);
  const handleSystemChange = () => {
    if (!getStoredTheme()) {
      applyTheme(getSystemTheme());
      callback();
    }
  };
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      applyTheme(getPreferredTheme());
      callback();
    }
  };
  const handleThemeEvent = () => callback();

  mediaQuery.addEventListener("change", handleSystemChange);
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, handleThemeEvent);

  return () => {
    mediaQuery.removeEventListener("change", handleSystemChange);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, handleThemeEvent);
  };
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  React.useEffect(() => {
    applyTheme(getPreferredTheme());

    return subscribeTheme(() => {
      applyTheme(getPreferredTheme());
    });
  }, []);

  return <>{children}</>;
}
