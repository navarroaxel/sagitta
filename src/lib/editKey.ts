// Undo grouping for the model editors: a key identifying WHAT a form edit changed, so a burst of typing in
// one field is one undo step, while an edit of another field, or adding / removing a row, is its own step.
// Works on any model that is an object of arrays (nodes, members, loads) and plain objects (material).
// undefined = do not coalesce (structural change, several things at once, or nothing recognisable).
type Rec = Record<string, unknown>;

const same = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);
const changedFields = (a: Rec, b: Rec) =>
  [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(
    (f) => !same(a[f], b[f]),
  );
const isRec = (v: unknown): v is Rec =>
  !!v && typeof v === "object" && !Array.isArray(v);

export function editKey(prev: object, next: object): string | undefined {
  const p = prev as Rec;
  const n = next as Rec;
  const parts: string[] = [];
  for (const k of new Set([...Object.keys(p), ...Object.keys(n)])) {
    const a = p[k];
    const b = n[k];
    if (same(a, b)) continue;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return undefined; // a row added or removed
      const rows = b.map((_, i) => i).filter((i) => !same(a[i], b[i]));
      if (rows.length !== 1 || !isRec(a[rows[0]]) || !isRec(b[rows[0]]))
        return undefined;
      const fields = changedFields(a[rows[0]] as Rec, b[rows[0]] as Rec);
      if (fields.length !== 1) return undefined;
      const id = (b[rows[0]] as Rec).id;
      parts.push(`${k}:${typeof id === "string" ? id : rows[0]}:${fields[0]}`);
    } else if (isRec(a) && isRec(b)) {
      const fields = changedFields(a, b);
      if (fields.length !== 1) return undefined;
      parts.push(`${k}.${fields[0]}`);
    } else {
      parts.push(k);
    }
  }
  return parts.length === 1 ? `edit:${parts[0]}` : undefined;
}
