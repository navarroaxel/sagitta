import { render as rtlRender, screen, fireEvent, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Frame2DPage from "@/app/frame2d/page";

const render = (ui: ReactElement) => rtlRender(<LanguageProvider>{ui}</LanguageProvider>);

// the Examples menu is a button that opens a list of buttons: load the last one
function loadAnotherPreset() {
  fireEvent.click(screen.getByRole("button", { name: /Examples/ }));
  const items = screen.getAllByRole("button").filter((b) => b.className.includes("px-4 py-2"));
  fireEvent.click(items[items.length - 1]);
}

describe("/frame2d toolbar", () => {
  test("undo / redo start disabled; resetting the model is an undoable step", () => {
    render(<Frame2DPage />);
    const undo = screen.getByRole("button", { name: "Undo" }) as HTMLButtonElement;
    const redo = screen.getByRole("button", { name: "Redo" }) as HTMLButtonElement;
    expect(undo.disabled).toBe(true);
    expect(redo.disabled).toBe(true);
    loadAnotherPreset();
    expect(undo.disabled).toBe(false);
    fireEvent.click(undo);
    expect(undo.disabled).toBe(true);
    expect(redo.disabled).toBe(false);
  });

  test("Ctrl+Z undoes outside fields", () => {
    render(<Frame2DPage />);
    loadAnotherPreset();
    const undo = screen.getByRole("button", { name: "Undo" }) as HTMLButtonElement;
    expect(undo.disabled).toBe(false);
    fireEvent.keyDown(window, { key: "z", ctrlKey: true });
    expect(undo.disabled).toBe(true);
  });

  test("export lives in one menu, closed on Esc; the view options live in the View menu", () => {
    render(<Frame2DPage />);
    const exp = screen.getByTestId("export-menu");
    const button = within(exp).getByRole("button", { name: /Export/ });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(within(exp).getByRole("button", { name: "Export SVG" })).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(within(screen.getByTestId("view-menu")).getByLabelText("Grid")).toBeTruthy();
  });

  test("the canvas has a full-screen button", () => {
    render(<Frame2DPage />);
    expect(within(screen.getByTestId("fs-frame2d")).getByRole("button", { name: "Full screen" })).toBeTruthy();
  });
});
