import { PRESETS_3D } from "../presets3d";
import { solveModel3D } from "../solve3d";
import { MAX_SOLVES, chooseFace, resolveFaces, resolveWith } from "../autoFace";
import { computeStress } from "../stress3d";
import type { FrameModel3D } from "../types3d";

const preset = (key: string) => PRESETS_3D.find((p) => p.key === key)!.model;
const faceOf = (m: FrameModel3D, e = 0) => chooseFace(m, solveModel3D(m)!, e)!;
const allAuto = (m: FrameModel3D): FrameModel3D => ({
  ...m,
  members: m.members.map((x) => ({ ...x, face: "auto" as const })),
});

describe("chooseFace", () => {
  test("exam column (#11, column_q_p): |Mx| = 37.5 > |My| = 10 in the LOCAL triad → face 1", () => {
    const c = faceOf(preset("column_q_p"));
    expect(c.rotated).toBe(false);
    expect(c.rule).toBe(1);
    expect(c.mxAbs).toBeCloseTo(37.5, 6);
    expect(c.myAbs).toBeCloseTo(10, 6);
    expect(c.sigma1).toBeCloseTo(11.58, 2);
    // the 12.55 of the preset comment is for an IPB 240; this IPB 200 turned gives 20.50
    expect(c.sigma2).toBeCloseTo(20.5, 1);
    expect(c.agree).toBe(true);
  });

  test("t_frame_kg (#2) column: face 2, 1 924 on face 1 and 1 209 on face 2 (the guide's example)", () => {
    const c = faceOf(preset("t_frame_kg"));
    expect(c.rotated).toBe(true);
    expect(c.rule).toBe(2);
    expect(c.sigma1).toBeCloseTo(1924, -1);
    expect(c.sigma2).toBeCloseTo(1209, -1);
  });

  test("a member without a profile gives null", () => {
    const m = preset("column_q_p");
    const bare: FrameModel3D = { ...m, members: m.members.map((x) => ({ ...x, profile: undefined })) };
    expect(chooseFace(bare, solveModel3D(bare)!, 0)).toBeNull();
  });

  test("a tie of |Mx| and |My| is reported as \"tie\" and the σ criterion decides", () => {
    // a cantilever column loaded at the tip with the same force along both axes
    const m: FrameModel3D = {
      ...preset("column_q_p"),
      loads: [{ id: "L1", type: "nodal", node: "B", fx: 5, fy: 5, fz: 0, mx: 0, my: 0, mz: 0 }],
    };
    const c = faceOf(m);
    expect(c.rule).toBe("tie");
    expect(c.agree).toBe(true);
    expect(c.sigma1).toBeLessThan(c.sigma2); // unrotated: more section modulus on the bending that matters
    expect(c.rotated).toBe(false);
  });

  test("every preset member: the automatic face is the rule's, and the lower σ one when they differ", () => {
    PRESETS_3D.forEach(({ model }) => {
      const s = solveModel3D(model);
      if (!s || !s.result.stable) return;
      model.members.forEach((m, e) => {
        if (!m.profile) return;
        const c = chooseFace(model, s, e)!;
        expect(c.rotated).toBe(c.sigma2 < c.sigma1);
        const hand = computeStress(model, s)[e]!;
        // the stress with the chosen face is never worse than with the hand-set one
        expect(Math.min(c.sigma1, c.sigma2)).toBeLessThanOrEqual(Math.abs(hand.max.sigma) + 1e-9);
      });
    });
  });

  test("presets: the automatic face equals the hand-set one, except two members whose hand choice is ours", () => {
    // frame_overhang M2 (IPB 140 beam, only My = 100 → face 2 by the rule; set unrotated at hand, like the
    // rest of that exercise) and column_overhang M2 (the upper half of a column that shares ONE section with
    // M1, set rotated for both; each bar alone has only Mx there → face 1). Not from the professor's sheets.
    const known = new Set(["frame_overhang:M2", "column_overhang:M2"]);
    PRESETS_3D.forEach(({ key, model }) => {
      const s = solveModel3D(model);
      if (!s || !s.result.stable) return;
      model.members.forEach((m, e) => {
        if (!m.profile) return;
        const c = chooseFace(model, s, e)!;
        if (known.has(`${key}:${m.id}`)) expect(c.rotated).not.toBe(!!m.rotated);
        else expect(c.rotated).toBe(!!m.rotated);
      });
    });
  });
});

describe("resolveFaces", () => {
  test("a model with no auto member is solved once and returned as it is", () => {
    const m = preset("column_q_p");
    const r = resolveFaces(m);
    expect(r.model).toBe(m);
    expect(r.iterations).toBe(1);
    expect(r.converged).toBe(true);
    expect(r.choices.every((c) => c === null)).toBe(true);
  });

  test("every preset with all members on auto converges in at most 3 solves, to the face chosen from its own solution", () => {
    PRESETS_3D.forEach(({ model }) => {
      const r = resolveFaces(allAuto(model));
      expect(r.converged).toBe(true);
      expect(r.iterations).toBeLessThanOrEqual(3);
      r.choices.forEach((c, e) => {
        if (c) expect(c.rotated).toBe(!!r.model.members[e].rotated);
      });
    });
  });

  test("when the face already is the unrotated one nothing changes: one solve", () => {
    const r = resolveFaces(allAuto(preset("column_q_p")));
    expect(r.iterations).toBe(1);
    expect(r.model.members[0].rotated).toBe(false);
    expect(r.model.members[0].face).toBe("auto");
  });

  test("it sets `rotated` where the rule says (t_frame_kg: column face 2, beams face 1)", () => {
    const r = resolveFaces(allAuto(preset("t_frame_kg")));
    expect(r.model.members.map((x) => !!x.rotated)).toEqual([true, false, false]);
    // and the forces come from the solution with that face
    const direct = solveModel3D(r.model)!;
    expect(r.solved!.stations[0][0].Mx).toBeCloseTo(direct.stations[0][0].Mx, 9);
  });

  test("a frame whose face never settles stops at MAX_SOLVES solves, with the model and the solution of the last solve", () => {
    // a chooser that always asks for the opposite of the face the member has
    const flip = (m: FrameModel3D, s: ReturnType<typeof solveModel3D> & object, e: number) => {
      const c = chooseFace(m, s, e)!;
      return { ...c, rotated: !m.members[e].rotated };
    };
    const r = resolveWith(allAuto(preset("t_frame_kg")), flip);
    expect(r.converged).toBe(false);
    expect(r.iterations).toBe(MAX_SOLVES);
    // consistent: the returned solution is the solve of the returned model
    const direct = solveModel3D(r.model)!;
    expect(r.solved!.stations[0][0].Mx).toBeCloseTo(direct.stations[0][0].Mx, 9);
  });

  test("it never solves more than MAX_SOLVES times, whatever the chooser does", () => {
    PRESETS_3D.forEach(({ model }) => {
      expect(resolveFaces(allAuto(model)).iterations).toBeLessThanOrEqual(MAX_SOLVES);
    });
  });

  test("a malformed model does not throw", () => {
    const m = allAuto(preset("column_q_p"));
    const bad: FrameModel3D = { ...m, members: [{ ...m.members[0], n2: "nope" }] };
    const r = resolveFaces(bad);
    expect(r.solved).toBeNull();
  });
});
