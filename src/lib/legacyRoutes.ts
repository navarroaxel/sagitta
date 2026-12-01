// The 2D simulator used to live at "/", so shared links look like /?model=… or /?preset=….
// Returns where such a link must go now (/frame2d with the same query), or null for a plain visit to the home.
export function legacyShareRedirect(search: string): string | null {
  const params = new URLSearchParams(search);
  if (params.has("model") || params.has("preset")) return `/frame2d${search}`;
  return null;
}
