import { useCallback, useEffect, useState } from "react";

export type BlogLang = "en" | "vi";

const STORAGE_KEY = "portfolio_blog_lang";

function readInitialLang(): BlogLang {
  if (typeof window === "undefined") return "en";
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "vi" || param === "en") return param;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "en";
}

export function useBlogLang() {
  const [lang, setLangState] = useState<BlogLang>(readInitialLang);

  const setLang = useCallback((next: BlogLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  return { lang, setLang };
}
