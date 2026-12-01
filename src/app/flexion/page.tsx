"use client";

import NavMenu from "@/components/NavMenu";
import React from "react";
import Link from "next/link";
import { useLanguage, type TranslationKey } from "@/contexts/LanguageContext";
import { SettingsPanel } from "@/components/SettingsPanel";
import { Sub, SvgSub, eqLines, plain } from "@/components/Sub";
import { BendingPlaneFigure, ObliqueAngleFigure, PrincipalAxesFigure } from "@/components/DefinitionFigures";

const INK = "#16232E";
const FAINT = "#C9D2D8";
const TENSION = "#0B8A8A";
const COMPRESSION = "#C0392B";

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-teal-700 dark:text-teal-400">
      {children}
    </p>
  );
}

function Figure({ children, caption }: { children: React.ReactNode; caption?: React.ReactNode }) {
  return (
    <figure className="my-5 rounded-lg border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-700 dark:bg-stone-100">
      {children}
      {caption && (
        <figcaption className="mt-2 text-center text-[13px] leading-snug text-stone-500 dark:text-stone-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// A displayed equation with the notes' number on the right.
function Eq({ children, n }: { children: string; n?: number }) {
  return (
    <div className="my-3 flex items-baseline justify-between gap-4 rounded-md bg-stone-100 px-4 py-2 font-mono text-[15px] dark:bg-stone-900">
      <span>
        {eqLines(children).map((line, i) => (
          <div key={i}>
            <Sub>{line}</Sub>
          </div>
        ))}
      </span>
      {n !== undefined && <span className="text-stone-400">({n})</span>}
    </div>
  );
}

function Para({ k }: { k: TranslationKey }) {
  const { t } = useLanguage();
  return (
    <p className="mb-4 max-w-[66ch] leading-relaxed text-stone-700 dark:text-stone-300">
      <Sub>{t(k)}</Sub>
    </p>
  );
}

function Section({ kicker, title, children }: { kicker: TranslationKey; title: TranslationKey; children: React.ReactNode }) {
  const { t } = useLanguage();
  return (
    <section className="mt-12 border-t border-stone-200 pt-8 dark:border-stone-800">
      <Kicker>{t(kicker)}</Kicker>
      <h3 className="mb-3 text-2xl font-semibold tracking-tight"><Sub>{t(title)}</Sub></h3>
      {children}
    </section>
  );
}

// Straight bending as in the notes' sketch: a horizontal bar in oblique projection (depth u = (40, −25) px) with its vertical
// plane of symmetry α (shaded: it holds the axis, the loads P_i and the symmetry axis y of the section) and the bending
// couple M at the end section. The loads press on the top face, in the plane α.
const STRAIGHT_LOADS_X = [112, 172, 232];
function StraightBendingSVG() {
  const { t } = useLanguage();
  const id = React.useId();
  const ux = 40;
  const uy = -25;
  const x0 = 50;
  const x1 = 270;
  const yt = 100; // top of the front face
  const yb = 150; // bottom of the front face
  const mx = ux / 2; // mid-depth shift
  const my = uy / 2;
  const gy = (yt + yb) / 2 + my; // height of the geometric axis at mid-depth
  const ex = x1 + mx; // end section, centre
  return (
    <svg viewBox="0 0 520 215" className="h-auto w-full" role="img" aria-label={plain(t("flx.s3.fig"))}>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={COMPRESSION} />
        </marker>
      </defs>
      {/* plane of symmetry α (through the middle of the depth) */}
      <rect x={x0 + mx - 14} y="22" width={x1 - x0 + 28} height="162" fill={TENSION} fillOpacity="0.1" stroke={TENSION} strokeWidth="1.5" strokeDasharray="5 3" />
      {/* the bar: front face, top face and end section */}
      <rect x={x0} y={yt} width={x1 - x0} height={yb - yt} fill={FAINT} fillOpacity="0.55" stroke={INK} strokeWidth="1.5" />
      <polygon points={`${x0},${yt} ${x1},${yt} ${x1 + ux},${yt + uy} ${x0 + ux},${yt + uy}`} fill={FAINT} fillOpacity="0.35" stroke={INK} strokeWidth="1.5" />
      <polygon points={`${x1},${yt} ${x1 + ux},${yt + uy} ${x1 + ux},${yb + uy} ${x1},${yb}`} fill={FAINT} fillOpacity="0.8" stroke={INK} strokeWidth="1.5" />
      {/* geometric axis of the bar (through the centroids) and the symmetry axis y of the end section */}
      <line x1={x0 + mx - 22} y1={gy} x2={ex} y2={gy} stroke={INK} strokeWidth="1.2" strokeDasharray="8 3 2 3" />
      <line x1={ex} y1={gy} x2={ex + 36} y2={gy} stroke={INK} strokeWidth="1.2" strokeDasharray="8 3 2 3" />
      <line x1={ex} y1="30" x2={ex} y2="190" stroke={INK} strokeWidth="1.5" />
      <circle cx={ex} cy={gy} r="3" fill={INK} />
      {/* loads P_i on the top face, in the plane α */}
      {STRAIGHT_LOADS_X.map((x, i) => (
        <g key={x}>
          <line x1={x} y1="40" x2={x} y2={yt + my - 2} stroke={COMPRESSION} strokeWidth="2.5" markerEnd={`url(#${id})`} />
          <text x={x + 6} y="54" fontSize="12" fontWeight="600" fill={COMPRESSION}><SvgSub>{`P_${i + 1}`}</SvgSub></text>
        </g>
      ))}
      {/* bending couple M at the end section */}
      <path d={`M ${ex + 14} ${gy - 36} A 24 24 0 0 1 ${ex + 24} ${gy - 8}`} fill="none" stroke={COMPRESSION} strokeWidth="2.5" markerEnd={`url(#${id})`} />
      <text x={ex + 30} y={gy - 28} fontSize="12" fontWeight="600" fill={COMPRESSION}>M</text>
      <text x={ex + 6} y="24" fontSize="12" fontStyle="italic" fill={INK}>y</text>
      <text x={ex + 8} y={gy + 16} fontSize="12" fontWeight="600" fill={INK}>G</text>
      <text x={x0 + mx - 8} y="38" fontSize="12" fontWeight="600" fill={TENSION}>{t("flx.s3.fig.plane")}</text>
      <text x={ex + 14} y="40" fontSize="11" fill={INK}>{t("flx.s3.fig.sym")}</text>
      <text x={ex + 40} y={gy + 4} fontSize="11" fill={INK}>{t("flx.s3.fig.axis")}</text>
    </svg>
  );
}

// Beam segment before (dashed) and after bending, drawn on concentric arcs about the centre of curvature C:
// the neutral fibre keeps its 280 units, the top (inner) fibre is shorter, the bottom (outer) one longer, and the end
// sections stay plane and radial.
function BendingSVG() {
  const { t } = useLanguage();
  const L = 280;
  const R = 400; // neutral radius
  const half = 30; // half depth
  const alpha = L / R / 2; // neutral arc length stays L
  const cx = 180;
  const cy = 76 - R;
  const pt = (r: number, phi: number) => [cx + r * Math.sin(phi), cy + r * Math.cos(phi)] as const;
  const arc = (r: number) => {
    const [x1, y1] = pt(r, -alpha);
    const [x2, y2] = pt(r, alpha);
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };
  const [tlx, tly] = pt(R - half, -alpha);
  const [trx, try_] = pt(R - half, alpha);
  const [blx, bly] = pt(R + half, -alpha);
  const [brx, bry] = pt(R + half, alpha);
  const [nrx, nry] = pt(R, alpha);
  return (
    <svg viewBox="0 0 360 170" className="h-auto w-full" role="img" aria-label={t("flx.s4.fig")}>
      <rect x="40" y="46" width={L} height={2 * half} fill="none" stroke={FAINT} strokeWidth="1.5" strokeDasharray="5 4" />
      <path
        d={`${arc(R - half)} L ${brx.toFixed(1)} ${bry.toFixed(1)} A ${R + half} ${R + half} 0 0 1 ${blx.toFixed(1)} ${bly.toFixed(1)} Z`}
        fill="#E7EEF2"
        stroke={INK}
        strokeWidth="2"
      />
      <path d={arc(R)} fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="2 3" />
      <text x={nrx + 8} y={nry + 4} fontSize="12" fontWeight="600" fill={INK}>{t("flx.s4.fig.na")}</text>
      <text x="180" y="34" fontSize="12" fontWeight="600" fill={COMPRESSION} textAnchor="middle">
        {t("flx.s4.fig.compression")}
      </text>
      <text x="180" y="152" fontSize="12" fontWeight="600" fill={TENSION} textAnchor="middle">
        {t("flx.s4.fig.tension")}
      </text>
      <text x={tlx - 6} y={tly - 2} fontSize="12" fontWeight="600" fill={INK} textAnchor="end">C</text>
      <text x={blx - 6} y={bly + 12} fontSize="12" fontWeight="600" fill={INK} textAnchor="end">D</text>
      <text x={trx + 6} y={try_ - 2} fontSize="12" fontWeight="600" fill={INK}>E</text>
      <text x={brx + 6} y={bry + 12} fontSize="12" fontWeight="600" fill={INK}>F</text>
    </svg>
  );
}

// Linear stress diagram across the depth: σ = σ₁·y — zero at the N.A., largest at the outer fibres.
function StressSVG() {
  const { t } = useLanguage();
  return (
    <svg viewBox="0 0 220 180" className="h-auto w-full" role="img" aria-label="σ = σ1·y">
      <rect x="30" y="20" width="40" height="140" fill="#E7EEF2" stroke={INK} strokeWidth="2" />
      <line x1="14" y1="90" x2="206" y2="90" stroke={INK} strokeWidth="1.5" strokeDasharray="2 3" />
      <polygon points="120,90 120,20 190,20" fill={COMPRESSION} opacity="0.35" stroke={COMPRESSION} strokeWidth="1.5" />
      <polygon points="120,90 120,160 50,160" fill={TENSION} opacity="0.35" stroke={TENSION} strokeWidth="1.5" />
      <line x1="120" y1="14" x2="120" y2="166" stroke={INK} strokeWidth="1" />
      <text x="196" y="26" fontSize="12" fontStyle="italic" fill={INK}>σ</text>
      <text x="8" y="86" fontSize="12" fill={INK}>{t("flx.s4.fig.na")}</text>
      <text x="78" y="60" fontSize="12" fontStyle="italic" fill={INK}>y</text>
      <text x="124" y="40" fontSize="11" fill={INK}><SvgSub>σ_max</SvgSub></text>
    </svg>
  );
}

export default function FlexionPage() {
  const { t } = useLanguage();
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <header className="z-10 flex items-center gap-3 border-b border-stone-200 bg-white px-4 py-2 shadow-sm dark:border-stone-700 dark:bg-stone-900">
        <Link
          href="/frame2d"
          className="text-sm text-stone-500 transition-colors hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
        >
          {t("learn.back")}
        </Link>
        <span className="text-stone-300 dark:text-stone-600">|</span>
        <h1 className="text-base font-semibold tracking-tight text-stone-800 dark:text-stone-100">{t("flx.title")}</h1>
        <NavMenu />
        <div className="flex-1" />
        <SettingsPanel />
      </header>

      <main className="flex-1 overflow-auto">
        <article className="mx-auto max-w-3xl px-6 py-12">
          <Kicker>M · σ · J</Kicker>
          <h2 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-balance">{t("flx.title")}</h2>
          <p className="mb-6 max-w-[60ch] text-lg leading-relaxed text-stone-600 dark:text-stone-300">
            <Sub>{t("flx.lead")}</Sub>
          </p>

          <Section kicker="flx.s1.kicker" title="flx.s1.title">
            <Para k="flx.s1.p1" />
            <Para k="flx.s1.p2" />
            <div className="mx-auto max-w-lg">
              <Figure caption={<Sub>{t("def.f.plano")}</Sub>}>
                <BendingPlaneFigure label={plain(t("def.f.plano"))} />
              </Figure>
            </div>
            <ul className="mb-4 max-w-[66ch] list-disc space-y-2 pl-5 text-stone-700 dark:text-stone-300">
              <li>{t("flx.s1.normal")}</li>
              <li>{t("flx.s1.oblique")}</li>
            </ul>
            <div className="mx-auto max-w-sm">
              <Figure caption={<Sub>{t("flx.s1.figa")}</Sub>}>
                <ObliqueAngleFigure label={plain(t("flx.s1.figa"))} />
              </Figure>
            </div>
          </Section>

          <Section kicker="flx.s2.kicker" title="flx.s2.title">
            <Para k="flx.s2.p1" />
            <div className="mx-auto max-w-sm">
              <Figure caption={<Sub>{t("flx.s2.fig")}</Sub>}>
                <PrincipalAxesFigure label={plain(t("flx.s2.fig"))} />
              </Figure>
            </div>
            <Para k="flx.s2.p2" />
          </Section>

          <Section kicker="flx.s3.kicker" title="flx.s3.title">
            <Para k="flx.s3.intro" />
            <ol className="mb-4 max-w-[66ch] list-[lower-alpha] space-y-2 pl-6 text-stone-700 dark:text-stone-300">
              <li>{t("flx.s3.a")}</li>
              <li>{t("flx.s3.b")}</li>
              <li><Sub>{t("flx.s3.c")}</Sub></li>
            </ol>
            <Para k="flx.s3.note" />
            <div className="mx-auto max-w-xl">
              <Figure caption={<Sub>{t("flx.s3.fig")}</Sub>}>
                <StraightBendingSVG />
              </Figure>
            </div>
          </Section>

          <Section kicker="flx.s4.kicker" title="flx.s4.title">
            <Para k="flx.s4.p1" />
            <div className="mx-auto max-w-md">
              <Figure caption={t("flx.s4.fig")}>
                <BendingSVG />
              </Figure>
            </div>
            <Para k="flx.s4.p2" />
          </Section>

          <Section kicker="flx.s5.kicker" title="flx.s5.title">
            <Para k="flx.s5.p1" />
            <Eq n={1}>{"∫ σ {dA} = 0"}</Eq>
            <Eq n={2}>{"∫ {y} (σ {dA}) = {M}"}</Eq>
            <Para k="flx.s5.p2" />
            <Eq n={3}>{"σ_1 = σ / {y}   →   σ = σ_1·{y}"}</Eq>
            <Para k="flx.s5.p3" />
            <Eq n={4}>{"σ_1 ∫ {y} {dA} = 0"}</Eq>
            <Eq n={5}>{"σ_1 ∫ {y}² {dA} = {M}"}</Eq>
            <Para k="flx.s5.p4" />
            <Para k="flx.s5.p5" />
            <Eq n={7}>{"{M} = σ_1·{J}_x = (σ / {y})·{J}_x"}</Eq>
            <div className="my-3 rounded-md border-2 border-teal-600 px-4 py-3 text-center font-mono text-xl dark:border-teal-400">
              σ = M·y / <Sub>J_x</Sub>
            </div>
            <div className="mx-auto max-w-[14rem]">
              <Figure>
                <StressSVG />
              </Figure>
            </div>
            <Para k="flx.s5.p6" />
            <Eq n={8}>{"σ = {M}_max·v / {J}_x"}</Eq>
            <Eq n={9}>{"σ = {M}_max / ({J}_x / v)"}</Eq>
            <Para k="flx.s5.p7" />
            <Eq n={10}>{"σ = {M} / {W}_x"}</Eq>
          </Section>

          <Section kicker="flx.s6.kicker" title="flx.s6.title">
            <div className="mb-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
                <p className="mb-1 font-semibold">{t("flx.s6.ver")}</p>
                <p className="font-mono text-[15px]"><Sub>σ = M / W_x ≤ σ_adm</Sub></p>
              </div>
              <div className="rounded-lg border border-stone-200 bg-white p-4 dark:border-stone-700 dark:bg-stone-900">
                <p className="mb-1 font-semibold">{t("flx.s6.siz")}</p>
                <p className="font-mono text-[15px]"><Sub>W_nec = M_max / σ_adm</Sub></p>
              </div>
            </div>
            <Para k="flx.s6.p1" />
            <Para k="flx.s6.p2" />
          </Section>

          <footer className="mt-12 border-t border-stone-200 pt-6 text-sm leading-relaxed text-stone-500 dark:border-stone-800 dark:text-stone-400">
            <p className="max-w-[64ch]">{t("flx.footer")}</p>
          </footer>
        </article>
      </main>
    </div>
  );
}
