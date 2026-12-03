"use client";

import React from "react";
import { FrameModel3D } from "@/lib/types3d";
import { SolveOutput3D } from "@/lib/solve3d";
import { StressResult } from "@/lib/stress3d";
import { cutAt, nearestStation, sectionOutline, SectionCutData, SIGMA_EPS, CutView, viewOfFace, toView } from "@/lib/sectionCut";
import FullscreenFigure from "./FullscreenFigure";
import SignMark from "./SignMark";
import SectionPrism from "./SectionPrism";
import SectionResultant from "./SectionResultant";
import { sectionLoads } from "@/lib/sectionLoads";
import { useColors } from "@/contexts/ColorContext";
import { useLanguage } from "@/contexts/LanguageContext";

export interface CutState {
  on: boolean;
  member: string; // "" = first member with a profile
  t: number; // 0..1 along the member's z axis
}

const W = 560,
  H = 400;
const CX = 270,
  CY = 170;
const f1 = (v: number) => (Math.abs(v) < 0.005 ? "0.00" : v.toFixed(2));

// Resolved cut: member index and station for the current state.
export function resolveCut(model: FrameModel3D, solved: SolveOutput3D | null, cut: CutState) {
  if (!solved) return null;
  let e = model.members.findIndex((m) => m.id === cut.member);
  if (e < 0 || !model.members[e].profile) e = model.members.findIndex((m) => !!m.profile);
  if (e < 0) return null;
  const L = solved.result.geo[e].L;
  const station = nearestStation(solved, e, cut.t * L); // t runs along the member's z axis
  return { e, L, station };
}

// "Z"-shaped linear stress diagram along one axis (a = value at the + end, −a at the − end).
const pt = ([x, y]: [number, number]) => ({ x, y });

function Bowtie({
  dir,
  origin,
  half,
  a,
  scale,
  pos,
  neg,
  testId,
}: {
  dir: [number, number]; // unit screen direction (y down) of the + end of the axis
  origin: [number, number];
  half: number; // px, half the extent along the axis
  a: number; // σ at the + end, force unit/cm²
  scale: number; // px per (force unit/cm²)
  pos: string;
  neg: string;
  testId: string;
}) {
  const d = a * scale;
  const perp: [number, number] = [-dir[1], dir[0]]; // the stress offset goes this way
  // point at axis coordinate u (−half..half) with stress offset v (px) on the screen
  const P = (u: number, v: number): string =>
    `${origin[0] + dir[0] * u + perp[0] * v},${origin[1] + dir[1] * u + perp[1] * v}`;
  const top = a >= 0 ? pos : neg,
    bottom = a >= 0 ? neg : pos;
  // centre of a triangle (u, 0) (u, v) (0, 0), for its sign mark
  const mid = (u: number, v: number): [number, number] => {
    const [x, y] = P(u / 3, v / 3).split(",").map(Number);
    return [x, y];
  };
  const big = Math.abs(d) > 16; // a sliver has no room for a mark
  return (
    <g data-testid={testId}>
      <polygon points={`${P(half, 0)} ${P(half, d)} ${P(0, 0)}`} fill={top} fillOpacity={0.45} stroke={top} />
      <polygon points={`${P(-half, 0)} ${P(-half, -d)} ${P(0, 0)}`} fill={bottom} fillOpacity={0.45} stroke={bottom} />
      {big && (
        <>
          <SignMark {...pt(mid(half, d))} sign={a >= 0 ? 1 : -1} color={top} testId={`${testId}-sign-top`} />
          <SignMark {...pt(mid(-half, -d))} sign={a >= 0 ? -1 : 1} color={bottom} testId={`${testId}-sign-bottom`} />
        </>
      )}
      <line
        x1={origin[0] - dir[0] * half}
        y1={origin[1] - dir[1] * half}
        x2={origin[0] + dir[0] * half}
        y2={origin[1] + dir[1] * half}
        stroke="#78716c"
        strokeWidth={1}
      />
    </g>
  );
}

const sg = (v: number, d = 2) => `${v < 0 ? "−" : "+"} ${Math.abs(v).toFixed(d)}`;
const num = (v: number, d = 2) => (v < 0 ? `(${v.toFixed(d)})` : v.toFixed(d));

