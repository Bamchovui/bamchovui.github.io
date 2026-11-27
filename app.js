import { HEIGHT, WIDTH, drawPanel, episodes, loadScene } from "./scenes.js?v=50tap11";
import { firstUnread, localDay, releaseState } from "./release.js?v=50tap11";

const get = (id) => document.getElementById(id);
const player = get("player");
const archive = get("archive");
const comic = get("comic");
const status = get("status");
const share = get("share");
const shareLabel = get("share-label");
const download = get("strip-download");
const preview = new URLSearchParams(location.search).get("thu") === "1";
const stateKey = "bam-cho-vui:50-tap";
const nextButton = get("next-episode");
const nextLabel = get("next-label");
const waitNote = get("next-note");

let release;
function saveRelease() {
  if (!preview) {
    try { localStorage.setItem(stateKey, JSON.stringify(release)); } catch {}
  }
}

function refreshRelease() {
  let saved = release;
  if (!preview) {
    try {
      const persisted = JSON.parse(localStorage.getItem(stateKey));
      if (persisted) saved = {
        ...persisted,
        available: Math.max(persisted.available ?? 0, release?.available ?? 0),
        seen: [...(Array.isArray(persisted.seen) ? persisted.seen : []), ...(release?.seen ?? [])]
      };
    } catch {}
  }
  release = releaseState(saved, localDay(), episodes.length);
  saveRelease();
  return preview ? episodes.length : release.available;
}

let available = refreshRelease();
let selected = 0;
let request = 0;
let thumbnails;
let assets;
let stripUrl;
let shareFile;
const formatIndex = (index) => String(index + 1).padStart(2, "0");

function showStatus(message = "") {
  status.textContent = message;
  status.hidden = !message;
}

function openTop(target) {
  window.scrollTo(0, 0);
  target.focus({ preventScroll: true });
}

function createPanel(panel, index, panelIndex, sources) {
  const row = document.createElement("li");
  row.className = "panel";
  const dialogue = document.createElement("div");
  dialogue.className = "panel-dialogue";
  for (const line of panel.lines) {
    const paragraph = document.createElement("p");
    if (typeof line === "string") {
      paragraph.className = "panel-caption";
      paragraph.textContent = line;
    } else {
      paragraph.className = "bubble";
      const speaker = document.createElement("span");
      speaker.className = "speaker";
      speaker.textContent = line.who;
      if (line.who === "Mừng") paragraph.classList.add("other");
      paragraph.append(speaker, document.createTextNode(line.text));
    }
    dialogue.append(paragraph);
  }
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", panel.description);
  drawPanel(canvas.getContext("2d"), index, panelIndex, sources);
  row.append(dialogue, canvas);
  return row;
}

async function openEpisode(index, { focus = false } = {}) {
  available = refreshRelease();
  if (index < 0 || index >= available) return;
  const current = ++request;
  selected = index;
  assets = undefined;
  shareFile = undefined;
  if (stripUrl) URL.revokeObjectURL(stripUrl);
  stripUrl = undefined;
  download.hidden = true;
  download.removeAttribute("href");
  share.disabled = true;
  nextButton.disabled = true;
  shareLabel.textContent = "Chia sẻ";
  showStatus();
  const episode = episodes[index];
  get("edition").textContent = "TẬP " + formatIndex(index) + " / " + formatIndex(episodes.length - 1);
  get("title").textContent = episode.title;
  comic.replaceChildren();
  comic.setAttribute("aria-busy", "true");
  archive.hidden = true;
  thumbnails?.disconnect();
  player.hidden = false;
  updateNavigation();
  if (focus) openTop(get("title"));
  try {
    const next = await loadScene(index);
    if (current !== request) return;
    assets = next;
    comic.replaceChildren(...episode.panels.map((panel, panelIndex) => createPanel(panel, index, panelIndex, assets)));
    share.disabled = false;
    nextButton.disabled = false;
    available = refreshRelease();
    updateNavigation();
    if (!preview && !release.seen.includes(index)) {
      release.seen.push(index);
      saveRelease();
    }
  } catch {
    if (current === request) showStatus("Chưa mở được truyện. Thử tải lại ứng dụng.");
  } finally {
    if (current === request) comic.setAttribute("aria-busy", "false");
  }
}

