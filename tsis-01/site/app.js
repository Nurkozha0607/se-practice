"use strict";
const skills = ["Python", "C++", "SQL", "HTML", "CSS"];
let language = "en";
let searchState = "initial";
let matchingSkills = skills;
const form = document.getElementById("skill-form");
const input = document.getElementById("skill-query");
const list = document.getElementById("skill-list");
const feedback = document.getElementById("feedback");
function renderSkills() {
  list.replaceChildren(...matchingSkills.map(skill => {
    const item = document.createElement("li");
    item.textContent = skill;
    return item;
  }));
  const dictionary = translations[language];
  const message = searchState === "initial" ? "" :
    searchState === "count" ? dictionary.count.replace("{count}", matchingSkills.length) :
    dictionary[searchState];
  feedback.textContent = message;
  feedback.classList.toggle("error", searchState === "empty");
  input.setAttribute("aria-invalid", String(searchState === "empty"));
}
function setLanguage(next) {
  const activeSection = document.querySelector("section" + (location.hash.match(/^#[a-z]+$/) ? location.hash : "#home"));
  if (!Object.prototype.hasOwnProperty.call(translations, next)) return;
  language = next;
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.title = dictionary.title;
  document.querySelector('meta[name="description"]').content = dictionary.description;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = dictionary[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", dictionary[el.dataset.i18nAria]); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = dictionary[el.dataset.i18nPlaceholder]; });
  document.querySelectorAll("[data-lang]").forEach(button => { button.setAttribute("aria-pressed", String(button.dataset.lang === language)); });
  renderSkills();
  updateHeaderHeight();
  if (activeSection && location.hash) activeSection.scrollIntoView({ behavior: "auto", block: "start" });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const query = input.value.trim().toLowerCase();
  if (!query) {
    searchState = "empty";
    matchingSkills = skills;
  } else {
    matchingSkills = skills.filter(skill => skill.toLowerCase().includes(query));
    searchState = matchingSkills.length ? "count" : "noResults";
  }
  renderSkills();
});
document.getElementById("reset-search").addEventListener("click", () => {
  input.value = "";
  searchState = "all";
  matchingSkills = skills;
  renderSkills();
});
document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
const header = document.querySelector(".header");
function updateHeaderHeight() {
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
}
window.addEventListener("resize", updateHeaderHeight);
if ("ResizeObserver" in window) new ResizeObserver(updateHeaderHeight).observe(header);
updateHeaderHeight();
setLanguage("en");
