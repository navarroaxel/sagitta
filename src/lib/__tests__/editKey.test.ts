import { editKey } from "../editKey";

const base = {
  unit: "kg",
  material: { E: 1, A: 2 },
  nodes: [{ id: "A", x: 0, y: 0 }, { id: "B", x: 4, y: 0 }],
  loads: [{ id: "L1", value: 5 }],
};
const clone = () => JSON.parse(JSON.stringify(base)) as typeof base;

describe("editKey", () => {
  test("typing in one field of one row gives a stable key", () => {
    const a = clone();
    a.nodes[1].x = 5;
    const b = clone();
    b.nodes[1].x = 56;
    expect(editKey(base, a)).toBe("edit:nodes:B:x");
    expect(editKey(a, b)).toBe(editKey(base, a));
  });

  test("another field or another row is another key", () => {
    const x = clone();
    x.nodes[1].x = 5;
    const y = clone();
    y.nodes[1].y = 5;
    const other = clone();
    other.nodes[0].x = 5;
    expect(editKey(base, y)).not.toBe(editKey(base, x));
    expect(editKey(base, other)).not.toBe(editKey(base, x));
  });

  test("a plain object field (material) and a top-level value are keyed too", () => {
    const m = clone();
    m.material.E = 9;
    const u = clone();
    u.unit = "kN";
    expect(editKey(base, m)).toBe("edit:material.E");
    expect(editKey(base, u)).toBe("edit:unit");
  });

  test("adding or removing a row is never coalesced", () => {
    const added = clone();
    added.nodes.push({ id: "C", x: 1, y: 1 });
    const removed = clone();
    removed.nodes.pop();
    expect(editKey(base, added)).toBeUndefined();
    expect(editKey(base, removed)).toBeUndefined();
  });

  test("several changes at once, or none, are not coalesced", () => {
    const two = clone();
    two.nodes[0].x = 1;
    two.loads[0].value = 6;
    expect(editKey(base, two)).toBeUndefined();
    expect(editKey(base, clone())).toBeUndefined();
  });
});