function updateNavigation() {
  const next = selected + 1;
  nextButton.hidden = next >= available;
  nextLabel.textContent = next < available ? "Đọc tập " + formatIndex(next) : "";
  waitNote.hidden = next < available || next >= episodes.length;
}

function icon(symbol) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#icon-" + symbol);
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  svg.append(use);
  return svg;
}

function showArchive() {
  available = refreshRelease();
  player.hidden = true;
  archive.hidden = false;
  openTop(get("back"));
  get("archive-count").textContent = "Đã mở " + available + " / " + episodes.length + " truyện";
  thumbnails?.disconnect();
  thumbnails = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const index = Number(target.dataset.episode);
      loadScene(index).then((loaded) => {
        if (target.isConnected) drawPanel(target.getContext("2d"), index, 0, loaded);
      }).catch(() => {});
    }
  }, { rootMargin: "160px" });
  get("episode-list").replaceChildren(...episodes.map((item, index) => {
    const row = document.createElement("li");
    row.className = "episode";
    const open = index < available;
    const thumbnail = document.createElement(open ? "canvas" : "span");
    thumbnail.setAttribute("aria-hidden", "true");
    if (open) {
      thumbnail.width = 240;
      thumbnail.height = 108;
      thumbnail.dataset.episode = index;
      thumbnails.observe(thumbnail);
    } else {
      thumbnail.className = "locked-thumbnail";
      thumbnail.append(icon("lock"));
    }
    const heading = document.createElement("div");
    const indexLabel = document.createElement("p");
    const title = document.createElement("h3");
    indexLabel.textContent = "Tập " + formatIndex(index);
    title.textContent = item.title;
    heading.append(indexLabel, title);
    const action = document.createElement(open ? "button" : "span");
    action.className = open ? "episode-play" : "episode-lock";
    const label = open ? "Đọc " + item.title : "Mở sau " + (index - available + 1) + " ngày";
    action.title = label;
    action.setAttribute("aria-label", label);
    if (open) {
      action.append(icon("play"));
      action.type = "button";
      action.addEventListener("click", () => openEpisode(index, { focus: true }));
    } else {
      action.textContent = index === available ? "Ngày mai" : "+" + (index - available + 1) + " ngày";
    }
    row.append(thumbnail, heading, action);
    return row;
  }));
}

function closeArchive() {
  thumbnails?.disconnect();
  archive.hidden = true;
  player.hidden = false;
  openTop(get("top-episodes"));
}

function offerDownload(file) {
  stripUrl ??= URL.createObjectURL(file);
  download.href = stripUrl;
  download.download = file.name;
  download.hidden = false;
  showStatus("Ảnh truyện đã sẵn sàng.");
}

async function shareEpisode() {
  if (!assets) return;
  const current = request;
  const index = selected;
  try {
    if (!shareFile) {
      share.disabled = true;
      showStatus("Đang ghép ảnh truyện…");
      const source = assets;
      const { makeStrip } = await import("./export.js?v=50tap11");
      const file = await makeStrip(index, source);
      if (current !== request) return;
      shareFile = file;
      offerDownload(file);
      if (navigator.canShare?.({ files: [file] })) shareLabel.textContent = "Gửi ảnh truyện";
      return;
    }
    const file = shareFile;
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: episodes[index].title });
    } else {
      offerDownload(file);
      download.focus();
    }
  } catch (error) {
    if (error.name !== "AbortError" && current === request) {
      if (shareFile) offerDownload(shareFile);
      else showStatus("Chưa tạo được ảnh truyện. Hãy thử lại.");
    }
  } finally {
    if (current === request) share.disabled = false;
  }
}

share.addEventListener("click", shareEpisode);
nextButton.addEventListener("click", () => openEpisode(selected + 1, { focus: true }));
get("episodes").addEventListener("click", showArchive);
get("top-episodes").addEventListener("click", showArchive);
get("back").addEventListener("click", closeArchive);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !archive.hidden) closeArchive();
});
function checkNewEpisode() {
  if (document.hidden) return;
  const next = refreshRelease();
  if (next > available) {
    available = next;
    if (archive.hidden) updateNavigation();
    else showArchive();
  }
}

document.addEventListener("visibilitychange", checkNewEpisode);
if (!preview) setInterval(checkNewEpisode, 60_000);
openEpisode(preview ? 0 : firstUnread(release));
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
