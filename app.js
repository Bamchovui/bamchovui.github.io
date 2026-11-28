import { HEIGHT, WIDTH, drawPanel, episodes, loadScene } from "./scenes.js?v=100tap4";
import { daysUntil, firstUnread, localDay, mergeRelease, releaseState } from "./release.js?v=100tap4";
import { deviceLanguage, languageKey, normalizeLanguage, speakerName, storyFor, words } from "./locale.js?v=install1";

const get = (id) => document.getElementById(id);
const player = get("player");
const archive = get("archive");
const comic = get("comic");
const status = get("status");
const share = get("share");
const shareLabel = get("share-label");
const download = get("strip-download");
const preview = new URLSearchParams(location.search).get("thu") === "1";
if (!preview && location.hostname !== "appassets.androidplatform.net") {
  import("./install-reader.js?v=install1").then(({ startInstallPrompt }) => startInstallPrompt()).catch(() => {});
}
const retention = !preview && location.hostname === "bamchovui.github.io" && "IntersectionObserver" in window
  ? import("./reader-retention.js?v=retention1").then(({ createReaderRetention }) => createReaderRetention()).catch(() => null)
  : null;
const stateKey = "bam-cho-vui:50-tap";
const nextButton = get("next-episode");
const nextLabel = get("next-label");
const waitNote = get("next-note");
const languageSelectors = [get("player-language"), get("archive-language")];
const urlLanguage = normalizeLanguage(new URLSearchParams(location.search).get("lang"));

function savedLanguage() {
  try { return normalizeLanguage(localStorage.getItem(languageKey)); } catch { return null; }
}

let language = urlLanguage ?? savedLanguage() ?? deviceLanguage(navigator.languages?.[0] ?? navigator.language);
let copy = words(language);

function translateControls() {
  copy = words(language);
  document.documentElement.lang = language;
  document.title = copy.brand;
  document.querySelector('meta[name="description"]').content = copy.description;
  for (const node of document.querySelectorAll("[data-copy]"))
    node.textContent = copy[node.dataset.copy];
  for (const selector of languageSelectors) {
    selector.value = language;
    selector.setAttribute("aria-label", copy.language);
  }
  get("top-episodes").setAttribute("aria-label", copy.episodes);
  get("back").setAttribute("aria-label", copy.back);
  get("install-close").setAttribute("aria-label", copy.installDismiss);
  comic.setAttribute("aria-label", copy.panels);
  account?.render();
}

const supportsAccounts = !preview && location.hostname !== "appassets.androidplatform.net";
const profileKey = stateKey + ":profile";
let account;
let profile = supportsAccounts ? readLocal(profileKey) : null;
let release;

