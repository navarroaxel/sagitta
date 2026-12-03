"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import type { TranslationKey } from "@/contexts/LanguageContext";
import { NAV_GROUPS } from "@/lib/navGroups";
import { GitHubLink } from "@/components/GitHubLink";

const HOME_RESOURCES: TranslationKey[] = [
  "home.r.sim",
  "home.r.guides",
  "home.r.exams",
  "home.r.study",
];

export default function HomePage() {
  const { t, language, toggle } = useLanguage();
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6">
        <div className="float-right ml-3 flex items-center gap-2">
          <GitHubLink />
          <div
            role="group"
            aria-label={t("settings.language")}
            className="inline-flex overflow-hidden rounded border border-stone-200 text-sm dark:border-stone-600"
          >
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={language === l}
                onClick={() => language !== l && toggle()}
                className={`px-2.5 py-1 font-medium uppercase transition-colors ${
                  language === l
                    ? "bg-teal-700 text-white dark:bg-teal-600"
                    : "bg-white text-stone-700 hover:bg-stone-100 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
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
