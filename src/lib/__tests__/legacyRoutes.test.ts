import { legacyShareRedirect } from "../legacyRoutes";

describe("legacyShareRedirect", () => {
  test("old /?model= and /?preset= links go to /frame2d with the query intact", () => {
    expect(legacyShareRedirect("?model=abc_-123")).toBe(
      "/frame2d?model=abc_-123",
    );
    expect(legacyShareRedirect("?preset=portal")).toBe(
      "/frame2d?preset=portal",
    );
  });
  test("a plain visit (or unrelated query) stays on the home", () => {
    expect(legacyShareRedirect("")).toBeNull();
    expect(legacyShareRedirect("?utm_source=x")).toBeNull();
  });
});
