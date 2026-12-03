"use client";

import NavMenu from "@/components/NavMenu";

export function ClaudeQuizHeader() {
  return (
    <header className="z-10 flex items-center gap-3 border-b border-stone-200 bg-white px-4 py-2 shadow-sm dark:border-stone-700 dark:bg-stone-900">
      <NavMenu />
    </header>
  );
}
