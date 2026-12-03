// Download an on-screen SVG as an .svg file or a 2x PNG (client-side only).
function download(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export function exportSVG(
  svg: SVGSVGElement | null,
  name = "frame-diagram.svg",
) {
  if (!svg) return;
  const source =
    '<?xml version="1.0" encoding="utf-8"?>\n' +
    new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(
    new Blob([source], { type: "image/svg+xml" }),
  );
  download(url, name);
  URL.revokeObjectURL(url);
}

export function exportPNG(
  svg: SVGSVGElement | null,
  name = "frame-diagram.png",
) {
  if (!svg) return;
  const source = new XMLSerializer().serializeToString(svg);
  const canvas = document.createElement("canvas");
  canvas.width = svg.viewBox.baseVal.width * 2;
  canvas.height = svg.viewBox.baseVal.height * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const img = new Image();
  img.onload = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    download(canvas.toDataURL("image/png"), name);
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
}
