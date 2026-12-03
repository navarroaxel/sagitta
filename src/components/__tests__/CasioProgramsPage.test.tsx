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

  test("is not in the menu yet", () => {
    for (const { links } of NAV_GROUPS) for (const l of links) expect(l.href).not.toBe("/casio-structural-programs");
  });
});
