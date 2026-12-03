import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Popover from "@/components/toolbar/Popover";

function setup() {
  render(
    <Popover label="Menu">
      <button>One</button>
      <label>
        <input type="checkbox" aria-label="Two" />
      </label>
      <input type="range" aria-label="Slider" />
      <button>Four</button>
    </Popover>,
  );
  return screen.getByRole("button", { name: /Menu/ });
}

describe("Popover keyboard", () => {
  test("ArrowDown on the button opens it and focuses the first control", async () => {
    const trigger = setup();
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "One" })));
  });

  test("arrows walk the controls (wrapping), Home / End jump", () => {
    const trigger = setup();
    fireEvent.click(trigger);
    const one = screen.getByRole("button", { name: "One" });
    const two = screen.getByLabelText("Two");
    const four = screen.getByRole("button", { name: "Four" });
    one.focus();
    fireEvent.keyDown(one, { key: "ArrowDown" });
    expect(document.activeElement).toBe(two);
    fireEvent.keyDown(two, { key: "End" });
    expect(document.activeElement).toBe(four);
    fireEvent.keyDown(four, { key: "ArrowDown" });
    expect(document.activeElement).toBe(one);
    fireEvent.keyDown(one, { key: "ArrowUp" });
    expect(document.activeElement).toBe(four);
    fireEvent.keyDown(four, { key: "Home" });
    expect(document.activeElement).toBe(one);
  });

  test("a slider keeps its arrow keys", () => {
    const trigger = setup();
    fireEvent.click(trigger);
    const slider = screen.getByLabelText("Slider");
    slider.focus();
    const notPrevented = fireEvent.keyDown(slider, { key: "ArrowDown" });
    expect(notPrevented).toBe(true);
    expect(document.activeElement).toBe(slider);
  });

  test("Esc closes it and puts the focus back on the button; Tab out of the last control closes it", () => {
    const trigger = setup();
    fireEvent.click(trigger);
    screen.getByRole("button", { name: "Four" }).focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
    fireEvent.click(trigger);
    const four = screen.getByRole("button", { name: "Four" });
    four.focus();
    fireEvent.keyDown(four, { key: "Tab" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  test("Home / End on a slider are left to the slider", () => {
    const trigger = setup();
    fireEvent.click(trigger);
    const slider = screen.getByLabelText("Slider");
    slider.focus();
    expect(fireEvent.keyDown(slider, { key: "Home" })).toBe(true);
    expect(fireEvent.keyDown(slider, { key: "End" })).toBe(true);
    expect(document.activeElement).toBe(slider);
  });

  test("focus moving out of the wrapper closes it; moving inside does not", () => {
    render(
      <div>
        <button>Before</button>
        <Popover label="Menu">
          <button>One</button>
        </Popover>
      </div>,
    );
    const trigger = screen.getByRole("button", { name: /Menu/ });
    fireEvent.click(trigger);
    fireEvent.blur(trigger, { relatedTarget: screen.getByRole("button", { name: "One" }) });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.blur(trigger, { relatedTarget: screen.getByRole("button", { name: "Before" }) });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});
