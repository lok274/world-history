import { figuresAsia } from "./figures-data-asia.js?v=regions-seven-1";
import { figuresAfricaEuropeOceania } from "./figures-data-africa-europe-oceania.js?v=regions-seven-1";
import { figuresAmericas } from "./figures-data-americas.js?v=regions-seven-1";

export const figures = [...figuresAsia, ...figuresAfricaEuropeOceania, ...figuresAmericas];

export const figuresByEvent = new Map();
export const figuresByMilestone = new Map();
for (const figure of figures) {
  for (const relation of figure.relatedEvents) {
    const linked = figuresByEvent.get(relation.id) ?? [];
    linked.push({ figure, relation: relation.relation });
    figuresByEvent.set(relation.id, linked);
  }
  for (const relation of figure.relatedMilestones) {
    const linked = figuresByMilestone.get(relation.id) ?? [];
    linked.push({ figure, relation: relation.relation });
    figuresByMilestone.set(relation.id, linked);
  }
}
