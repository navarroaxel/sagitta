import { render as rtlRender, screen, fireEvent, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Frame3DPage from "@/app/frame3d/page";
import { DEFAULT_COLORS } from "@/contexts/ColorContext";

const render = (ui: ReactElement) => rtlRender(<LanguageProvider>{ui}</LanguageProvider>);

describe("/frame3d toolbar", () => {
  test("the diagram letters carry the colour their diagram is drawn in", () => {
    render(<Frame3DPage />);
    const colorOf = (letter: string) => {
      const radio = screen.getAllByRole("radio").find((r) => r.parentElement?.textContent?.trim() === letter)!;
      return (radio.parentElement as HTMLElement).style.color;
    };
    const c = DEFAULT_COLORS;
    const css = (hex: string) => {
      const el = document.createElement("span");
      el.style.color = hex;
      return el.style.color;
    };
    expect(colorOf("N")).toBe(css(c.tension));
    expect(colorOf("Qx")).toBe(css(c.shear));
    expect(colorOf("Qy")).toBe(css(c.shear));
    expect(colorOf("T")).toBe(css(c.loads));
    expect(colorOf("Mx")).toBe(css(c.moment));
    expect(colorOf("σ")).toBe(css(c.compression));
  });

  test("undo brings back the previous preset (same object, so the select shows it again) and redo returns", () => {
    render(<Frame3DPage />);
    const select = screen.getByRole("combobox", { name: "Examples ▾" }) as HTMLSelectElement;
    const undo = screen.getByRole("button", { name: "Undo" }) as HTMLButtonElement;
    const redo = screen.getByRole("button", { name: "Redo" }) as HTMLButtonElement;
    expect(undo.disabled).toBe(true);
    const other = Array.from(select.options).filter((o) => o.value && !o.disabled).pop()!.value;
    fireEvent.change(select, { target: { value: other } });
    const picked = select.value;
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(select.value).not.toBe(picked);
    fireEvent.click(undo);
    expect(select.value).toBe(picked);
    expect(redo.disabled).toBe(false);
    fireEvent.click(redo);
    expect(select.value).not.toBe(picked);
  });

  test("the view toggles live in the View menu and still work", () => {
    render(<Frame3DPage />);
    const menu = screen.getByTestId("view-menu");
    const labels = within(menu).getByLabelText("Members") as HTMLInputElement;
    expect(labels.checked).toBe(false);
    fireEvent.click(labels);
    expect(labels.checked).toBe(true);
  });

  test("export is a menu with SVG and PNG", () => {
    render(<Frame3DPage />);
    const exp = screen.getByTestId("export-menu");
    fireEvent.click(within(exp).getByRole("button", { name: /Export/ }));
    expect(within(exp).getByRole("button", { name: "Export PNG" })).toBeTruthy();
  });
});
