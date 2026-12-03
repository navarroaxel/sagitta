# Testing (detail)

**lib project (node, pure math/logic):**

- `solver.test.ts` — the 33-check acceptance suite (non-negotiable):
    1. Simply supported beam — UDL reactions, mid-span M, end-shear values
    2. Cantilever — point load reactions, support moment, constant shear
    3. Cantilever — UDL reactions and moment
    4. Moment release (hinge) — M = 0 at the released end
    5. Compound two-bay portal — global equilibrium (ΣFx, ΣFy, ΣM), hinge condition, local member equilibrium, and three expected reaction values
- `diagram.test.ts`, `geometry.test.ts`, `loadProjection.test.ts`, `results.test.ts` — diagram/geometry/load-placement/results helpers.
- `checks.test.ts` — σ at a station, lightest passing profile, and the three kg presets end to end (reactions as in the SVGs, cable d / elongation, sizes of the bars and beams, the failing checks); `ChecksPanel.test.tsx` (components) — the panel and the Section / σ adm editor controls.

**components project (jsdom, React render):** `FrameCanvas.test.tsx`, `ValueLabel.test.tsx`, `ReactionsLayer.test.tsx` (the last guards reaction-arrow direction for both signs of the reaction).

- `conventions.test.ts` — `diagramSigns` returns the expected `{sideSign, dispSign}` for both conventions × N/Q/M.
- `sectionCut.test.ts`, `sectionLoads.test.ts`, `resultantDiagram.test.ts` — the cut's σ field (`stressAt`, `sectionRects`, `memberStressField`: equals the cut's field at its own z, varies along the member, same maximum as the stress check), the loads in the section's axes (free body only), and the resultant diagram's geometry (σ max / σ min where the parallels meet the baseline, σ = 0 on the E.N., baseline ⟂ E.N.).
- Components: `SectionCut.test.tsx` (figures, loads on the prism, σ along z on the prism's sides and the plate moving with the slider, legend width, full screen + the Z slider inside it), `Frame3DPage.test.tsx` (collapsible editor panel, full screen on the frame canvas).

Total 1159 checks (`npm test`). (`DefinicionesPage.test.tsx` can time out at 5 s in the full parallel run, also on `main`; it passes on its own.) Component tests render with `@testing-library/react`; remember to add a test there when adding a canvas layer or fixing a rendering bug.
