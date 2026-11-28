import assert from "node:assert/strict";
import { episodes } from "./scenes.js";
import { supportsProp } from "./season-art.js";
import { deviceLanguage, hasEnglish, speakerName, storyFor } from "./locale.js";
import { FIRST_DAY_COUNT, daysUntil, firstUnread, localDay, mergeRelease, releaseState } from "./release.js";
import { recordRead } from "./reader-retention.js";

assert.equal(episodes.length, 100);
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
assert.equal(releaseState(first, start + 1, 100).available, 5);
assert.equal(releaseState(first, start + 2, 100).available, 7);
assert.equal(releaseState(first, start + 48, 100).available, 99);
assert.equal(releaseState(first, start + 49, 100).available, 100);
assert.equal(releaseState(first, start + 98, 100).available, 100);
assert.equal(releaseState({ ...first, available: 7 }, start - 1, 50).available, 7);
assert.equal(daysUntil(first, start, 3), 1);
assert.equal(daysUntil(first, start, 4), 1);
assert.equal(daysUntil(first, start, 5), 2);
const migrated = releaseState({ start: start - 200, available: 50, seen: [0, 49] }, start, 100);
assert.equal(migrated.available, 50);
assert.deepEqual(migrated.seen, [0, 49]);
assert.equal(releaseState(migrated, start + 1, 100).available, 52);
assert.equal(releaseState({ start: start - 5, available: 5, seen: [4] }, start, 100).available, 8);

const newDevice = { ...releaseState(null, start + 1, 100), seen: [0, 2] };
const account = { ...releaseState(migrated, start + 1, 100), seen: [1, 49, 50] };
const restored = mergeRelease(newDevice, account, start + 1, 100);
assert.equal(restored.start, migrated.start);
assert.equal(restored.paceStart, migrated.paceStart);
assert.equal(restored.paceCount, 50);
assert.equal(restored.available, 52);
assert.deepEqual(restored.seen, [0, 1, 2, 49, 50]);
assert.equal(firstUnread(restored), 3);
assert.equal(releaseState(restored, start + 2, 100).available, 54);
assert.deepEqual(mergeRelease(account, newDevice, start + 1, 100), restored);
assert.deepEqual(mergeRelease(restored, account, start + 1, 100), restored);
assert.equal(mergeRelease(null, null, start, 100).available, 3);
const clockWasAhead = { ...account, available: 58, seen: [57] };
assert.equal(mergeRelease(restored, clockWasAhead, start, 100).available, 58);

let retention = recordRead(null, start, "first", 0);
assert.deepEqual(retention.pending, ["reader_first_read"]);
assert.equal(recordRead(retention, start + 1, "first", 0), retention);
retention = recordRead(retention, start + 1, "initial-episode", 2);
assert.deepEqual(retention.milestones, []);
retention = recordRead(retention, start + 1, "unlocked-day-two", 3);
retention = recordRead(retention, start + 1, "another-day-two", 4);
retention = recordRead(retention, start + 5, "before-day-seven", 5);
assert.deepEqual(retention.milestones, ["reader_return_day_2"]);
assert.equal(recordRead(retention, start + 6, "before-day-seven", 5), retention);
retention = recordRead(retention, start + 6, "unlocked-day-seven", 6);
assert.deepEqual(retention.pending, ["reader_first_read", "reader_return_day_2", "reader_return_day_7"]);

console.log(`${episodes.length} truyện, ${episodes.length * 3} khung và lịch mở tập hợp lệ.`);
