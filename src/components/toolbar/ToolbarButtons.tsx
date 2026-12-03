"use client";
import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const icon = {
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;
export const iconBtn =
  "flex h-8 w-8 items-center justify-center rounded border border-stone-200 bg-stone-100 text-stone-700 transition-colors hover:bg-stone-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-stone-100 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700 dark:disabled:hover:bg-stone-800";

export function UndoRedo({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="flex gap-1" role="group" aria-label={t("tb.history")}>
      <button
        type="button"
        className={iconBtn}
        disabled={!canUndo}
        onClick={onUndo}
        aria-label={t("tb.undo")}
        title={`${t("tb.undo")} (Ctrl+Z)`}
      >
        <svg {...icon}>
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
        </svg>
      </button>
      <button
        type="button"
        className={iconBtn}
        disabled={!canRedo}
        onClick={onRedo}
        aria-label={t("tb.redo")}
        title={`${t("tb.redo")} (Ctrl+Shift+Z)`}
      >
        <svg {...icon}>
          <path d="m15 14 5-5-5-5" />
          <path d="M20 9H10a6 6 0 0 0 0 12h3" />
        </svg>
      </button>
    </div>
  );
}

export function ShareButton({
  onClick,
  copied,
  testId,
}: {
  onClick: () => void;
  copied: boolean;
  testId?: string;
}) {
  const { t } = useLanguage();
  return (
    <button
      onClick={onClick}
      aria-label={t("app.share")}
      title={copied ? t("app.share_copied") : t("app.share_title")}
      data-testid={testId}
      className="flex h-8 w-8 items-center justify-center rounded bg-sky-700 text-white transition-colors hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500"
    >
      <svg {...icon}>
        {copied ? (
          <polyline points="20 6 9 17 4 12" />
        ) : (
          <>
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </>
        )}
      </svg>
    </button>
  );
}

const item =
  "w-full rounded px-2 py-1 text-left hover:bg-stone-100 dark:hover:bg-stone-700";
export function ExportItems({
  onSVG,
  onPNG,
}: {
  onSVG: () => void;
  onPNG: () => void;
}) {
  const { t } = useLanguage();
  return (
    <>
      <button type="button" className={item} onClick={onSVG}>
        {t("app.export_svg")}
      </button>
      <button type="button" className={item} onClick={onPNG}>
        {t("app.export_png")}
      </button>
    </>
  );
}

// Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z or Ctrl+Y redo, unless the user is typing in a field
export function useUndoKeys(undo: () => void, redo: () => void) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
      )
        return;
      const k = e.key.toLowerCase();
      if (k === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((k === "z" && e.shiftKey) || k === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);
}
