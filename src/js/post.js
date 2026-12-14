import { posts } from "./data.js";
const p = posts.find((x) => x.slug === new URLSearchParams(location.search).get("p"));
if (!p) location.replace(import.meta.env.BASE_URL + "404.html");
else {
  document.title = `${p.title} · Klinwerk`;
  document.getElementById("po-meta").textContent = `${p.date} · ${p.tag}`;
  document.getElementById("po-title").textContent = p.title;
  document.getElementById("po-body").innerHTML = p.body.map((b) => `<p>${b}</p>`).join("");
}
