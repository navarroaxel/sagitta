"use client";
import React, { useEffect, useId, useRef, useState } from "react";

// A toolbar button that opens a small panel under it. Closes on Esc, on a click outside and on
// focus leaving it. The panel stays mounted (only `hidden`) so its controls keep their labels and state.
export default function Popover({
  label,
  children,
  align = "left",
  testId,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
  testId?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const items = () =>
    Array.from(
      panel.current?.querySelectorAll<HTMLElement>("button, input, select") ??
        [],
    );
  const close = (back: boolean) => {
    setOpen(false);
    if (back) trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      data-testid={testId}
      onBlur={(e) => {
        // focus moved to something outside the wrapper (Shift+Tab / Tab from the button): close, keep the focus where it went
        const to = e.relatedTarget as Node | null;
        if (open && to && !e.currentTarget.contains(to)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          // ArrowDown opens the panel and moves into it
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => items()[0]?.focus());
          }
        }}
        className="flex items-center gap-1 rounded border border-stone-300 bg-white px-2 py-1 text-sm text-stone-700 hover:bg-stone-50 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-700"
      >
        {label}
        <span aria-hidden className="text-[10px]">
          ▾
        </span>
      </button>
      <div
        id={id}
        ref={panel}
        hidden={!open}
        onKeyDown={(e) => {
          // ArrowUp / ArrowDown / Home / End walk the controls of the panel; Tab leaving it closes it
          const el = e.target as HTMLInputElement;
          if (
            el.type === "range" &&
            (e.key.startsWith("Arrow") ||
              ["Home", "End", "PageUp", "PageDown"].includes(e.key))
          )
            return; // a slider keeps its own keys (Tab leaves it)
          const list = items();
          const i = list.indexOf(document.activeElement as HTMLElement);
          if (e.key === "ArrowDown") list[(i + 1) % list.length]?.focus();
          else if (e.key === "ArrowUp")
            list[(i - 1 + list.length) % list.length]?.focus();
          else if (e.key === "Home") list[0]?.focus();
          else if (e.key === "End") list[list.length - 1]?.focus();
          else if (
            e.key === "Tab" &&
            ((e.shiftKey && i === 0) || (!e.shiftKey && i === list.length - 1))
          )
            setOpen(false);
          else return;
          if (e.key !== "Tab") e.preventDefault();
        }}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) setOpen(false); // picking an action closes the menu
        }}
        className={`absolute top-full z-30 mt-1 flex min-w-48 flex-col gap-1.5 rounded border border-stone-300 bg-white p-2 text-sm shadow-lg dark:border-stone-600 dark:bg-stone-900 ${align === "right" ? "right-0" : "left-0"}`}
      >
        {children}
      </div>
    </div>
  );
}
