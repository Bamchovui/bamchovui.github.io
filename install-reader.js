const dismissedKey = "bam-cho-vui:install-dismissed";
const installedKey = "bam-cho-vui:install-accepted";

export function mobileInstallPlatform(userAgent, platform, touchPoints) {
  if (/iPhone|iPad|iPod/i.test(userAgent) || (platform === "MacIntel" && touchPoints > 1)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return null;
}

export function startInstallPrompt() {
  const platform = mobileInstallPlatform(navigator.userAgent, navigator.platform, navigator.maxTouchPoints);
  if (!platform) return;
  const standalone = window.matchMedia("(display-mode: standalone)");
  const get = key => document.getElementById("install-" + key);
  const card = get("card");
  const close = get("close");
  const reopen = get("reopen");
  const action = get("action");
  const help = get("help");
  const guide = get(platform);
  let deferred;
  let guideOpen = false;
  let dismissed = saved(dismissedKey);
  let installed = saved(installedKey);

  function saved(key) {
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  }

  function remember(key, value) {
    try {
      if (value) localStorage.setItem(key, "1");
      else localStorage.removeItem(key);
    } catch {}
  }

  function render() {
    const visible = !installed && !standalone.matches && !navigator.standalone;
    card.hidden = !visible || dismissed;
    reopen.hidden = !visible || !dismissed;
    action.hidden = !deferred;
    help.hidden = Boolean(deferred);
    guide.hidden = !guideOpen || Boolean(deferred);
    help.setAttribute("aria-expanded", String(!guide.hidden));
  }

  function dismiss(restoreFocus = false) {
    dismissed = true;
    guideOpen = false;
    remember(dismissedKey, true);
    render();
    if (restoreFocus) reopen.focus();
  }

  function markInstalled() {
    installed = true;
    deferred = undefined;
    remember(installedKey, true);
    render();
  }

  window.addEventListener("beforeinstallprompt", event => {
    if (platform !== "android") return;
    event.preventDefault();
    installed = false;
    remember(installedKey, false);
    deferred = event;
    render();
  });
  window.addEventListener("appinstalled", markInstalled);
  standalone.addEventListener?.("change", render);

  action.addEventListener("click", async () => {
    if (!deferred || action.disabled) return;
    const prompt = deferred;
    action.disabled = true;
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") markInstalled();
      else dismiss(true);
    } catch {
      guideOpen = true;
    } finally {
      if (deferred === prompt) deferred = undefined;
      action.disabled = false;
      render();
      if (guideOpen && !help.hidden) help.focus();
    }
  });

  help.setAttribute("aria-controls", guide.id);
  help.addEventListener("click", () => {
    guideOpen = !guideOpen;
    render();
  });
  close.addEventListener("click", () => dismiss(true));
  reopen.addEventListener("click", () => {
    dismissed = false;
    guideOpen = !deferred;
    render();
    (deferred ? action : help).focus();
  });
  render();
}