// The verification written out with the numbers of the critical corner (force unit of the model and cm).
function CheckEquation({ data, sigmaAdm, unit }: { data: SectionCutData; sigmaAdm: number; unit: string }) {
  const { t } = useLanguage();
  const c = data.critical;
  const A = data.A * 1e4, // cm²
    Ix = data.Ix * 1e8, // cm⁴
    Iy = data.Iy * 1e8;
  const Mx = data.Mx * 100, // force unit·cm
    My = data.My * 100;
  const x = c.x * 100,
    y = c.y * 100; // cm
  const ratio = sigmaAdm > 0 ? Math.abs(c.sigma) / sigmaAdm : Infinity;
  const ok = ratio <= 1;
  return (
    <div
      className="rounded border border-stone-200 bg-stone-50 p-2 font-mono text-xs leading-relaxed dark:border-stone-700 dark:bg-stone-800"
      data-testid="cut-equation"
    >
      <div className="mb-1 font-sans font-bold text-stone-600 uppercase dark:text-stone-300">
        {t("f3d.cut.check")}
      </div>
      <div>σ = N/A + Mx·y/Ix + My·x/Iy ≤ σ adm</div>
      <div>
        σ = {num(data.N)}/{A.toFixed(1)} + {num(Mx)}·{num(y, 1)}/{Ix.toFixed(0)} + {num(My)}·{num(x, 1)}/
        {Iy.toFixed(0)}
      </div>
      <div data-testid="cut-equation-terms">
        σ = {c.sN.toFixed(2)} {sg(c.sMx)} {sg(c.sMy)} = {c.sigma.toFixed(2)} {unit}/cm²
      </div>
      <div data-testid="cut-equation-result" className={ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-600"}>
        |σ| = {Math.abs(c.sigma).toFixed(2)} {ok ? "≤" : ">"} σ adm = {sigmaAdm} {unit}/cm² → {ok ? "✓" : "✗"} (
        {(ratio * 100).toFixed(0)} %)
      </div>
      <div className="font-sans text-stone-500 dark:text-stone-400">
        N [{unit}], M [{unit}·cm], A [cm²], I [cm⁴], x, y [cm]
      </div>
    </div>
  );
}

export default function SectionCut({
  model,
  solved,
  stress,
  cut,
  onChange,
}: {
  model: FrameModel3D;
  solved: SolveOutput3D | null;
  stress: StressResult | null;
  cut: CutState;
  onChange: (c: CutState) => void;
}) {
  const { t } = useLanguage();
  const colors = useColors();
  const [viewPick, setView] = React.useState<CutView | "auto">("auto");
  const r = resolveCut(model, solved, cut);
  const withProfile = model.members.filter((m) => m.profile);
  if (!solved || !solved.result.stable || !r)
    return (
      <p className="p-3 text-sm text-stone-500 dark:text-stone-400" data-testid="section-cut">
        {t("f3d.cut.no_profile")}
      </p>
    );
  const data = cutAt(model, solved, r.e, r.station)!;
  const member = model.members[r.e];
  const p = data.profile;
  const view: CutView = viewPick === "auto" ? viewOfFace(data.rotated) : viewPick;

  // scale of the section drawing and of the stress diagrams
  const extX = data.rotated ? p.h : p.bf, // mm along x
    extY = data.rotated ? p.bf : p.h; // mm along y
  const wMm = view === "yx" ? extY : extX, // on the screen
    hMm = view === "yx" ? extX : extY;
  const s = 190 / Math.max(wMm, hMm);
  const hw = (wMm / 2) * s,
    hh = (hMm / 2) * s; // half extents in px
  const toPx = (x: number, y: number): [number, number] => {
    const [rr, uu] = toView(view, x, y);
    return [CX + rr * 1000 * s, CY - uu * 1000 * s];
  };
  // unit screen direction (y down) of +x and of +y
  const dirOf = (x: number, y: number): [number, number] => {
    const [rr, uu] = toView(view, x, y);
    return [rr, -uu];
  };
  // the end of the neutral axis that is lower on the screen: its label goes below it, clear of the corner values
  const low = (n: [[number, number], [number, number]]) => (toPx(...n[0])[1] >= toPx(...n[1])[1] ? n[0] : n[1]);
  const dX = dirOf(1, 0),
    dY = dirOf(0, 1);
  const maxContrib = Math.max(
    1e-9,
    ...data.corners.flatMap((c) => [Math.abs(c.sN), Math.abs(c.sMx), Math.abs(c.sMy)]),
  );
  const ps = 55 / maxContrib;
  const pos = colors.tension,
    neg = colors.compression;
  const col = (v: number) => (v >= 0 ? pos : neg);
  const ccorner = data.corners[0]; // (+x, +y)
  const outline = sectionOutline(p, data.rotated)
    .map(([x, y]) => {
      const [rr, uu] = toView(view, x, y);
      return `${CX + rr * s},${CY - uu * s}`;
    })
    .join(" ");
  // label of a corner: on the side of the screen where the corner is drawn
  const labelFor = (c: { x: number; y: number }): [number, number, "start" | "end"] => {
    const [rr, uu] = toView(view, c.x, c.y);
    return [rr > 0 ? hw + 8 : -hw - 8, uu > 0 ? -hh - 6 : hh + 14, rr > 0 ? "start" : "end"];
  };
  const stationsOf = solved.stations[r.e];
  const zVal = stationsOf[r.station].z;
  const peakT = stress?.[r.e] ? stress[r.e]!.max.z / r.L : 0;

  // the same controls, shown inside a figure while it is full screen (copy: no duplicated test ids)
  const controlRow = (cls: string, copy: boolean) => (
  <div className={`flex flex-wrap items-center gap-3 text-sm ${cls}`}>
      <label className="flex items-center gap-1">
        {t("f3d.cut.member")}
        <select
          aria-label={t(copy ? "f3d.cut.aria_member_fs" : "f3d.cut.aria_member")}
          className="rounded border border-stone-200 bg-white px-1 py-0.5 text-xs dark:border-stone-600 dark:bg-stone-800"
          value={member.id}
          onChange={(e) => onChange({ ...cut, member: e.target.value })}
        >
          {withProfile.map((m) => (
            <option key={m.id} value={m.id}>
              {m.id} ({m.profile})
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-1 items-center gap-2">
        <span className="font-mono text-xs whitespace-nowrap" data-testid={copy ? undefined : "cut-x"}>
          z = {zVal.toFixed(2)} / {r.L.toFixed(2)} m
        </span>
        <input
          type="range"
          aria-label={t(copy ? "f3d.cut.aria_pos_fs" : "f3d.cut.aria_pos")}
          className="min-w-32 flex-1"
          min={0}
          max={1}
          step={0.005}
          value={cut.t}
          onChange={(e) => onChange({ ...cut, t: parseFloat(e.target.value) })}
        />
      </label>
      <button
        type="button"
        className="rounded border border-stone-200 bg-stone-100 px-2 py-0.5 text-xs hover:bg-stone-200 dark:border-stone-600 dark:bg-stone-800 dark:hover:bg-stone-700"
        onClick={() => onChange({ ...cut, member: member.id, t: peakT })}
      >
        {t("f3d.cut.peak")}
      </button>
    </div>
  );
  const fsControls = controlRow("", true);

  return (
    <div className="space-y-2" data-testid="section-cut">
      {/* sticky: stays at the top of the scrolling area, so Z can be moved while looking at any figure below */}
      {controlRow(
        "sticky -top-2 z-20 -mx-3 -mt-1 border-b border-stone-200 bg-white px-3 py-2 dark:border-stone-700 dark:bg-stone-900",
        false,
      )}

      <FullscreenFigure testId="fs-cut-components" controls={fsControls}>
      <svg
        width="100%"
        viewBox={`0 0 ${W} ${H}`}
        style={{ background: colors.paper, maxWidth: W }}
        data-testid="section-cut-svg"
      >
        {/* σ from N: uniform */}
        <g data-testid="cut-diagram-N">
          <text x={CX - hw - 95} y={CY - hh - 14} fontSize={11} fill={colors.ink}>
            σ(N)
          </text>
          <rect
            x={Math.min(CX - hw - 70, CX - hw - 70 + ccorner.sN * ps)}
            y={CY - hh}
            width={Math.abs(ccorner.sN * ps)}
            height={2 * hh}
            fill={col(ccorner.sN)}
            fillOpacity={0.45}
            stroke={col(ccorner.sN)}
          />
          <line x1={CX - hw - 70} y1={CY - hh} x2={CX - hw - 70} y2={CY + hh} stroke="#78716c" />
          {Math.abs(ccorner.sN) > 1e-9 && (
            <SignMark
              x={CX - hw - 70 + (ccorner.sN * ps) / 2}
              y={CY}
              sign={ccorner.sN >= 0 ? 1 : -1}
              color={col(ccorner.sN)}
              testId="cut-diagram-N-sign"
            />
          )}
        </g>

        {/* section */}
        <polygon points={outline} fill="#e7e5e4" stroke={colors.ink} strokeWidth={1.5} />
        <line x1={CX - hw - 14} y1={CY} x2={CX + hw + 14} y2={CY} stroke="#a8a29e" strokeDasharray="4 3" />
        <line x1={CX} y1={CY - hh - 14} x2={CX} y2={CY + hh + 14} stroke="#a8a29e" strokeDasharray="4 3" />

        {/* neutral axis */}
        {data.neutral && (
          <g data-testid="cut-neutral">
            <line
              x1={toPx(...data.neutral[0])[0]}
              y1={toPx(...data.neutral[0])[1]}
              x2={toPx(...data.neutral[1])[0]}
              y2={toPx(...data.neutral[1])[1]}
              stroke="#ca8a04"
              strokeWidth={2}
              strokeDasharray="7 4"
            />
            <text
              x={toPx(...low(data.neutral))[0] + 6}
              y={toPx(...low(data.neutral))[1] + 14}
              fontSize={10}
              fill="#a16207"
            >
              {t("f3d.cut.neutral")}
            </text>
          </g>
        )}

        {/* axes in the chosen view; z comes out of the page towards the viewer (left-handed triad, z along the member) */}
        <g stroke={colors.dimensions} fill={colors.dimensions} fontSize={11} fontWeight={600}>
          {(
            [
              ["x", dX],
              ["y", dY],
            ] as const
          ).map(([name, d]) => {
            const len = (Math.abs(d[0]) > 0.5 ? hw : hh) + 40;
            const tip: [number, number] = [CX + d[0] * (len + 8), CY + d[1] * (len + 8)];
            const base: [number, number] = [CX + d[0] * len, CY + d[1] * len];
            const nrm: [number, number] = [-d[1], d[0]];
            return (
              <g key={name} data-axis={name}>
                <line x1={CX} y1={CY} x2={base[0]} y2={base[1]} />
                <polygon
                  points={`${tip[0]},${tip[1]} ${base[0] + nrm[0] * 3},${base[1] + nrm[1] * 3} ${base[0] - nrm[0] * 3},${base[1] - nrm[1] * 3}`}
                  stroke="none"
                />
                <text
                  x={tip[0] + d[0] * 6 + (d[0] < -0.5 ? -4 : 0) + (Math.abs(d[0]) < 0.5 ? 6 : 0)}
                  y={tip[1] + d[1] * 6 + (Math.abs(d[1]) < 0.5 ? -6 : 0)}
                  stroke="none"
                >
                  {name}
                </text>
              </g>
            );
          })}
          <circle cx={CX} cy={CY} r={5} fill="none" />
          <circle cx={CX} cy={CY} r={1.6} stroke="none" />
          <text x={CX - 16} y={CY + 16} stroke="none">
            z
          </text>
        </g>

        {/* corner totals */}
        {data.corners.map((c, i) => {
          const [lx, ly, anchor] = labelFor(c);
          const [px, py] = toPx(c.x, c.y);
          return (
            <g key={i}>
              <circle cx={px} cy={py} r={3} fill={Math.abs(c.sigma) < SIGMA_EPS ? colors.ink : col(c.sigma)} />
              <text
                data-testid={`cut-corner-${i}`}
                x={CX + lx}
                y={CY + ly}
                textAnchor={anchor}
                fontSize={12}
                fontFamily="monospace"
                fontWeight={700}
                fill={Math.abs(c.sigma) < SIGMA_EPS ? colors.ink : col(c.sigma)} // a 0.00 has no sign
                style={{ paintOrder: "stroke", stroke: "#fff", strokeWidth: 3 }}
              >
                {c.sigma >= SIGMA_EPS ? "+" : ""}
                {f1(c.sigma)}
              </text>
            </g>
          );
        })}

        {/* σ from Mx (varies along y) and from My (varies along x): the one whose axis is vertical on the
            screen is a vertical "Z" on the right, the other a horizontal "Z" below */}
        {(
          [
            { id: "Mx", dir: dY, a: ccorner.sMx },
            { id: "My", dir: dX, a: ccorner.sMy },
          ] as const
        ).map(({ id, dir, a }) => {
          const vertical = Math.abs(dir[0]) < 0.5;
          const origin: [number, number] = vertical ? [CX + hw + 100, CY] : [CX, CY + hh + 85];
          const half = vertical ? hh : hw;
          const perp: [number, number] = [-dir[1], dir[0]];
          const d = a * ps;
          const E: [number, number] = [origin[0] + dir[0] * half, origin[1] + dir[1] * half];
          const lbl: [number, number] = vertical
            ? [E[0] + perp[0] * d + (perp[0] * d >= 0 ? 4 : -4), E[1] + 4]
            : [E[0] + dir[0] * 6, E[1] + perp[1] * d + 4];
          const anchor = vertical ? (perp[0] * d >= 0 ? "start" : "end") : dir[0] > 0 ? "start" : "end";
          return (
            <g key={id}>
              <text
                x={vertical ? CX + hw + 78 : CX - dir[0] * hw}
                y={vertical ? CY - hh - 14 : CY + hh + 54}
                textAnchor={vertical || dir[0] < 0 ? "start" : "end"}
                fontSize={11}
                fill={colors.ink}
              >
                σ({id})
              </text>
              <Bowtie dir={dir} origin={origin} half={half} a={a} scale={ps} pos={pos} neg={neg} testId={`cut-diagram-${id}`} />
              <text x={lbl[0]} y={lbl[1]} fontSize={10} fontFamily="monospace" textAnchor={anchor} fill={col(a)}>
                {f1(a)}
              </text>
            </g>
          );
        })}
      </svg>
      </FullscreenFigure>

      <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
        <label className="flex items-center gap-1">
          {t("f3d.cut.view")}
          <select
            aria-label={t("f3d.cut.view")}
            data-testid="cut-view"
            className="rounded border border-stone-200 bg-white px-1 py-0.5 dark:border-stone-600 dark:bg-stone-800"
            value={viewPick}
            onChange={(e) => setView(e.target.value as CutView | "auto")}
          >
            <option value="auto">{t("f3d.cut.view_auto")}</option>
            <option value="yx">{t("f3d.cut.view_yx")}</option>
            <option value="xy">{t("f3d.cut.view_xy")}</option>
          </select>
        </label>
        <span>{t("f3d.cut.view_note")}</span>
      </div>

      <SectionResultant data={data} controls={fsControls} view={view} />

      <SectionPrism data={data} loads={sectionLoads(model, solved, r.e, r.station)} unit={model.unit} controls={fsControls} stations={solved.stations[r.e]} L={r.L} view={view} />

      <CheckEquation data={data} sigmaAdm={model.sigmaAdm} unit={model.unit} />

      <div className="grid gap-3 text-xs sm:grid-cols-2">
        <div>
          <h4 className="mb-1 font-bold uppercase text-stone-600 dark:text-stone-300">{t("f3d.cut.forces")}</h4>
          <table className="font-mono" data-testid="cut-forces">
            <tbody>
              {(
                [
                  ["N", data.N, model.unit],
                  ["Mx", data.Mx, `${model.unit}·m`],
                  ["My", data.My, `${model.unit}·m`],
                  ["T", data.T, `${model.unit}·m`],
                  ["Qx", data.Qx, model.unit],
                  ["Qy", data.Qy, model.unit],
                ] as [string, number, string][]
              ).map(([k, v, u]) => (
                <tr key={k}>
                  <td className="pr-3">{k}</td>
                  <td className="pr-2 text-right">{v.toFixed(2)}</td>
                  <td>{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h4 className="mb-1 font-bold uppercase text-stone-600 dark:text-stone-300">σ ({model.unit}/cm²)</h4>
          <table className="font-mono" data-testid="cut-corners">
            <thead>
              <tr className="text-stone-500">
                <th className="pr-2 text-left">{t("f3d.cut.corner")} (x, y)</th>
                <th className="px-1">N</th>
                <th className="px-1">Mx</th>
                <th className="px-1">My</th>
                <th className="px-1">Σ</th>
              </tr>
            </thead>
            <tbody>
              {data.corners.map((c, i) => (
                <tr key={i}>
                  <td className="pr-2">
                    ({c.x > 0 ? "+" : "−"}, {c.y > 0 ? "+" : "−"})
                  </td>
                  <td className="px-1 text-right">{f1(c.sN)}</td>
                  <td className="px-1 text-right">{f1(c.sMx)}</td>
                  <td className="px-1 text-right">{f1(c.sMy)}</td>
                  <td className="px-1 text-right font-bold">{f1(c.sigma)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
