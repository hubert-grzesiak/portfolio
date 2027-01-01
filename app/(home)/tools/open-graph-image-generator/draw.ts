function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/)) {
    if (line && ctx.measureText(line + " " + word).width > width) {
      lines.push(line);
      line = "";
    }
    if (line) line += " ";
    for (const char of word) {
      if (ctx.measureText(line + char).width > width) {
        lines.push(line);
        line = "";
      }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}
export function paint(
  canvas: HTMLCanvasElement,
  title: string,
  label: string,
  author: string,
  colors: string[],
  layout: string,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  const [base, accent, ink] = colors;
  const center = layout === "Centered";
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1200, 630);
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    if (center)
      ctx.ellipse(600, 680 + i * 8, 620 - i * 15, 115, 0, 0, Math.PI * 2);
    else
      ctx.ellipse(
        1310,
        305,
        155 + i * 14,
        305 + i * 9,
        0.5 + i * 0.035,
        0,
        Math.PI * 2,
      );
    ctx.stroke();
  }
  ctx.restore();
  const x = center ? 600 : 72,
    w = center ? 1056 : 750;
  ctx.textAlign = center ? "center" : "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = ink;
  ctx.font = "bold 26px Arial, sans-serif";
  ctx.fillText(label.trim().toUpperCase(), x, 82, w);
  let size = 102;
  let lines: string[] = [];
  while (size >= 26) {
    ctx.font =
      layout === "Editorial"
        ? "bold " + size + "px Georgia, serif"
        : "bold " + size + "px Arial, sans-serif";
    lines = wrap(ctx, title, w);
    if (lines.length * size * 1.1 <= 360) break;
    size -= 2;
  }
  if (size < 26 || !title.trim()) return false;
  lines.forEach((line, i) =>
    ctx.fillText(line, x, 310 + (i - (lines.length - 1) / 2) * size * 1.1, w),
  );
  ctx.font = "30px Arial, sans-serif";
  ctx.fillText(author.trim(), x, 539, w);
  return true;
}
