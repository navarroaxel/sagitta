"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

// One button in every page header: it goes to the /explorar index (all pages, grouped), instead of a dropdown.
export default function NavMenu() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const here = pathname === "/explorar";
  return (
    <Link
      href="/explorar"
      aria-current={here ? "page" : undefined}
      className="flex items-center gap-1.5 rounded border border-stone-200 bg-stone-100 px-2.5 py-1.5 text-sm text-stone-700 transition-colors hover:bg-stone-200 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
    >
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      {t("nav.contents")}
    </Link>
  );
}
