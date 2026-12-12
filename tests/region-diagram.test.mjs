import test from "node:test";
import assert from "node:assert/strict";
import { regionalHistories } from "../regional-history-data.js";
import { diagramExamples } from "../region-diagram.js";

test("each regional diagram links to sourced milestones in every track", () => {
  assert.deepEqual(
    Object.keys(diagramExamples).sort(),
    regionalHistories.map(region => region.id).sort(),
  );

  for (const region of regionalHistories) {
    const selections = diagramExamples[region.id];
    assert.equal(selections.length, region.tracks.length, region.id);
    for (const [index, track] of region.tracks.entries()) {
      assert.ok(selections[index].length > 0, `${region.id}: empty diagram branch`);
      for (const id of selections[index]) {
        const milestone = track.milestones.find(item => item.id === id);
        assert.ok(milestone, `${region.id}: ${id} belongs to another track or is missing`);
        assert.ok(milestone.sources.length, `${region.id}: ${id} has no sources`);
      }
    }
  }
});
