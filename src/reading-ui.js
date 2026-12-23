// Shared building blocks for the five offline readings. Only bundled content
// goes into these templates. Form input and remote text are set via textContent.
export const tags = (values) =>
  `<div class="readingTags">${values.map((x) => `<span>${x}</span>`).join("")}</div>`;
export const poem = (text, label = "") =>
  `<div class="verse">${label ? `<b class="caption">${label}</b>` : ""}<p>${text}</p></div>`;
export const advice = (text, title = "") =>
  `<div class="readingAdvice">${title ? `<b class="caption">${title}</b>` : ""}<em>“${text}”</em></div>`;

export function meanings(text, sections) {
  return sections
    .map(
      ([key, label, color, icon]) => `<div class="surface readingBlock">
   <h3 class="caption" style="color:var(--${color})"><span aria-hidden="true">${icon}</span> ${label}</h3>
   <p>${text[key]}</p></div>`,
    )
    .join("");
}
export const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
