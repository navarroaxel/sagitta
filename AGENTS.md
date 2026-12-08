<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project: Frame Diagram Simulator

A Next.js 16 + React 19 client-side app that renders structural internal force diagrams (N/Q/M) for 2D frames using the direct stiffness method.

## Commands

```bash
npm install     # required: installs jsdom + testing-library for the component tests
npm run dev     # dev server on localhost:3000
npm test        # full Vitest suite (1164 checks, 2 projects — must stay green)
npm run build   # production build (must stay clean)
npm run lint    # ESLint
npx tsc --noEmit  # TypeScript check
```

`npm test` runs two Vitest projects (see `vitest.config.mts`): **lib** (node env, pure math/logic in `src/lib/__tests__/*.test.ts`) and **components** (jsdom env, React render tests in `src/components/__tests__/*.test.tsx`). The component project needs `jsdom` + `@testing-library/*`, which are in `devDependencies` — run `npm install` first or `npm test` fails to start. The `test` script sets `NODE_OPTIONS=--no-experimental-webstorage` because Node's own built-in `localStorage` global otherwise shadows jsdom's implementation.

## Critical rules

### Solver and sampling — do not touch the math

`src/lib/solver.ts` and `src/lib/sampling.ts` are verified implementations. Add TypeScript type annotations only. Any change to an arithmetic expression will break the 33-test suite. If a test fails after editing these files, revert immediately.

### Test suite is non-negotiable

`src/lib/__tests__/solver.test.ts` must pass at all times (`npm test`). Never skip or modify a failing test — fix the implementation instead.

### Sign conventions

Internal (sampling) signs are fixed — never flip them:

- N > 0 = tension (teal), N < 0 = compression (red)
- Positive (sagging) M is on the tension-fibre side (below a horizontal beam)

How diagrams are *drawn and labelled* is selected by the **sign-convention setting** (`prefs.signConvention`: `argentina` default / `international`) via `src/lib/conventions.ts` (`diagramSigns` → per-diagram `{ sideSign, dispSign }`), applied in `FrameCanvas` / `DiagramLayer` / `ResultsPanel`. `sideSign` picks the drawn side; `dispSign` flips only the displayed number. `buildMemberDiagram` uses a **canonical, node-order-independent normal for N and Q** (so negatives land left of columns / above beams regardless of how the member was defined), and the **raw i→j normal for M** so the moment stays on the tension fibre and continuous across beam–column joints. This is presentation only — never touch `solver.ts` / `sampling.ts`.

## Architecture notes

