import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import SimulacroParcialPage from "@/app/simulacro-parcial/page";
import { SIMULACRO_PARCIAL_QUESTIONS as Q } from "@/lib/simulacroParcialData";

function setup() {
  return render(
    <LanguageProvider>
      <SimulacroParcialPage />
    </LanguageProvider>,
  );
}

const buttons = (c: HTMLElement, n: number) =>
  c.querySelectorAll<HTMLButtonElement>(
    `[data-testid="pt-question-${n}"] button`,
  );

describe("/simulacro-parcial", () => {
  test("has 25 questions with 4 distinct options, a valid key and a reason", () => {
    expect(Q).toHaveLength(25);
    for (const q of Q) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(20);
    }
    expect(new Set(Q.map((q) => q.statement)).size).toBe(25);
  });

  test("the right letter is balanced and the right option is not the longest by far", () => {
    const counts = [0, 1, 2, 3].map(
      (i) => Q.filter((q) => q.correct === i).length,
    );
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(2);
    for (const q of Q) {
      const len = q.options.map((o) => o.length);
      const others = len.filter((_, i) => i !== q.correct);
      expect(len[q.correct]).toBeLessThan(1.5 * Math.max(...others));
    }
  });

  test("it is theory only, like the professor's form: no calculation with numbers", () => {
    // no statement gives data to compute with (no "kg", "cm" or "= <number>")
    for (const q of Q)
      expect(q.statement).not.toMatch(/\d+\s*(kg|cm|mm|m\b|MPa)|=\s*\d/);
  });

  test("the key of the checkable questions", () => {
    const right = (n: number) => Q[n - 1].options[Q[n - 1].correct];
    expect(right(3)).toMatch(/^ε = Δl \/ l/);
    expect(right(12)).toBe("W_x = b·h² / 6");
    expect(right(17)).toMatch(/^1,5 veces/);
    expect(right(20)).toMatch(/l⁴/);
    expect(right(22)).toBe("c = 0,7");
    expect(right(24)).toMatch(/^dividiendo el límite elástico/);
  });

  test("a right option is graded correct and counted", () => {
    const { container } = setup();
    fireEvent.click(buttons(container, 1)[Q[0].correct]);
    expect(
      screen.getByText(/1 \/ 25 answered · 1 correct/),
    ).toBeInTheDocument();
    expect(screen.getByText("Correct")).toBeInTheDocument();
  });

  test("a wrong option is graded incorrect, reveals the right one and is final", () => {
    const { container } = setup();
    const wrong = Q[0].correct === 0 ? 1 : 0;
    fireEvent.click(buttons(container, 1)[wrong]);
    expect(screen.getByText("Incorrect")).toBeInTheDocument();
    expect(buttons(container, 1)[Q[0].correct].disabled).toBe(true);
  });

  test("subscripts render as real subscripts, never a literal x_y", () => {
    const { container } = setup();
    expect(container.textContent).not.toMatch(/[A-Za-zσ]_[A-Za-z0-9]/);
    expect(container.querySelectorAll("sub").length).toBeGreaterThan(5);
  });

  test("has no 'back to /quiz' link in the header", () => {
    setup();
    expect(screen.queryByText(/Back to \/quiz/)).toBeNull();
  });
});
