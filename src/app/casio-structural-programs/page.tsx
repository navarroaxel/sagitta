"use client";

import React from "react";
import Link from "next/link";
import { useLanguage, type TranslationKey } from "@/contexts/LanguageContext";
import { Sub, plain } from "@/components/Sub";
import { GuidePage, Section, Figure, Para } from "@/components/guide/GuideBits";

// The eight programs of github.com/navarroaxel/casio-structural-programs, and photos of three of them on a real fx-9860GIII.
const PROGRAMS = ["REACC", "SECCION", "VIGACAB", "TRACCION", "PANDEO", "RETIC", "PERFILES", "EXCENTR"] as const;
const REPO = "https://github.com/navarroaxel/casio-structural-programs";
// the latest release (the .g1m of every program, and all of them in a zip)
const LATEST = `${REPO}/releases/latest/download`;

function RepoLink() {
  const { t } = useLanguage();
  return (
    <a href={REPO} target="_blank" rel="noopener noreferrer" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
      {t("cas.s6.repo")} ↗
    </a>
  );
}

function Photo({ src, caption }: { src: string; caption: TranslationKey }) {
  const { t } = useLanguage();
  return (
    <Figure caption={<Sub>{t(caption)}</Sub>}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static photo served from /public */}
      <img src={`/casio/${src}.jpg`} alt={plain(t(caption))} width={640} className="mx-auto h-auto w-full max-w-xl rounded border border-stone-200" />
    </Figure>
  );
}

export default function CasioProgramsPage() {
  const { t } = useLanguage();
  return (
    <GuidePage title="cas.title" kicker="fx-9860G" lead="cas.lead" footer="cas.footer">
      <p className="mb-2">
        <RepoLink />
      </p>

      <Section kicker="cas.s1.kicker" title="cas.s1.title">
        <Para k="cas.s1.intro" />
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm" data-testid="cas-table">
            <thead>
              <tr className="border-b-2 border-stone-300 dark:border-stone-600">
                <th className="py-2 pr-3">{t("cas.th.name")}</th>
                <th className="py-2 pr-3">{t("cas.th.does")}</th>
                <th className="py-2">{t("cas.th.dl")}</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMS.map((p) => (
                <tr key={p} data-testid={`cas-row-${p}`} className="border-b border-stone-200 align-top dark:border-stone-700">
                  <th scope="row" className="py-2 pr-3 font-mono font-semibold">{p}</th>
                  <td className="py-2 pr-3 text-stone-700 dark:text-stone-300">
                    <Sub>{t(`cas.p.${p}` as TranslationKey)}</Sub>
                  </td>
                  <td className="py-2 font-mono text-[13px]">
                    <a href={`${LATEST}/${p}.g1m`} className="font-medium text-teal-700 hover:underline dark:text-teal-300">
                      {p}.g1m
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section kicker="cas.s2.kicker" title="cas.s2.title">
        <Para k="cas.s2.menus" />
        <Para k="cas.s2.chain" />
        <Para k="cas.s2.vars" />
      </Section>

      <Section kicker="cas.s3.kicker" title="cas.s3.title">
        <Para k="cas.s3.p1" />
        <Para k="cas.s3.p2" />
        <Para k="cas.s3.ex" />
        <p className="mb-4">
          <Link href="/frame3d?preset=11" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
            {t("cas.s3.exlink")}
          </Link>
          {" · "}
          <Link href="/corte-de-seccion" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
            {t("cas.s3.guide")}
          </Link>
        </p>
        <Photo src="seccion-cara" caption="cas.s3.f1" />
        <Photo src="seccion-sigma-mx" caption="cas.s3.f2" />
        <Photo src="seccion-resultante" caption="cas.s3.f3" />
      </Section>

      <Section kicker="cas.sx.kicker" title="cas.sx.title">
        <Para k="cas.sx.p1" />
        <Para k="cas.sx.p2" />
        <p className="mb-4">
          <Link href="/flexion-compuesta" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
            {t("ecc.link")}
          </Link>
        </p>
      </Section>

      <Section kicker="cas.s4.kicker" title="cas.s4.title">
        <Para k="cas.s4.p1" />
        <Photo src="retic-estructura" caption="cas.s4.f1" />
        <Photo src="retic-barras" caption="cas.s4.f2" />
      </Section>

      <Section kicker="cas.s5.kicker" title="cas.s5.title">
        <Para k="cas.s5.p1" />
        <p className="mb-4">
          <Link href="/perfiles" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
            {t("cas.s5.link")}
          </Link>
        </p>
        <Photo src="perfiles" caption="cas.s5.f1" />
      </Section>

      <Section kicker="cas.s6.kicker" title="cas.s6.title">
        <Para k="cas.s6.p1" />
        <p className="mb-4">
          <a href={`${LATEST}/casio-structural-programs.zip`} data-testid="cas-zip" className="inline-block rounded-md border border-teal-600 px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50 dark:border-teal-400 dark:text-teal-300 dark:hover:bg-stone-800">
            {t("cas.dl.all")}
          </a>
        </p>
        <p className="mb-4">
          <a href={`${REPO}/releases/latest`} target="_blank" rel="noopener noreferrer" data-testid="cas-release" className="font-medium text-teal-700 hover:underline dark:text-teal-300">
            {t("cas.s6.release")} ↗
          </a>
        </p>
        <Para k="cas.s6.note" />
      </Section>
    </GuidePage>
  );
}
