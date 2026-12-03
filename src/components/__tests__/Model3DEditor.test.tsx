import { render as rtlRender, screen, fireEvent } from "@testing-library/react";
import type { ReactElement } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { useState } from "react";
import Model3DEditor from "../Model3DEditor";
import Results3DPanel from "../Results3DPanel";
import { solveModel3D } from "@/lib/solve3d";
import { computeStress } from "@/lib/stress3d";
import { PRESETS_3D } from "@/lib/presets3d";
import type { FrameModel3D } from "@/lib/types3d";

const base = PRESETS_3D[0].model;
const render = (ui: ReactElement) => rtlRender(<LanguageProvider>{ui}</LanguageProvider>);

function Harness({ onModel }: { onModel: (m: FrameModel3D) => void }) {
  const [model, setModel] = useState(base);
  const solved = solveModel3D(model);
  return (
    <Model3DEditor
      model={model}
      onChange={(m) => {
        setModel(m);
        onModel(m);
      }}
      solved={solved}
      stress={solved ? computeStress(model, solved) : null}
    />
  );
}

describe("Model3DEditor", () => {
  test("choosing a profile and rotating it updates the member", () => {
    let last = base;
    render(<Harness onModel={(m) => (last = m)} />);
    fireEvent.click(screen.getByText("members"));
    fireEvent.change(screen.getByLabelText("M1 profile"), { target: { value: "IPN 300" } });
    expect(last.members[0].profile).toBe("IPN 300");
    expect(last.members[0].rotated).toBe(true); // the preset's column is already rotated
    fireEvent.change(screen.getByLabelText("M1 face"), { target: { value: "1" } });
    expect(last.members[0].rotated).toBe(false);
    fireEvent.change(screen.getByLabelText("M1 face"), { target: { value: "2" } });
    expect(last.members[0].rotated).toBe(true);
    fireEvent.change(screen.getByLabelText("M1 face"), { target: { value: "auto" } });
    expect(last.members[0].face).toBe("auto");
    fireEvent.change(screen.getByLabelText("M1 profile"), { target: { value: "" } });
    expect(last.members[0].profile).toBeUndefined();
  });

  test("face is disabled without a profile", () => {
    const m: FrameModel3D = {
      ...base,
      members: base.members.map((x) => ({ ...x, profile: undefined })),
    };
    render(<Model3DEditor model={m} onChange={() => {}} solved={solveModel3D(m)} />);
    fireEvent.click(screen.getByText("members"));
    expect((screen.getByLabelText("M1 face") as HTMLSelectElement).disabled).toBe(true);
  });

  test("the face select has Auto / Face 1 / Face 2, and a member given its first profile starts in Auto", () => {
    let last = base;
    const bare: FrameModel3D = { ...base, members: base.members.map((x) => ({ ...x, profile: undefined, rotated: undefined })) };
    function H() {
      const [model, setModel] = useState(bare);
      return <Model3DEditor model={model} onChange={(m) => { setModel(m); last = m; }} solved={solveModel3D(model)} />;
    }
    render(<H />);
    fireEvent.click(screen.getByText("members"));
    const sel = () => screen.getByLabelText("M1 face") as HTMLSelectElement;
    expect(Array.from(sel().options).map((o) => o.value)).toEqual(["auto", "1", "2"]);
    fireEvent.change(screen.getByLabelText("M1 profile"), { target: { value: "IPB 200" } });
    expect(last.members[0].face).toBe("auto");
    expect(sel().value).toBe("auto");
  });

  test("changing the profile of a member that already has one keeps its face mode (only the first profile starts in Auto)", () => {
    let last = base;
    // a member with a profile and no explicit face, as most presets have (rotated omitted)
    const m0: FrameModel3D = { ...base, members: base.members.map((x) => ({ ...x, profile: "IPB 140", rotated: undefined })) };
    function H() {
      const [model, setModel] = useState(m0);
      return <Model3DEditor model={model} onChange={(m) => { setModel(m); last = m; }} solved={solveModel3D(model)} />;
    }
    render(<H />);
    fireEvent.click(screen.getByText("members"));
    expect((screen.getByLabelText("M1 face") as HTMLSelectElement).value).toBe("1"); // face 1, not Auto
    fireEvent.change(screen.getByLabelText("M1 profile"), { target: { value: "IPB 160" } });
    expect(last.members[0].profile).toBe("IPB 160");
    expect(last.members[0].face).toBeUndefined();
    expect((screen.getByLabelText("M1 face") as HTMLSelectElement).value).toBe("1");
  });

  test("the results tab writes the face of each auto member, in amber when the rule and σ disagree", () => {
    const m = base;
    const solved = solveModel3D(m)!;
    const choice = { rotated: false, rule: 1 as const, mxAbs: 37.5, myAbs: 10, at: { mx: 5, my: 5 }, sigma1: 11.58, sigma2: 20.5, agree: true };
    const faces = m.members.map((_, i) => (i === 0 ? choice : null));
    const { rerender } = render(<Results3DPanel model={m} solved={solved} stress={computeStress(m, solved)} faces={faces} />);
    const line = screen.getByTestId("face-line-M1");
    expect(line.textContent).toContain("M1: Face 1");
    expect(line.textContent).toContain("37.50");
    expect(line.className).not.toContain("amber");
    rerender(
      <LanguageProvider>
        <Results3DPanel model={m} solved={solved} stress={computeStress(m, solved)} faces={faces.map((c) => (c ? { ...c, agree: false } : c))} />
      </LanguageProvider>,
    );
    expect(screen.getByTestId("face-line-M1").className).toContain("amber");
  });

  test("σ adm is editable from the material tab", () => {
    let last = base;
    render(<Harness onModel={(m) => (last = m)} />);
    fireEvent.click(screen.getByText("material"));
    fireEvent.change(screen.getByLabelText("sigma adm"), { target: { value: "16" } });
    expect(last.sigmaAdm).toBe(16);
  });
});

