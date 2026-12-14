/** Small HTML renderers shared by several pages (cards are generated from data.js). */
import { services, projects, team, posts, icon } from "./data.js";

export const serviceCard = (s, i) => `
  <div class="col-md-6 col-lg-4"><article class="svc-card">
    <span class="num">0${i + 1}</span><span class="ico">${icon(s.icon, 32)}</span>
    <h3 class="h4 mt-4">${s.name}</h3><p class="op">${s.text}</p>
    <a href="/service.html?s=${s.slug}">View more →</a>
  </article></div>`;

export const projectCard = (p) => `
  <article class="proj"><div class="art" style="background:linear-gradient(140deg, ${p.color}, #0E3B43)">
    <svg viewBox="0 0 400 500" width="100%" height="100%" aria-hidden="true"><circle cx="320" cy="90" r="70" fill="#fff" opacity=".12"/><rect x="60" y="140" width="200" height="260" rx="20" fill="#fff" opacity=".1"/><path d="M90 220h140M90 260h100M90 300h120" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/></svg></div>
    <div class="cap"><div><b class="d-block fs-5">${p.title}</b><small class="op">${p.place} · ${p.tag}</small></div><a class="go" href="/projects.html" aria-label="View ${p.title}">→</a></div></article>`;

export const memberCard = (m) => `
  <div class="col-6 col-lg-3"><div class="member"><div class="ph" style="background:${m.color}">${m.name.split(" ").map((x) => x[0]).join("")}</div><h3>${m.name}</h3><p class="op small">${m.role}</p></div></div>`;

export const postCard = (p, i) => `
  <div class="col-md-6 col-lg-4"><a class="post-card" href="/post.html?p=${p.slug}"><div class="img" style="background:${["#0E3B43", "#F7A600", "#2E7D74"][i % 3]}"><i></i></div>
    <p class="small op mt-3 mb-0">${p.date} · ${p.tag}</p><h3>${p.title}</h3></a></div>`;

export { services, projects, team, posts };
