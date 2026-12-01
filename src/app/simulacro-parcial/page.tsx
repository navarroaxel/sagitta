"use client";

import { ClaudeQuizHeader } from "@/components/claude-quiz/ClaudeQuizHeader";
import { ParcialTeoriaView } from "@/components/quiz/ParcialTeoriaView";
import { useLanguage } from "@/contexts/LanguageContext";
import { SIMULACRO_PARCIAL_QUESTIONS } from "@/lib/simulacroParcialData";

export default function SimulacroParcialPage() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <ClaudeQuizHeader showQuizLink={false} />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-2xl px-4 pt-6">
          <h1 className="text-xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
            {t("sim.title")}
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
            {t("sim.intro")}
          </p>
        </div>
        <ParcialTeoriaView questions={SIMULACRO_PARCIAL_QUESTIONS} />
      </main>
    </div>
  );
}
