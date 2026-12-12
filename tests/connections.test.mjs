import test from "node:test";
import assert from "node:assert/strict";
import {
  connections, nodes, linksFor, otherId, sourcesFor, guides, readSelection,
} from "../connections-model.js";
import { events } from "../events.js";
import { figures } from "../figures.js";
import { regionalHistories } from "../regional-history-data.js";
import { sourceReviews } from "../source-reviews.js";

const pair = (a, b) => [a, b].sort().join("/");
const linkedPairs = new Set(connections.map(edge => pair(edge.from, edge.to)));
const checked = new Set(sourceReviews.filter(review => review.status === "checked").map(review => review.url));
const regions = new Map();
const originals = new Map(events.map(event => [event.id, event.sources]));
for (const figure of figures) originals.set("person-" + figure.id, figure.sources);
for (const region of regionalHistories) {
  for (const track of region.tracks) {
    for (const milestone of track.milestones) {
      regions.set(milestone.id, region.id);
      originals.set(milestone.id, region.sources.filter(source => milestone.sources.includes(source.id)));
    }
  }
}

test("each connection joins two different nodes once, including in reverse", () => {
  const seen = new Set();
  for (const edge of connections) {
    const key = pair(edge.from, edge.to);
    assert.notEqual(edge.from, edge.to, key);
    assert.ok(!seen.has(key), "duplicate connection " + key);
    seen.add(key);
    assert.ok(["influence", "exchange", "context", "comparison"].includes(edge.kind), key);
    assert.ok(edge.title?.trim() && edge.explanation?.trim(), key);
    for (const id of [edge.from, edge.to]) assert.ok(nodes.has(id), "missing node " + id);
  }
});

test("all existing event and figure links and all ten regional histories are represented", () => {
  for (const event of events) {
    for (const id of event.related) assert.ok(linkedPairs.has(pair(event.id, id)), pair(event.id, id));
  }
  for (const figure of figures) {
    for (const link of [...figure.relatedEvents, ...figure.relatedMilestones]) {
      const key = pair("person-" + figure.id, link.id);
      assert.ok(linkedPairs.has(key), key);
    }
  }
  const covered = new Set(connections.flatMap(edge => [edge.from, edge.to])
    .filter(id => regions.has(id)).map(id => regions.get(id)));
  assert.equal(covered.size, 10);
  assert.deepEqual(covered, new Set(regionalHistories.map(region => region.id)));
});

test("nodes use the sources of the specific event, person or milestone", () => {
  for (const [id, node] of nodes) {
    assert.equal(node.id, id);
    assert.ok(node.title?.trim() && node.date?.trim() && node.group && node.href?.trim(), id);
    assert.ok(originals.has(id), "unexpected node " + id);
    assert.ok(Array.isArray(node.sources), id);
    const allowed = new Map(originals.get(id).map(source => [source.id, source.url]));
    for (const source of node.sources) {
      assert.ok(allowed.has(source.id), id + " cannot use " + source.id);
      assert.equal(source.url, allowed.get(source.id), id + "/" + source.id);
    }
  }
});

test("each endpoint cites checked evidence and shared URLs appear only once", () => {
  for (const edge of connections) {
    const key = pair(edge.from, edge.to);
    const citedNodes = new Set();
    const urls = new Set();
    for (const [nodeId, sourceId] of edge.sources) {
      const source = nodes.get(nodeId)?.sources.find(entry => entry.id === sourceId);
      assert.ok(source, key + " cannot resolve " + nodeId + "/" + sourceId);
      assert.ok(checked.has(source.url), key + " cites unchecked source " + source.url);
      citedNodes.add(nodeId);
      urls.add(source.url);
    }
    assert.deepEqual(citedNodes, new Set([edge.from, edge.to]), key);
    const resolved = sourcesFor(edge);
    assert.equal(resolved.length, urls.size, "duplicate or missing source for " + key);
    assert.deepEqual(new Set(resolved.map(source => source.url)), urls, key);
  }
});

test("both endpoints expose the same links without reversing an influence", () => {
  const direction = edge => [edge.from, edge.to, edge.kind].join("/");
  for (const id of new Set(connections.flatMap(edge => [edge.from, edge.to]))) {
    const expected = connections.filter(edge => edge.from === id || edge.to === id).map(direction);
    const links = linksFor(id);
    assert.deepEqual(links.map(direction).sort(), expected.sort(), id);
    for (const edge of links) {
      const target = edge.from === id ? edge.to : edge.from;
      assert.equal(otherId(edge, id), target);
      const selection = readSelection("#" + id + "/" + target);
      assert.equal(selection.root, id);
      assert.equal(selection.target, target);
      assert.equal(selection.guide, undefined);
    }
  }
  const reverse = readSelection("#haitian-revolution/atlantic-slave-trade");
  const cause = linksFor(reverse.root).find(edge => otherId(edge, reverse.root) === reverse.target);
  assert.equal(cause.kind, "influence");
  assert.equal(cause.from, "atlantic-slave-trade");
  assert.equal(cause.to, "haitian-revolution");
});

test("every guide step selects a real connection with one-based numbering", () => {
  assert.equal(new Set(guides.map(guide => guide.id)).size, guides.length);
  assert.equal(readSelection("#guide/silver/1").guide?.id, "silver");
  for (const guide of guides) {
    assert.ok(guide.id && guide.title?.trim() && guide.steps.length >= 2);
    for (let step = 1; step < guide.steps.length; step++) {
      const hash = "#guide/" + guide.id + "/" + step;
      const [root, target] = guide.steps.slice(step - 1, step + 1);
      assert.ok(linkedPairs.has(pair(root, target)), hash);
      const selected = readSelection(hash);
      assert.equal(selected.guide?.id, guide.id, hash);
      assert.equal(selected.step, step, hash);
      assert.equal(selected.root, root, hash);
      assert.equal(selected.target, target, hash);
    }
  }
});

test("hash navigation uses a valid neighbour and falls back when a selection is missing", () => {
  const silver = readSelection("#potosi/manila-galleons");
  assert.equal(silver.root, "potosi");
  assert.equal(silver.target, "manila-galleons");
  for (const hash of ["", "#", "#missing-event", "#missing-event/zheng-he"]) {
    const { root, target } = readSelection(hash);
    assert.equal(root, "potosi", hash);
    assert.ok(linkedPairs.has(pair(root, target)), hash);
  }
  for (const id of ["potosi", "zheng-he", "person-tupaia"]) {
    const first = otherId(linksFor(id)[0], id);
    for (const hash of ["#" + id, "#" + id + "/missing-node", "#" + id + "/" + id]) {
      const { root, target } = readSelection(hash);
      assert.equal(root, id, hash);
      assert.equal(target, first, hash);
    }
  }
});