describe("Results3DPanel stress table", () => {
  test("lists every member with σ max, ratio and ✓/✗", () => {
    const solved = solveModel3D(base)!;
    render(<Results3DPanel model={base} solved={solved} stress={computeStress(base, solved)} />);
    base.members.forEach((m) => expect(screen.getByTestId(`stress-row-${m.id}`)).toBeTruthy());
    expect(screen.getByTestId("stress-row-M1").textContent).toContain("IPB 260");
    expect(screen.getByTestId("stress-row-M1").textContent).toContain("✓");
  });

  test("a failing member shows ✗ and the hint appears when no member has a profile", () => {
    const weak: FrameModel3D = {
      ...base,
      members: base.members.map((m) => ({ ...m, profile: m.id === "M1" ? "IPN 80" : m.profile })),
    };
    const s = solveModel3D(weak)!;
    const { unmount } = render(
      <Results3DPanel model={weak} solved={s} stress={computeStress(weak, s)} />,
    );
    expect(screen.getByTestId("stress-row-M1").textContent).toContain("✗");
    unmount();

    const none: FrameModel3D = { ...base, members: base.members.map((m) => ({ ...m, profile: undefined })) };
    const s2 = solveModel3D(none)!;
    render(<Results3DPanel model={none} solved={s2} stress={computeStress(none, s2)} />);
    expect(screen.queryByTestId("stress-row-M1")).toBeNull();
    expect(screen.getByTestId("stress-section").textContent).toContain("Assign an IPN/IPB");
  });
});

describe("partial distributed load", () => {
  test("from/to are editable and default to the whole member", () => {
    let last = base;
    render(<Harness onModel={(m) => (last = m)} />);
    fireEvent.click(screen.getByText("loads"));
    expect((screen.getByLabelText("L2 from") as HTMLInputElement).value).toBe("1");
    expect((screen.getByLabelText("L2 to") as HTMLInputElement).value).toBe("5");
    // L1 (column, 6 m) has no span set: shows 0 .. 6
    expect((screen.getByLabelText("L1 from") as HTMLInputElement).value).toBe("0");
    expect((screen.getByLabelText("L1 to") as HTMLInputElement).value).toBe("6");
    fireEvent.change(screen.getByLabelText("L2 to"), { target: { value: "4" } });
    expect(last.loads.find((l) => l.id === "L2")).toMatchObject({ from: 1, to: 4 });
  });
});

describe("the model's force unit is propagated to the labels (kg presets)", () => {
  const kg = PRESETS_3D.find((p) => p.key === "cantilever_kg")!.model;

  test("material tab: σ adm and the E/G note use the model unit", () => {
    function KgHarness() {
      const [model, setModel] = useState(kg);
      const solved = solveModel3D(model);
      return (
        <Model3DEditor
          model={model}
          onChange={setModel}
          solved={solved}
          stress={solved ? computeStress(model, solved) : null}
        />
      );
    }
    render(<KgHarness />);
    fireEvent.click(screen.getByText("material"));
    expect(screen.getByText("σ adm (kg/cm²)")).toBeTruthy();
    expect(screen.getByText(/E, G in kg\/m²/)).toBeTruthy();
    expect(screen.queryByText(/kN/)).toBeNull();
  });

  test("results panel: σ max header, σ adm and the stress note use the model unit", () => {
    const s = solveModel3D(kg)!;
    render(<Results3DPanel model={kg} solved={s} stress={computeStress(kg, s)} />);
    const section = screen.getByTestId("stress-section").parentElement!;
    expect(section.textContent).toContain("σ max (kg/cm²)");
    expect(section.textContent).toContain("σ adm = 1600 kg/cm²");
    expect(section.textContent).toContain("Assumes kg and m");
    expect(section.textContent).not.toContain("kN");
  });
});
