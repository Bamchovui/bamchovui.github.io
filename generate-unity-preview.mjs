import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const project = fileURLToPath(new URL("./", import.meta.url));
const [, , outputPath, revision = "", sourcePath = project] = process.argv;
if (!outputPath) throw new Error("Usage: node generate-unity-preview.mjs <output> [revision] [source]");
const source = resolve(sourcePath);
const output = resolve(outputPath);
const renderProcess = promisify(execFile);
const browser = process.env.BCV_RENDER_BROWSER ?? [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].find(existsSync);
if (!browser) throw new Error("Set BCV_RENDER_BROWSER to the path of Microsoft Edge or Google Chrome.");

const work = await mkdtemp(resolve(tmpdir(), "bcv-preview-"));
let rendered;
const received = new Promise((ready) => { rendered = ready; });
const page = `<!doctype html><meta charset="utf-8"><pre id="result">working</pre>
<script type="module">
import { episodes, drawPanel, loadScene } from "./scenes.js";
import { storyFor, speakerName } from "./locale.js";
const result = document.getElementById("result");
try {
  const canvas = document.createElement("canvas");
  canvas.width = 700;
  canvas.height = 315;
  const ctx = canvas.getContext("2d", { alpha: false });
  const frames = [];
  const catalogue = [];
  const linesFor = (panel, language) => panel.lines.map(line => typeof line === "string"
    ? { text: line } : { who: speakerName(line.who, language), text: line.text });
  for (const [index, episode] of episodes.entries()) {
    const images = await loadScene(index);
    const english = storyFor(episode, "en");
    const panels = episode.panels.map((panel, panelIndex) => {
      const name = episode.slug + "-" + (panelIndex + 1);
      const image = name + ".jpg";
      const render = (language) => {
        drawPanel(ctx, index, panelIndex, images, language);
        return canvas.toDataURL("image/jpeg", 0.88).split(",")[1];
      };
      const data = render("vi");
      frames.push({ image, data });
      const entry = { image, lines: linesFor(panel, "vi") };
      if (english.language === "en") {
        const englishData = render("en");
        entry.englishImage = englishData === data ? image : name + "-en.jpg";
        entry.englishLines = linesFor(english.panels[panelIndex], "en");
        if (englishData !== data) frames.push({ image: entry.englishImage, data: englishData });
      }
      return entry;
    });
    catalogue.push({ slug: episode.slug, title: episode.title, englishTitle: english.language === "en" ? english.title : undefined, panels });
  }
  await fetch("/preview-result", { method: "POST", body: JSON.stringify({ frames, catalogue }) });
} catch (error) {
  result.textContent = String(error);
  await fetch("/preview-result", { method: "POST", body: JSON.stringify({ error: String(error) }) });
}
</script>`;
const types = { ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png" };
const server = createServer(async (req, res) => {
  try {
    const name = new URL(req.url, "http://localhost").pathname;
    if (name === "/preview-result" && req.method === "POST") {
      const parts = [];
      let size = 0;
      for await (const part of req) {
        size += part.length;
        if (size > 48 * 1024 * 1024) throw new Error("Preview output is too large.");
        parts.push(part);
      }
      rendered(JSON.parse(Buffer.concat(parts).toString("utf8")));
      res.writeHead(204).end();
      return;
    }
    if (name === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(page); return; }
    const filename = resolve(source, "." + name);
    const type = types[name.slice(name.lastIndexOf("."))];
    if (!type || !filename.startsWith(source + sep)) throw new Error();
    const bytes = await readFile(filename);
    res.writeHead(200, { "Content-Type": type }).end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});

let browserRun;
try {
  await new Promise((ready, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", ready); });
  const url = "http://127.0.0.1:" + server.address().port;
  browserRun = renderProcess(browser, [
    "--headless=new", "--disable-gpu", "--disable-extensions", "--no-first-run",
    "--user-data-dir=" + work, url
  ], { timeout: 90_000, maxBuffer: 1024 * 1024, windowsHide: true });
  const { frames, catalogue, error } = await Promise.race([
    received,
    browserRun.then(() => { throw new Error("The render process closed before returning the frames."); }),
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("The reader preview did not finish rendering.")), 75_000).unref();
    })
  ]);
  if (error || catalogue.length < 50 || frames.length < catalogue.length * 3 || frames.length > catalogue.length * 6)
    throw new Error(error ?? "Unexpected preview panel count.");
  await mkdir(output, { recursive: true });
  for (const { image, data } of frames) await writeFile(resolve(output, image), Buffer.from(data, "base64"));
  await writeFile(resolve(output, "catalogue.json"), JSON.stringify({ revision, episodes: catalogue }) + "\n");
  console.log(`Unity Game preview: ${catalogue.length} episodes and ${frames.length} still panels.`);
} finally {
  browserRun?.child.kill();
  try { await browserRun; } catch {}
  server.close();
  server.closeAllConnections();
  if (dirname(work) === resolve(tmpdir()) && basename(work).startsWith("bcv-preview-")) {
    try { await rm(work, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 }); } catch {}
  }
}
