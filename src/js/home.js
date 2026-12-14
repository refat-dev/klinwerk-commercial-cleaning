/** Home page: renders data-driven sections, project drag-slider, tabs and testimonial rotator. */
import { services, projects, team, posts, serviceCard, projectCard, memberCard, postCard } from "./render.js";

document.getElementById("home-services").innerHTML = services.slice(0, 3).map(serviceCard).join("");
document.getElementById("home-team").innerHTML = team.map(memberCard).join("");
document.getElementById("home-posts").innerHTML = posts.map(postCard).join("");

/* Project slider: buttons + mouse drag + native touch swipe */
const track = document.getElementById("proj-track");
track.innerHTML = [...projects, ...projects.slice(0, 2)].map(projectCard).join("");
const step = () => track.firstElementChild.offsetWidth + 24;
document.getElementById("proj-next").onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
document.getElementById("proj-prev").onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
let down = false, startX = 0, startScroll = 0;
track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; startX = e.clientX; startScroll = track.scrollLeft; track.classList.add("dragging"); });
addEventListener("pointermove", (e) => { if (down) track.scrollLeft = startScroll - (e.clientX - startX); });
addEventListener("pointerup", () => { down = false; track.classList.remove("dragging"); });

/* Vertical tabs */
document.querySelectorAll("[data-tab]").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", b === btn));
  document.querySelectorAll("[role=tabpanel]").forEach((p) => (p.hidden = p.id !== `tab-${btn.dataset.tab}`));
}));

/* Testimonials: auto-rotating with dots */
const quotes = [
  ["Since switching to Klinwerk our sick days dropped noticeably. The hygiene reports are something our board actually reads.", "Katrin Vogel", "COO, Nordlicht Insurance"],
  ["They cleaned our new flagship overnight before launch day. Not a speck of dust, and they finished an hour early.", "David Lang", "Retail Director, Feldmann"],
  ["Reliable, discreet and genuinely friendly. Our patients notice the difference.", "Dr. Sara Klein", "City Dental Clinic"],
];
let qi = 0;
const wrap = document.getElementById("t-wrap"), dots = document.getElementById("t-dots");
dots.innerHTML = quotes.map((_, i) => `<button role="tab" aria-label="Testimonial ${i + 1}"></button>`).join("");
const showQ = (i) => {
  qi = i;
  wrap.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
  const [q, n, r] = quotes[i];
  wrap.innerHTML = `<blockquote>“${q}”</blockquote><p class="mt-4 mb-0"><b style="color:var(--teal)">${n}</b><br><small class="op">${r}</small></p>`;
  [...dots.children].forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-selected", k === i); });
};
[...dots.children].forEach((d, i) => (d.onclick = () => showQ(i)));
showQ(0);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => showQ((qi + 1) % quotes.length), 7000);
