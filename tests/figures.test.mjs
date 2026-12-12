import test from "node:test";
import assert from "node:assert/strict";
import { figures } from "../figures.js";
import { events } from "../events.js";
import { regionalHistories } from "../regional-history-data.js";

const regions = new Set(["east-asia", "southeast-asia", "south-asia", "west-asia", "africa", "europe", "americas", "oceania"]);
const eventIds = new Set(events.map(event => event.id));
const milestoneIds = new Set(regionalHistories.flatMap(region =>
  region.tracks.flatMap(track => track.milestones.map(milestone => milestone.id).filter(Boolean)),
));

test("nineteen figure stories cover eight regions with traceable evidence and working links", () => {
  assert.equal(figures.length, 19);
  assert.equal(new Set(figures.map(figure => figure.id)).size, figures.length);
  assert.deepEqual(new Set(figures.map(figure => figure.region)), regions);

  for (const figure of figures) {
    assert.match(figure.id, /^[a-z0-9-]+$/);
    assert.ok(figure.name?.trim() && figure.years?.trim() && figure.summary?.trim(), figure.id);
    assert.deepEqual(figure.sections.map(section => section.heading), ["處境", "行動", "影響與史料限制"], figure.id);
    const sourceIds = new Set(figure.sources.map(source => source.id));
    assert.equal(sourceIds.size, figure.sources.length, figure.id + ": duplicate source");
    for (const source of figure.sources) {
      assert.ok(source.id && source.label && source.url.startsWith("https://"), figure.id + ": invalid source");
      assert.ok(["primary", "research", "reference"].includes(source.kind), figure.id + ": invalid source kind");
    }
    for (const section of figure.sections) {
      assert.ok(section.text?.trim(), figure.id + ": empty story section");
      const paragraphs = section.text.split(/\n\s*\n/);
      assert.ok(paragraphs.length >= 2 && paragraphs.length <= 3 && paragraphs.every(p => p.trim()),
        figure.id + ": each story section needs two or three paragraphs");
      assert.ok(section.evidence?.length, figure.id + ": section lacks evidence");
      for (const claim of section.evidence) {
        assert.ok(section.text.includes(claim.excerpt), figure.id + ": excerpt absent from story text");
        assert.ok(claim.note?.trim() && claim.sourceIds?.length, figure.id + ": evidence note or source missing");
        for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), figure.id + ": unknown evidence source " + id);
      }
    }
    const question = figure.question;
    assert.ok(question?.prompt?.trim() && question.explanation?.trim(), figure.id + ": incomplete question");
    assert.equal(question.options?.length, 3, figure.id + ": question needs three options");
    assert.ok(question.options.every(option => option.trim()), figure.id + ": empty answer option");
    assert.ok(Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < 3,
      figure.id + ": invalid correct answer");
    assert.ok(question.sourceIds?.length, figure.id + ": question has no source");
    for (const id of question.sourceIds) assert.ok(sourceIds.has(id), figure.id + ": unknown question source " + id);
    for (const link of figure.relatedEvents) {
      assert.ok(eventIds.has(link.id), figure.id + ": unknown event " + link.id);
      assert.ok(["direct", "context"].includes(link.relation), figure.id + ": invalid event relation");
    }
    for (const link of figure.relatedMilestones) {
      assert.ok(milestoneIds.has(link.id), figure.id + ": unknown milestone " + link.id);
      assert.ok(["direct", "context"].includes(link.relation), figure.id + ": invalid milestone relation");
    }
  }
});
