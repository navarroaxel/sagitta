import { render } from "@testing-library/react";
import { Sub, SvgSub, plain } from "@/components/Sub";

describe("Sub markup", () => {
  test("**X** is bold, {y} italic and _x a subscript, together", () => {
    const { container } = render(<Sub>{"el eje **X** y {M}_x"}</Sub>);
    expect(container.querySelector("strong")?.textContent).toBe("X");
    expect(container.querySelector("i")?.textContent).toBe("M");
    expect(container.querySelector("sub")?.textContent).toBe("x");
    expect(container.textContent).toBe("el eje X y Mx");
  });

  test("plain() drops the bold markers too", () => {
    expect(plain("los **X** e **Y** propios de {M}_x")).toBe("los X e Y propios de Mx");
  });

  test("SvgSub: a bold word after a subscript goes back up to the baseline", () => {
    const { container } = render(
      <svg>
        <text>
          <SvgSub>{"σ_x**X** y"}</SvgSub>
        </text>
      </svg>,
    );
    const bold = container.querySelector("tspan[font-weight='bold']")!;
    expect(bold.textContent).toBe("X");
    expect(bold.getAttribute("dy")).toBe("-0.3em");
  });
});
