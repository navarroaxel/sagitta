import { criticalCut, peakLocation } from "../peakLocation";
import { PRESETS_3D } from "../presets3d";
import { solveModel3D } from "../solve3d";
import { computeStress } from "../stress3d";

const where = (key: string) => {
  const model = PRESETS_3D.find((p) => p.key === key)!.model;
  const solved = solveModel3D(model)!;
  return peakLocation(model, solved, computeStress(model, solved))!;
};

describe("peakLocation", () => {
  test("#1 (6 m T-frame): the column's σ max is at the fixed support A", () => {
    const p = where("t_frame");
    expect(p.member).toBe("M1");
    expect(p.where).toEqual({ kind: "node", node: "A", support: "fixed" });
  });

  test("#5 (400 kg/m): σ max is INSIDE the column, 1.31 m above the support — not at any node", () => {
    const p = where("frame_overhang");
    expect(p.member).toBe("M1");
    expect(p.where.kind).toBe("inside");
    if (p.where.kind === "inside") {
      expect(p.where.node).toBe("A");
      expect(p.where.dist).toBeCloseTo(1.31, 1);
    }
  });

  test("#5 is the only preset whose σ max is inside a bar (the others peak at a node, or along a constant stretch)", () => {
    const inside = PRESETS_3D.filter((p) => where(p.key).where.kind === "inside").map((p) => p.key);
    expect(inside).toEqual(["frame_overhang"]);
  });

  test("#3: the critical bar is the beam M3 and its σ max is at the joint B — a node, but not the support", () => {
    const p = where("t_frame_qy");
    expect(p.member).toBe("M3");
    expect(p.where).toEqual({ kind: "node", node: "B", support: "free" });
  });

  test("#7 (eccentric tension): σ is the same all along the bar", () => {
    expect(where("eccentric_tension").where.kind).toBe("constant");
  });
});

describe("criticalCut", () => {
  test("every preset: the cut lands on the member of the largest ratio, at the z of its largest |σ|", () => {
    PRESETS_3D.forEach(({ model }) => {
      const solved = solveModel3D(model)!;
      if (!solved.result.stable) return;
      const stress = computeStress(model, solved);
      const c = criticalCut(solved, stress, model)!;
      const peak = peakLocation(model, solved, stress)!;
      expect(c.member).toBe(peak.member);
      const e = model.members.findIndex((m) => m.id === c.member);
      const L = solved.result.geo[e].L;
      expect(c.t).toBeGreaterThanOrEqual(0);
      expect(c.t).toBeLessThanOrEqual(1 + 1e-9);
      expect(c.t * L).toBeCloseTo(stress[e]!.max.z, 9);
    });
  });

  test("#11: the critical section is the base of the column (z = 5 of 5 m, the course's z runs downwards)", () => {
    const model = PRESETS_3D.find((p) => p.key === "column_q_p")!.model;
    const solved = solveModel3D(model)!;
    const c = criticalCut(solved, computeStress(model, solved), model)!;
    expect(c.member).toBe("M1");
    expect(c.t).toBeCloseTo(1, 6);
  });

  test("a model with no profiles has no critical cut", () => {
    const m = PRESETS_3D[0].model;
    const bare = { ...m, members: m.members.map((x) => ({ ...x, profile: undefined })) };
    const solved = solveModel3D(bare)!;
    expect(criticalCut(solved, computeStress(bare, solved), bare)).toBeNull();
  });
});
