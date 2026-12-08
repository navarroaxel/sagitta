import { render as rtlRender, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { existsSync } from "node:fs";
import { LanguageProvider } from "@/contexts/LanguageContext";
import CasioProgramsPage from "@/app/casio-structural-programs/page";
import { NAV_GROUPS } from "@/lib/navGroups";

const render = (ui: ReactElement) => rtlRender(<LanguageProvider>{ui}</LanguageProvider>);

describe("/casio-structural-programs", () => {
  test("lists the eight programs", () => {
    render(<CasioProgramsPage />);
    for (const p of ["REACC", "SECCION", "VIGACAB", "TRACCION", "PANDEO", "RETIC", "PERFILES", "EXCENTR"])
      expect(screen.getByTestId(`cas-row-${p}`)).toBeTruthy();
  });

  test("downloads: the zip and a .g1m per program, from the latest release", () => {
    render(<CasioProgramsPage />);
    const base = "https://github.com/navarroaxel/casio-structural-programs/releases/latest/download";
    expect(screen.getByTestId("cas-zip").getAttribute("href")).toBe(`${base}/casio-structural-programs.zip`);
    expect(screen.getByTestId("cas-release").getAttribute("href")).toBe("https://github.com/navarroaxel/casio-structural-programs/releases/latest");
    for (const p of ["REACC", "SECCION", "VIGACAB", "TRACCION", "PANDEO", "RETIC", "PERFILES", "EXCENTR"])
      expect(screen.getByRole("link", { name: `${p}.g1m` }).getAttribute("href")).toBe(`${base}/${p}.g1m`);
  });

  test("shows the six photos, each one a file in /public with a caption as alt text", () => {
    render(<CasioProgramsPage />);
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("article img"));
    expect(imgs).toHaveLength(6);
    for (const img of imgs) {
      expect(img.getAttribute("src")).toMatch(/^\/casio\/[\w-]+\.jpg$/);
      expect(existsSync(`public${img.getAttribute("src")}`)).toBe(true);
      expect(img.alt.length).toBeGreaterThan(10);
    }
  });

  test("is listed on the home page, under Tools", () => {
    const tools = NAV_GROUPS.find((g) => g.headingKey === "nav.tools")!;
    expect(tools.links.map((l) => l.href)).toContain("/casio-structural-programs");
  });
});
