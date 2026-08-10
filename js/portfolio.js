"use strict";

function initPortfolioFilters() {
  const filters = document.querySelector("[data-filters]");
  if (!filters) return;

  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const items = [...document.querySelectorAll("[data-category]")];

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      items.forEach((item) => {
        const visible = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !visible);
      });
    });
  });
}

initPortfolioFilters();
