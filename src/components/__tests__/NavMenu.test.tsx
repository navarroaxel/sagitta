import { fireEvent, render, screen, within } from "@testing-library/react";
import { vi } from "vitest";
import { LanguageProvider } from "@/contexts/LanguageContext";
import NavMenu from "@/components/NavMenu";
import HomePage from "@/app/page";
import { NAV_GROUPS } from "@/lib/navGroups";

vi.mock("next/navigation", () => ({ usePathname: () => "/flecha" }));

describe("NavMenu", () => {
  test("is a single link to the index page, not a dropdown", () => {
    render(
      <LanguageProvider>
        <NavMenu />
      </LanguageProvider>,
    );
    const link = screen.getByRole("link", { name: "Contents" });
    expect(link.getAttribute("href")).toBe("/");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("/", () => {
  test("has the GitHub link (the simulators' headers do not: the room is for the toolbar)", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>,
    );
    const gh = screen.getByRole("link", { name: /GitHub/ });
    expect(gh.getAttribute("href")).toBe("https://github.com/navarroaxel/sagitta");
  });

  test("lists every page under Tools, Exams, Guides and Study", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>,
    );
    expect(
      screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent),
    ).toEqual(["Tools", "Exams", "Guides", "Study"]);
    const hrefs = screen
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    for (const { links } of NAV_GROUPS)
      for (const { href } of links) expect(hrefs).toContain(href);
    // the six exams are one click away
    for (const h of [
      "/quiz",
      "/claude-quiz",
      "/parcial",
      "/resistencia-quiz",
      "/parcial-materiales",
      "/simulacro-parcial",
    ])
      expect(hrefs).toContain(h);
    // the 2D simulator card sits in the Tools section
    const tools = screen
      .getByRole("heading", { name: "Tools" })
      .closest("section")!;
    expect(
      within(tools)
        .getAllByRole("link")
        .map((a) => a.getAttribute("href")),
    ).toContain("/frame2d");
  });

  test("opens with an intro: what the platform is and which resources it has", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Sagitta",
    );
    expect(screen.getByText(/Estabilidad course at UTN FRBA/)).toBeTruthy();
    expect(screen.getByText(/Simulators with internal force diagrams/)).toBeTruthy();
  });

  test("has a quick ES / EN switch on the right", () => {
    render(
      <LanguageProvider>
        <HomePage />
      </LanguageProvider>,
    );
    const en = screen.getByRole("button", { name: "en" });
    const es = screen.getByRole("button", { name: "es" });
    expect(en.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(es);
    expect(es.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/plataforma de estudio/i)).toBeTruthy();
    fireEvent.click(en);
    expect(en.getAttribute("aria-pressed")).toBe("true");
  });
});
