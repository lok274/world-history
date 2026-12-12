import { makeSourceList } from "./evidence-ui.js?v=evidence-1";

export function renderQuestion(id, question, sources, headingTag = "h3") {
  if (!question) return null;

  const form = document.createElement("form");
  form.className = "evidence-question";
  const heading = document.createElement(headingTag);
  heading.id = "question-" + id;
  heading.textContent = "試判斷";
  form.setAttribute("aria-labelledby", heading.id);
  const choices = document.createElement("fieldset");
  const prompt = document.createElement("legend");
  prompt.textContent = question.prompt;
  choices.append(prompt);
  for (const [index, answer] of question.options.entries()) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer-" + id;
    input.value = String(index);
    label.append(input, answer);
    choices.append(label);
  }
  const check = document.createElement("button");
  check.type = "submit";
  check.className = "secondary-button";
  check.textContent = "檢查答案";
  const feedback = document.createElement("p");
  feedback.className = "question-feedback";
  feedback.setAttribute("role", "status");
  const references = document.createElement("div");
  form.append(heading, choices, check, feedback, references);
  form.addEventListener("change", () => {
    feedback.textContent = "";
    references.replaceChildren();
  });
  form.addEventListener("submit", submitEvent => {
    submitEvent.preventDefault();
    const chosen = form.querySelector('input[type="radio"]:checked');
    if (!chosen) {
      feedback.textContent = "請先揀一個答案。";
      references.replaceChildren();
      return;
    }
    const correct = Number(chosen.value) === question.answerIndex;
    feedback.textContent = (correct ? "答啱。" : "再諗諗。") + question.explanation;
    references.replaceChildren(makeSourceList(question.sourceIds, sources));
  });
  return form;
}
