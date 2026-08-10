export function initFacts() {
  const funCards = document.querySelectorAll(".fun-fact-card");

  funCards.forEach((card) => {
    card.addEventListener("click", () => {
      funCards.forEach((c) => c.classList.remove("active-card"));
      card.classList.add("active-card");
    });
  });
}
