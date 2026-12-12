import test from "node:test";
import assert from "node:assert/strict";
import { regionalHistories } from "../regional-history-data.js";

const expected = new Set([
  "china", "americas", "east-asia", "southeast-asia", "south-asia",
  "west-asia", "central-asia", "africa", "europe", "oceania",
]);

test("regional histories cover ten distinct areas with traceable milestones", () => {
  const milestoneIds = new Set();

  for (const region of regionalHistories) {
    assert.ok(region.title?.trim() && region.period?.trim() && region.introduction?.trim(), region.id);
    assert.ok(region.scopeNote?.trim(), region.id + ": missing scope note");
    assert.ok(region.tracks?.length, region.id + ": missing tracks");
    const sourceIds = new Set(region.sources.map(source => source.id));
    assert.equal(sourceIds.size, region.sources.length, region.id + ": duplicate source ID");
    for (const source of region.sources) {
      assert.ok(source.id && source.label && source.url.startsWith("https://"), region.id + ": invalid source");
      assert.ok(["primary", "research", "reference"].includes(source.kind), region.id + ": invalid source kind");
    }

    let count = 0;
    for (const track of region.tracks) {
      assert.ok(track.title?.trim() && track.subtitle?.trim(), region.id + ": incomplete track");
      assert.ok(track.milestones?.length, region.id + ": empty track");
      for (const milestone of track.milestones) {
        count += 1;
        assert.ok(milestone.date?.trim() && milestone.title?.trim() && milestone.summary?.trim() && milestone.detail?.trim(),
          region.id + ": incomplete milestone");
        const paragraphs = milestone.detail.split(/\n\s*\n/);
        assert.ok(paragraphs.length >= 2 && paragraphs.every(part => part.trim()), milestone.id + ": missing paragraphs");
        assert.ok(milestone.sources?.length, region.id + ": milestone lacks sources");
        for (const id of milestone.sources) assert.ok(sourceIds.has(id), region.id + ": unknown source " + id);
        assert.match(milestone.id, /^[a-z0-9-]+$/, region.id + ": milestone needs an ID");
        assert.ok(!milestoneIds.has(milestone.id), region.id + ": duplicate milestone ID " + milestone.id);
        milestoneIds.add(milestone.id);
      }
    }
    assert.ok(count >= 8, region.id + ": fewer than eight milestones");
  }
  assert.deepEqual(new Set(regionalHistories.map(region => region.id)), expected);
  assert.equal(regionalHistories.length, expected.size);
  assert.equal(milestoneIds.size, 144);
});
