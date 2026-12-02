const filters = document.querySelector(".filters");
const papers = [...document.querySelectorAll("#paper-list li")];
const status = document.querySelector("#publication-status");

filters.hidden = false;

filters.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  const type = selected.dataset.filter;
  for (const paper of papers) {
    paper.hidden = type !== "all" && paper.dataset.kind !== type;
  }

  const count = papers.filter((paper) => !paper.hidden).length;
  status.textContent = `Showing ${count} of ${papers.length} publications.`;
});