function readLocal(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function writeLocal(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

const progressKey = uid => uid ? stateKey + ":account:" + uid : stateKey;
const mergeProgress = (left, right) => mergeRelease(left, right, localDay(), episodes.length);

function saveRelease(sync = true) {
  if (preview) return;
  const key = progressKey(profile);
  const previous = readLocal(key);
  if (JSON.stringify(previous) === JSON.stringify(release)) return;
  writeLocal(key, release);
  if (sync && profile) account?.queue();
}

function refreshRelease() {
  release = preview ? releaseState(release, localDay(), episodes.length) :
    mergeProgress(release, readLocal(progressKey(profile)));
  saveRelease();
  return preview ? episodes.length : release.available;
}

let available = refreshRelease();
let selected = 0;
let navigated = false;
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

function createPanel(panel, index, panelIndex, sources, storyLanguage) {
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
      speaker.textContent = speakerName(line.who, storyLanguage);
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
  drawPanel(canvas.getContext("2d"), index, panelIndex, sources, storyLanguage);
  row.append(dialogue, canvas);
  return row;
}

async function openEpisode(index, { focus = false, keepArchive = false } = {}) {
  available = refreshRelease();
  if (index < 0 || index >= available) return;
  if (focus) navigated = true;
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
  shareLabel.textContent = copy.share;
  showStatus();
  const episode = storyFor(episodes[index], language);
  get("edition").textContent = copy.edition(formatIndex(index), formatIndex(episodes.length - 1));
  get("title").textContent = episode.title;
  get("title").lang = comic.lang = episode.language;
  comic.replaceChildren();
  comic.setAttribute("aria-busy", "true");
  if (!keepArchive) {
    archive.hidden = true;
    thumbnails?.disconnect();
    player.hidden = false;
  }
  updateNavigation();
  if (focus) openTop(get("title"));
  try {
    const next = await loadScene(index);
    if (current !== request) return;
    assets = next;
    comic.replaceChildren(...episode.panels.map((panel, panelIndex) =>
      createPanel(panel, index, panelIndex, assets, episode.language)));
    const lastPanel = comic.lastElementChild?.querySelector("canvas");
    if (retention && lastPanel) void retention.then(tracker => {
      if (current === request) tracker?.watch(lastPanel, episode.slug, index);
    });
    if (episode.language !== language) showStatus(copy.missingEnglish);
    share.disabled = false;
    nextButton.disabled = false;
    available = refreshRelease();
    updateNavigation();
    if (!preview && !release.seen.includes(index)) {
      release.seen.push(index);
      saveRelease();
    }
  } catch {
    if (current === request) showStatus(copy.renderFailed);
  } finally {
    if (current === request) comic.setAttribute("aria-busy", "false");
  }
}

function updateNavigation() {
  const next = selected + 1;
  nextButton.hidden = next >= available;
  nextLabel.textContent = next < available ? copy.next(formatIndex(next)) : "";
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

function showArchive({ focus = true } = {}) {
  available = refreshRelease();
  player.hidden = true;
  archive.hidden = false;
  if (focus) openTop(get("back"));
  get("archive-count").textContent = copy.count(available, episodes.length);
  thumbnails?.disconnect();
  thumbnails = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const index = Number(target.dataset.episode);
      loadScene(index).then((loaded) => {
        if (target.isConnected) drawPanel(target.getContext("2d"), index, 0, loaded, target.dataset.language);
      }).catch(() => {});
    }
  }, { rootMargin: "160px" });
  get("episode-list").replaceChildren(...episodes.map((item, index) => {
    const story = storyFor(item, language);
    const row = document.createElement("li");
    row.className = "episode";
    const open = index < available;
    const thumbnail = document.createElement(open ? "canvas" : "span");
    thumbnail.setAttribute("aria-hidden", "true");
    if (open) {
      thumbnail.width = 240;
      thumbnail.height = 108;
      thumbnail.dataset.episode = index;
      thumbnail.dataset.language = story.language;
      thumbnails.observe(thumbnail);
    } else {
      thumbnail.className = "locked-thumbnail";
      thumbnail.append(icon("lock"));
    }
    const heading = document.createElement("div");
    const indexLabel = document.createElement("p");
    const title = document.createElement("h3");
    indexLabel.textContent = copy.numbered(formatIndex(index));
    title.textContent = story.title;
    title.lang = story.language;
    heading.append(indexLabel, title);
    const action = document.createElement(open ? "button" : "span");
    action.className = open ? "episode-play" : "episode-lock";
    const days = open ? 0 : daysUntil(release, localDay(), index);
    const label = open ? copy.read(story.title) : copy.lock(days);
    action.title = label;
    action.setAttribute("aria-label", label);
    if (open) {
      action.append(icon("play"));
      action.type = "button";
      action.addEventListener("click", () => openEpisode(index, { focus: true }));
    } else {
      action.textContent = days === 1 ? copy.tomorrow : copy.days(days);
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
  showStatus(copy.imageReady);
}

async function shareEpisode() {
  if (!assets) return;
  const current = request;
  const index = selected;
  try {
    if (!shareFile) {
      share.disabled = true;
      showStatus(copy.creatingImage);
      const source = assets;
      const imageLanguage = language;
      const { makeStrip } = await import("./export.js?v=100tap4");
      const file = await makeStrip(index, source, imageLanguage);
      if (current !== request) return;
      shareFile = file;
      offerDownload(file);
      if (navigator.canShare?.({ files: [file] })) shareLabel.textContent = copy.shareImage;
      return;
    }
    const file = shareFile;
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: storyFor(episodes[index], language).title });
    } else {
      offerDownload(file);
      download.focus();
    }
  } catch (error) {
    if (error.name !== "AbortError" && current === request) {
      if (shareFile) offerDownload(shareFile);
      else showStatus(copy.imageFailed);
    }
  } finally {
    if (current === request) share.disabled = false;
  }
}

function changeLanguage(event) {
  const next = normalizeLanguage(event.target.value);
  if (!next || next === language) return;
  language = next;
  try { localStorage.setItem(languageKey, language); } catch {}
  if (urlLanguage) {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  }
  translateControls();
  const keepArchive = !archive.hidden;
  if (keepArchive) showArchive({ focus: false });
  openEpisode(selected, { keepArchive });
}

translateControls();
for (const selector of languageSelectors) selector.addEventListener("change", changeLanguage);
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

function showRestoredProgress(resume = false) {
  available = release.available;
  if (!archive.hidden) showArchive({ focus: false });
  else if (selected >= available || (resume && !navigated)) {
    const next = firstUnread(release);
    if (selected !== next) openEpisode(next);
    else updateNavigation();
  } else updateNavigation();
}

function switchProfile(uid) {
  const next = uid ?? null;
  if (profile === next) return;
  const guest = !profile && next ? mergeProgress(release, readLocal(stateKey)) : null;
  profile = next;
  writeLocal(profileKey, profile);
  release = mergeProgress(guest, readLocal(progressKey(profile)));
  saveRelease(false);
  showRestoredProgress();
}

document.addEventListener("visibilitychange", checkNewEpisode);
if (!preview) setInterval(checkNewEpisode, 60_000);
openEpisode(preview ? 0 : firstUnread(release));
if (supportsAccounts) {
  import("./web-account.js?v=accounts3").then(({ startAccount }) => {
    account = startAccount({
      button: get("account-action"),
      status: get("account-status"),
      prompt: {
        panel: get("account-prompt"),
        title: get("account-prompt-title"),
        description: get("account-prompt-description"),
        action: get("account-prompt-action"),
        close: get("account-prompt-close")
      },
      text: key => copy[key],
      switchProfile,
      current() {
        refreshRelease();
        return release;
      },
      merge: mergeProgress,
      apply(saved, initial) {
        const merged = mergeProgress(saved, mergeProgress(release, readLocal(progressKey(profile))));
        const changed = JSON.stringify(release) !== JSON.stringify(merged);
        release = merged;
        saveRelease(false);
        if (JSON.stringify(saved) !== JSON.stringify(merged)) account?.queue();
        if (changed) showRestoredProgress(initial);
      }
    });
  }).catch(() => {});
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
