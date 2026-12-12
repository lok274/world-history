import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { events } from "../events.js";
import { figures } from "../figures.js";
import { earlyMaps } from "../map-data-early.js";
import { lateMaps } from "../map-data-late.js";
import { regionalHistories } from "../regional-history-data.js";
import { landSource, paintingSource } from "../site-sources.js";
import { sourceReviews } from "../source-reviews.js";

test("every current URL has one review and no superseded link is cited", () => {
  const maps = Object.values({ ...earlyMaps, ...lateMaps });
  const cited = [...events, ...figures, ...maps, ...regionalHistories].flatMap(item => item.sources);
  const urls = new Set([...cited, landSource, paintingSource].map(source => source.url));
  const seen = new Set();
  for (const { url, status, note } of sourceReviews) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(!seen.has(url), "duplicate review " + url);
    seen.add(url);
    assert.ok(note?.trim(), "missing review note " + url);
    assert.ok(["checked", "partial", "replaced"].includes(status), status);
    assert.equal(urls.has(url), status !== "replaced", "citation and review differ " + url);
  }
  for (const url of urls) assert.ok(seen.has(url), "unreviewed citation " + url);
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.ok(html.includes('href="' + paintingSource.url + '"'));
});

test("regional sources are linked to a specific milestone", () => {
  for (const region of regionalHistories) {
    const used = new Set(region.tracks.flatMap(track => track.milestones.flatMap(item => item.sources)));
    assert.deepEqual(new Set(region.sources.map(source => source.id)), used, region.id);
  }
});

test("disputed dates and identifications include an explanation in the article", () => {
  const articles = new Map(regionalHistories.flatMap(region =>
    region.tracks.flatMap(track => track.milestones.map(m => [m.id, m]))));
  for (const id of ["china-xia", "china-shang", "china-zhou", "east-asia-jomon-yayoi",
    "americas-wounded-knee", "central-asia-kazakh-khanate", "southeast-asia-banchiang"]) {
    assert.ok(articles.get(id)?.caveat?.trim(), id);
  }
});
