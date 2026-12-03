// Automatic choice of the profile's face (face 1 / face 2) of a member, as the professor does it:
// work with the moments in the course's LOCAL triad (never the global ones) and put the larger
// moment against the strong axis:
//   |Mx| > |My|  →  face 1 (unrotated: the strong axis is x)
//   |My| > |Mx|  →  face 2 (rotated: the strong axis is y)
// and, as the guide /corte-de-seccion says (step 3), keep the face with the lower |σ|max. Pure,
// presentation-side: it only sets `rotated`, the solver's arithmetic is untouched.
import { FrameModel3D } from "./types3d";
import { SolveOutput3D, solveModel3D } from "./solve3d";
import { memberStress } from "./stress3d";

export interface FaceChoice {
  rotated: boolean; // the chosen face (false = face 1, true = face 2)
  rule: 1 | 2 | "tie"; // what the |Mx| vs |My| rule says
  mxAbs: number; // max |Mx| along the member (local triad)
  myAbs: number; // max |My|
  at: { mx: number; my: number }; // z of each maximum
  sigma1: number; // |σ|max with face 1, kN/cm²
  sigma2: number; // |σ|max with face 2
  agree: boolean; // the rule and the σ criterion choose the same face
}

const TIE = 1e-9;

// |σ|max of member e if it had the given face, with the forces of `solved` as they are (only that member is evaluated)
function sigmaWithFace(model: FrameModel3D, solved: SolveOutput3D, e: number, rotated: boolean): number {
  const r = memberStress(model, { ...model.members[e], rotated }, solved.stations[e]);
  return r ? Math.abs(r.max.sigma) : NaN;
}

// null: the member has no profile (nothing to orient)
export function chooseFace(model: FrameModel3D, solved: SolveOutput3D, e: number): FaceChoice | null {
  const member = model.members[e];
  const st = solved.stations[e];
  if (!member?.profile || !st) return null;
  const sigma1 = sigmaWithFace(model, solved, e, false);
  const sigma2 = sigmaWithFace(model, solved, e, true);
  if (Number.isNaN(sigma1) || Number.isNaN(sigma2)) return null; // unknown profile

  let mxAbs = 0,
    myAbs = 0;
  const at = { mx: 0, my: 0 };
  for (const s of st) {
    if (Math.abs(s.Mx) > mxAbs) {
      mxAbs = Math.abs(s.Mx);
      at.mx = s.z;
    }
    if (Math.abs(s.My) > myAbs) {
      myAbs = Math.abs(s.My);
      at.my = s.z;
    }
  }
  const scale = Math.max(mxAbs, myAbs, 1e-12);
  const rule: FaceChoice["rule"] =
    Math.abs(mxAbs - myAbs) <= TIE * scale ? "tie" : mxAbs > myAbs ? 1 : 2;

  // the lower |σ|max wins; a tie falls back on the rule, and a tie of the rule on face 1
  const sScale = Math.max(sigma1, sigma2, 1e-12);
  let rotated: boolean;
  if (Math.abs(sigma1 - sigma2) > TIE * sScale) rotated = sigma2 < sigma1;
  else rotated = rule === 2;

  const ruleRotated = rule === 2;
  const agree = rule === "tie" || ruleRotated === rotated;
  return { rotated, rule, mxAbs, myAbs, at, sigma1, sigma2, agree };
}

export interface ResolvedFaces {
  model: FrameModel3D; // the model with `rotated` fixed on every `auto` member
  solved: SolveOutput3D | null;
  choices: (FaceChoice | null)[]; // per member; null when it is not auto or has no profile
  converged: boolean;
  iterations: number;
}

// At most this many SOLVES (the first one included): a frame whose face keeps flipping stops here.
export const MAX_SOLVES = 3;

type Chooser = (model: FrameModel3D, solved: SolveOutput3D, e: number) => FaceChoice | null;

// Solve the model choosing the face of every `auto` member. In a statically indeterminate frame the
// stiffness (and so the forces) depends on the face, so it re-solves until no face changes, in at most
// MAX_SOLVES solves. If it does not settle, the returned model and solution are the last ones solved,
// consistent with each other, with `converged: false`. `choose` is a parameter so the cap can be tested
// with a chooser that never settles.
export function resolveWith(model: FrameModel3D, choose: Chooser): ResolvedFaces {
  const isAuto = (i: number) => model.members[i].face === "auto" && !!model.members[i].profile;
  if (!model.members.some((_, i) => isAuto(i)))
    return { model, solved: solveModel3D(model), choices: model.members.map(() => null), converged: true, iterations: 1 };

  let work: FrameModel3D = {
    ...model,
    members: model.members.map((m, i) => (isAuto(i) ? { ...m, rotated: false } : m)),
  };
  let solved = solveModel3D(work);
  let iterations = 1;
  let converged = !solved; // a malformed model: nothing to iterate on
  while (solved && !converged) {
    const s = solved;
    const picks = work.members.map((m, i) => (isAuto(i) && s.result.stable ? choose(work, s, i) : null));
    const changed = picks.some((c, i) => c !== null && c.rotated !== !!work.members[i].rotated);
    if (!changed) {
      converged = true;
    } else if (iterations >= MAX_SOLVES) {
      break; // the last solve stays as it is: the model below is the one it was solved with
    } else {
      work = {
        ...work,
        members: work.members.map((m, i) => (picks[i] && isAuto(i) ? { ...m, rotated: picks[i]!.rotated } : m)),
      };
      solved = solveModel3D(work);
      iterations++;
    }
  }
  const choices = work.members.map((_, i) =>
    isAuto(i) && solved && solved.result.stable ? choose(work, solved, i) : null,
  );
  return { model: work, solved, choices, converged, iterations };
}

export const resolveFaces = (model: FrameModel3D): ResolvedFaces => resolveWith(model, chooseFace);