- **No server state.** Everything is client-side; pages are statically prerendered (no API routes). The simulator page `frame2d/page.tsx` is `'use client'`; all computation happens in `useMemo`. There are also two guide pages: `/learn` (`src/app/learn/page.tsx`, Tangent Method) and `/esfuerzos-caracteristicos` (`src/app/esfuerzos-caracteristicos/page.tsx`, internal-forces guide, bilingual).
- **Solver pipeline:** `FrameModel` (id-based) → `solve.ts` adapter → `SolverModel` (index-based) → `solveFrame` → `sampleMember` per member → `buildMemberDiagram` → SVG polygons.
- **Canvas is modular.** `FrameCanvas.tsx` composes per-concern layers in `src/components/canvas/` (`DiagramLayer`, `GridLayer`, `LoadsLayer`, `ReactionsLayer`, `SupportSymbol`, `ValueLabel`), with shared colors/consts in `constants.ts` and arrow primitives in `loads.tsx`. Don't reintroduce the old "god component" — add new visuals as a layer.
- **Results are derived, not stored.** `ResultsPanel.tsx` + `src/lib/results.ts` compute member-force peaks (`peak`), the equilibrium residual check (`equilibrium`, ✓/✗ via `EQ_TOL`), reactions, and nodal displacements straight from the `SolveOutput`. The editor's **results** tab surfaces them.
- **World coords:** y-up, metres. SVG coords: y-down. The transform in `geometry.ts` handles the flip via `toSY(y) = oy − y·k`. The canvas supports zoom/pan.
- **Reaction/load arrows:** drawn with the tip AT the node and the shaft trailing opposite the force. For the vertical reaction the arrowhead base offset and the shaft must share the same `sign` (`ReactionsLayer.tsx`) — a mismatch flips the head for one sign.
- **i18n + theme.** All user-facing strings go through `LanguageContext.tsx` (`t(key)`, EN/ES); adding a string means adding the key to BOTH `EN` and `ES` (the `EN` object's keys define the `TranslationKey` union). Dark mode via `ThemeToggle.tsx`.
- **Diagram scale:** `scale = (0.17 · diagLen_px · userSlider) / globalMax`. Three independent sliders (N, Q, M), default 1.
- **Shear jump:** produced automatically by the `d ± 1e-6` station pair in `sampleMember`. No special rendering code needed.
- **Zero-crossing insertion** (`withZeros` in `diagram.ts`) is required so the two-tone N fill splits cleanly at sign changes.
- **Math variables in the guides: `{y}`.** Wrap a Latin variable in a translated string / `<Eq>` in braces (`σ = {M}·{y}/{J}_x`) so `Sub`/`SvgSub` render it as a serif italic; Greek letters and units are never marked, a conjunction never goes in braces, and an `aria-label` goes through `plain()`. `MathItalic.test.tsx` fails on a raw `{`/`}`. Several equations in one `<Eq>`: separate with 4+ spaces or `\n`. Full rules: `docs/guides-math-variables.md`.

## Where things are

Detail for each area (rules, conventions, test pins) lives in `docs/` — **read the relevant file before editing that area**.

- **2D simulator:** `src/lib/{solver,sampling,solve,diagram,geometry,conventions,results,checks,presets}.ts`, `src/components/{FrameCanvas,ModelEditor,ResultsPanel,ChecksPanel}.tsx`, `src/components/canvas/*`, page `src/app/frame2d/page.tsx` → `docs/key-files.md` (rows for each).
- **3D simulator (`/frame3d`):** `solver3d.ts`, `sampling3d.ts`, `solve3d.ts`, `localFrame.ts`, `stress3d.ts`, `autoFace.ts`, `sectionCut.ts`, `presets3d.ts`, `share3d.ts`, `components/{Frame3DCanvas,Model3DEditor,Results3DPanel,SectionCut*}.tsx` → `docs/key-files.md`; the section-cut axes rule is in `docs/section-cut.md`.
- **Guides and quizzes** (`/learn`, `/axil`, `/flexion`, `/torsion`, `/flecha`, `/pandeo`, `/superficies-planas`, `/estado-de-tension`, `/definiciones`, `/resumen`, quizzes…): static bilingual pages, keys per page prefix (`axl.*`, `flx.*`, …); the page list is `src/lib/navGroups.ts` (a new page goes in its group). Per-page notes → `docs/key-files.md`.
- **Toolbars (both simulators):** `src/components/toolbar/{Popover,ToolbarButtons}.tsx` (View / Scale / Export menus whose panels stay mounted but `hidden`, undo/redo buttons + Ctrl+Z / Ctrl+Shift+Z, share button), `src/lib/useUndoable.ts` + `editKey.ts` (the model's history: `set(v, key)` coalesces a drag or a typing burst into one step, `reset` is for loading a link / saved work and keeps no history; values keep their identity, which the 3D preset select relies on), `src/lib/exportSvg.ts`.
- **Casio programs page (`/casio-structural-programs`, listed under Tools on the home page):** `src/app/casio-structural-programs/{page,layout}.tsx`, keys `cas.*`, photos in `public/casio/` (from the `casio-structural-programs` repo's `docs/img/`).
- **i18n / theme / prefs:** `src/contexts/{LanguageContext,PrefsContext}.tsx`, `ThemeToggle.tsx`.
- **Tests:** `vitest.config.mts`, two projects (lib = node, components = jsdom) → `docs/testing.md`.

## 3D presets: numbering (do not "fix" this)

The `#N` in each preset's label (`f3d.example.*` in `LanguageContext.tsx`) is its position in `PRESETS_3D` and is **permanent** — people say "preset #3". Never reorder or renumber: a new preset goes at the END (#11, #12…; #9 is the 5 m column of `examples/column-3d-fixed-kg.svg`, whose section IPB 260 is a choice: the exercise gives none; #11 is the 5 m column of `examples/column-3d-fixed-kn-q-p.svg` (q = 3 kN/m along +X, P = 2 kN along +Y, kN; the section IPB 200 unrotated is a choice, the lightest IPB that passes at σ adm 14 kN/cm², σ max 11.58); #10 is the 6 m column with a 0.5 m cantilever of `examples/column-3d-fixed-overhang.svg`: the cantilever is an IPN 200 and **P = 299 kg is the largest whole kilogram it carries** at σ adm 1400 kg/cm² — P_1 = 20P at the tip, 1000P/W_x ≤ 1400 with W_x = 214 cm³ → P ≤ 299.6 — and the column section, IPB 240 rotated, is a choice, since the figure gives none), a removed one leaves a gap. Labels carry the number, the kind of frame and the support, **not the loads** (they change, and are long); only a property that makes the preset special is added (#5: "σ max inside the bar"). The select shows which preset is loaded (found by identity with `PRESETS_3D[i].model`), and goes back to its placeholder as soon as the model is edited.

## Section-cut conventions

The cut's plane figures, prism and guide share one axes rule (`CutView`, `viewOfFace`, `toView` / `fromView` in `sectionCut.ts`: face 1 → x left, y up; face 2 → y right, x up; confirmed). Other rules there: axis names mark the positive end, σ below `SIGMA_EPS` is zero, test queries need `svg:not(.fs-icon)`. Read `docs/section-cut.md` before touching any cut figure.

## Out of scope (v1)

Dynamic/modal analysis, second-order effects, member self-weight in general (only the opt-in `Member.selfWeight` of the checks panel exists, see above), 3D hinges/releases, 3D drag-to-move (the 3D solver + `/frame3d` page exist and are tested in `solver3d.test.ts`, `frame3d.test.ts`, `Frame3DCanvas.test.tsx`), inclined supports, temperature loads, member-internal concentrated moments. Leave hook slots but do not build.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
