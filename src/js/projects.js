/** Projects grid with animated category filter. */
import { projects, projectCard } from "./render.js";
const tags = ["All", ...new Set(projects.map((p) => p.tag))];
const grid = document.getElementById("p-grid"), filters = document.getElementById("p-filters");
const render = (tag) => {
  grid.innerHTML = projects.filter((p) => tag === "All" || p.tag === tag).map((p) => `<div class="col-md-6 col-lg-4">${projectCard(p).replace('class="proj"', 'class="proj w-100"')}</div>`).join("");
  grid.querySelectorAll(".proj").forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(30px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: i * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  filters.querySelectorAll("button").forEach((b) => { const on = b.dataset.t === tag; b.className = on ? "btn-pill" : "btn-outline-pill"; b.setAttribute("aria-pressed", on); });
};
filters.innerHTML = tags.map((t) => `<button data-t="${t}">${t}</button>`).join("");
filters.addEventListener("click", (e) => e.target.dataset.t && render(e.target.dataset.t));
render("All");
