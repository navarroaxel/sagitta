"use client";

import Link from "next/link";
import NavMenu from "@/components/NavMenu";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/contexts/LanguageContext";
import { NAV_GROUPS } from "@/lib/navGroups";

const HOME_RESOURCES: TranslationKey[] = [
  "home.r.sim",
  "home.r.guides",
  "home.r.exams",
  "home.r.study",
];

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <header className="z-10 flex items-center gap-3 border-b border-stone-200 bg-white px-4 py-2 shadow-sm dark:border-stone-700 dark:bg-stone-900">
        <Link
          href="/frame2d"
          className="text-sm text-stone-500 transition-colors hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
        >
          {t("quiz.back")}
        </Link>
        <span className="text-stone-300 dark:text-stone-600">|</span>
        <NavMenu />
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          {t("home.title")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-300">
          {t("home.intro")}
        </p>
        <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-sm text-stone-600 dark:text-stone-300">
          {HOME_RESOURCES.map((k) => (
            <li key={k}>{t(k)}</li>
          ))}
        </ul>
        <div className="mt-5 space-y-8">
          {NAV_GROUPS.map(({ headingKey, descKey, links }) => (
            <section key={headingKey} aria-labelledby={headingKey}>
              <h2
                id={headingKey}
                className="text-sm font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400"
              >
                {t(headingKey)}
              </h2>
              <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">
                {t(descKey)}
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {links.map(({ href, labelKey }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="block rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-800 transition-colors hover:border-teal-400 hover:bg-teal-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-teal-600 dark:hover:bg-stone-800"
                    >
                      {t(labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
