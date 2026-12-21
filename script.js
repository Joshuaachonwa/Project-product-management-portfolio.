// Filter the portfolio by professional work or case studies.
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-kind]");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    projectCards.forEach(card => {
      card.hidden = selected !== "all" && card.dataset.kind !== selected;
    });
  });
});
