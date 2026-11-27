import { HEIGHT, WIDTH, drawPanel, episodes } from "./scenes.js?v=50tap12";
import { speakerName, storyFor, words } from "./locale.js?v=50tap12";

function wrap(ctx, text, width) {
  const rows = [];
  let row = "";
  for (const part of text.split(/\s+/)) {
    const candidate = row ? row + " " + part : part;
    if (row && ctx.measureText(candidate).width > width) {
      rows.push(row);
      row = part;
    } else {
      row = candidate;
    }
  }
  if (row) rows.push(row);
  return rows;
}

const inset = 26;
const innerWidth = WIDTH - 2 * inset;
const lineHeight = 38;
const dialogueFont = '600 30px "Segoe UI", system-ui, sans-serif';
const paper = "#f9f3e8";
const ink = "#332922";

export async function makeStrip(index, assets, requestedLanguage = "vi") {
  const { title, slug, panels, language } = storyFor(episodes[index], requestedLanguage);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = WIDTH;
  ctx.font = dialogueFont;
  const blocks = panels.map(({ lines }) => lines.map((dialogue) => ({
    colors: typeof dialogue === "string" ? [paper, ink] : dialogue.who === "Mừng" ? ["#f1e8f1", "#654b68"] : ["#fffdf7", "#6d4b30"],
    who: typeof dialogue === "string" ? "" : speakerName(dialogue.who, language),
    rows: wrap(ctx, typeof dialogue === "string" ? dialogue : dialogue.text, innerWidth - 40)
  })));
  const panelHeight = (lines) => HEIGHT + 16 + lines.reduce((sum, line) => sum + line.rows.length * lineHeight + (line.who ? 24 : 0) + 18, 0);
  canvas.height = 144 + blocks.reduce((sum, panel) => sum + panelHeight(panel) + inset, 0);
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = ink;
  ctx.font = '700 22px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(words(requestedLanguage).brand.toLocaleUpperCase(requestedLanguage), inset, 44);
  ctx.font = '800 47px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(title, inset, 105, innerWidth);
  const art = document.createElement("canvas");
  art.width = WIDTH;
  art.height = HEIGHT;
  const artCtx = art.getContext("2d");
  let y = 132;
  blocks.forEach((lines, panelIndex) => {
    const top = y;
    const height = panelHeight(lines);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(inset, top, innerWidth, height, 16);
    ctx.clip();
    y += 10;
    for (const { colors, who, rows } of lines) {
      const blockHeight = rows.length * lineHeight + (who ? 24 : 0) + 11;
      ctx.fillStyle = colors[0];
      ctx.fillRect(inset + 10, y, innerWidth - 20, blockHeight);
      if (who) {
        ctx.font = '700 21px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = colors[1];
        ctx.fillText(who, inset + 19, y + 21);
        y += 24;
      }
      ctx.font = dialogueFont;
      ctx.fillStyle = ink;
      for (const row of rows) {
        ctx.fillText(row, inset + 19, y + 30);
        y += lineHeight;
      }
      y += 18;
    }
    drawPanel(artCtx, index, panelIndex, assets, language);
    ctx.drawImage(art, inset, y, innerWidth, innerWidth * HEIGHT / WIDTH);
    ctx.restore();
    ctx.beginPath();
    ctx.roundRect(inset, top, innerWidth, height, 16);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    y = top + height + inset;
  });
  const blob = await new Promise((resolve, reject) => canvas.toBlob((output) => {
    if (output) resolve(output);
    else reject(new Error("Không tạo được ảnh PNG."));
  }, "image/png"));
  return new File([blob], slug + ".png", { type: "image/png" });
}
