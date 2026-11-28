import { firebaseConfig } from "./firebase-config.js?v=accounts2";
import { FIRST_DAY_COUNT, localDay } from "./release.js?v=100tap4";

const storageKey = "bam-cho-vui:reading-retention-v1";
const milestoneEvents = { 1: "reader_return_day_2", 6: "reader_return_day_7" };

export function recordRead(state, day, slug, index) {
  if (!slug || state?.finished.includes(slug)) return state;
  const next = state ?? { firstDay: day, finished: [], milestones: [], pending: ["reader_first_read"] };
  const event = milestoneEvents[day - next.firstDay];
  return {
    ...next,
    finished: [...next.finished, slug],
    ...(index >= FIRST_DAY_COUNT && event && !next.milestones.includes(event) ? {
      milestones: [...next.milestones, event],
      pending: [...next.pending, event]
    } : {})
  };
}

export function createReaderRetention() {
  const measurementId = firebaseConfig.measurementId;
  let tag;
  let sending = false;
  let target;
  const read = () => {
    try { return JSON.parse(localStorage.getItem(storageKey)); } catch { return null; }
  };
  const write = state => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); return true; } catch { return false; }
  };

  function getTag() {
    if (!tag) tag = new Promise((resolve, reject) => {
      window.dataLayer ??= [];
      const send = function () { window.dataLayer.push(arguments); };
      send("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      send("js", new Date());
      send("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
      script.onload = () => resolve(send);
      script.onerror = () => {
        script.remove();
        reject(new Error("Analytics unavailable"));
      };
      document.head.append(script);
    }).catch(error => { tag = undefined; throw error; });
    return tag;
  }

  async function flush() {
    if (sending || !navigator.onLine || !measurementId || !read()?.pending.length) return;
    sending = true;
    try {
      const send = await getTag();
      if (!navigator.onLine) return;
      const state = read();
      if (!state?.pending.length) return;
      for (const event of state.pending) send("event", event, { send_to: measurementId });
      write({ ...state, pending: [] });
    } catch {
      // Keep the pending events for a later visit if the tag could not load.
    } finally {
      sending = false;
    }
  }

  const observer = new IntersectionObserver(entries => {
    const entry = entries.at(-1);
    if (document.hidden || !target || entry.target !== target.panel || !entry.target.isConnected
      || !entry.isIntersecting || entry.intersectionRatio < 0.5) return;
    observer.disconnect();
    const previous = read();
    const next = recordRead(previous, localDay(), target.slug, target.index);
    target = undefined;
    if (next !== previous && write(next)) void flush();
  }, { threshold: 0.5 });

  window.addEventListener("online", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (target?.panel.isConnected) {
      observer.unobserve(target.panel);
      observer.observe(target.panel);
    }
    void flush();
  });
  void flush();
  return {
    watch(panel, slug, index) {
      observer.disconnect();
      target = { panel, slug, index };
      observer.observe(panel);
    }
  };
}
