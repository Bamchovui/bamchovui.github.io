import assert from "node:assert/strict";
import { episodes } from "./scenes.js";
import { supportsProp } from "./season-art.js";
import { deviceLanguage, hasEnglish, speakerName, storyFor } from "./locale.js";
import { FIRST_DAY_COUNT, firstUnread, localDay, releaseState } from "./release.js";

assert.ok(episodes.length >= 50);
assert.equal(new Set(episodes.map(({ slug }) => slug)).size, episodes.length);

for (const episode of episodes) {
  assert.ok(episode.title && episode.room >= 1 && episode.room <= 7, episode.slug);
  assert.equal(episode.panels.length, 3, episode.slug);
  assert.ok(hasEnglish(episode), "Missing or incomplete English: " + episode.slug);
  const translated = storyFor(episode, "en");
  assert.equal(translated.language, "en");
  assert.equal(translated.panels.length, 3);
  assert.notEqual(translated.title, episode.title, episode.slug);
  for (const panel of episode.panels) {
    assert.ok(panel.description && panel.lines.length, episode.slug);
    for (const prop of panel.drawing?.props ?? []) assert.ok(supportsProp(prop.kind), prop.kind);
  }
}
assert.equal(deviceLanguage("vi-VN"), "vi");
assert.equal(deviceLanguage("en-US"), "en");
assert.equal(deviceLanguage("es"), "en");
assert.equal(speakerName("Cục Lười", "en"), "Lazy");
assert.equal(storyFor({ ...episodes[0], english: null }, "en").language, "vi");

assert.equal(localDay(new Date(2026, 11, 1)) - localDay(new Date(2026, 10, 30)), 1);
const start = localDay(new Date(2026, 10, 27));
const first = releaseState(undefined, start, episodes.length);
assert.equal(first.available, FIRST_DAY_COUNT);
assert.equal(firstUnread(first), 0);
assert.equal(firstUnread({ ...first, seen: [0, 1] }), 2);
assert.equal(releaseState(first, start, 50).available, 3);
assert.equal(releaseState(first, start + 1, 50).available, 4);
assert.equal(releaseState(first, start + 2, 50).available, 5);
assert.equal(releaseState(first, start + 46, 50).available, 49);
assert.equal(releaseState(first, start + 47, 50).available, 50);
assert.equal(releaseState(first, start + 98, 50).available, 50);
assert.equal(releaseState({ ...first, available: 7 }, start - 1, 50).available, 7);

console.log(`${episodes.length} truyện, ${episodes.length * 3} khung và lịch mở tập hợp lệ.`);
