"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n";

export default function QuickExitButton() {
  const { t } = useI18n();
  const lastEscRef = useRef<number>(0);

  const handleQuickExit = () => {
    try {
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.clear();
        } catch {
          // ignore storage errors
        }
        window.location.replace("https://www.google.com");
      }
    } catch {
      window.location.href = "https://www.google.com";
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;

      // Shift+Esc exits immediately at any time
      if (e.shiftKey) {
        e.preventDefault();
        handleQuickExit();
        return;
      }

      // Single Esc closes open dialogs/menus instead of exiting the site
      if (document.querySelector('[role="dialog"]')) {
        lastEscRef.current = 0;
        return;
      }

      // Double-tap Esc within 500ms triggers quick exit when no dialog is open
      const now = Date.now();
      if (now - lastEscRef.current < 500) {
        e.preventDefault();
        handleQuickExit();
      } else {
        lastEscRef.current = now;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <button
      onClick={handleQuickExit}
      title={`${t.quickExitAria} (Shift+ESC ou 2× ESC)`}
      aria-label={t.quickExitAria}
      className="bg-rose-600 hover:bg-rose-700 active:bg-rose-800 dark:bg-rose-700 dark:hover:bg-rose-600 dark:border dark:border-rose-500/40 text-white font-bold px-3.5 py-1.5 rounded-full text-xs transition-all hover:shadow-md flex items-center gap-1.5 cursor-pointer shadow-sm select-none shrink-0"
    >
      <span className="text-sm" aria-hidden="true">🚪</span>
      <span className="hidden sm:inline font-bold">{t.quickExit}</span>
      <span className="text-[10px] bg-rose-900/80 dark:bg-rose-950/80 px-1.5 py-0.5 rounded font-mono hidden md:inline">
        ESC
      </span>
    </button>
  );
}
