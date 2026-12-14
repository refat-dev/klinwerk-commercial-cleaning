/** Small HTML renderers shared by several pages (cards are generated from data.js). */
import { services, projects, team, posts, icon } from "./data.js";
import { photo, servicePhotos, projectPhotos, teamPhotos, postPhotos } from "./images.js";

export const serviceCard = (s, i) => `
  <div class="col-md-6 col-lg-4"><article class="svc-card">
    <div class="svc-photo">${photo(servicePhotos[s.slug], { w: 600, ratio: 0.55, sizes: "(max-width: 992px) 100vw, 33vw" })}</div>
    <span class="num">0${i + 1}</span><span class="ico">${icon(s.icon, 32)}</span>
    <h3 class="h4 mt-4">${s.name}</h3><p class="op">${s.text}</p>
    <a href="/service.html?s=${s.slug}">View more →</a>
  </article></div>`;

export const projectCard = (p) => `
  <article class="proj"><div class="art" style="background:linear-gradient(140deg, ${p.color}, #0E3B43)">
    ${photo(projectPhotos[projects.indexOf(p)], { w: 600, ratio: 1.25, sizes: "(max-width: 768px) 90vw, 380px" })}</div>
    <div class="cap"><div><b class="d-block fs-5">${p.title}</b><small class="op">${p.place} · ${p.tag}</small></div><a class="go" href="/projects.html" aria-label="View ${p.title}">→</a></div></article>`;

export const memberCard = (m) => `
  <div class="col-6 col-lg-3"><div class="member"><div class="ph" style="background:${m.color}">${teamPhotos[m.name] ? photo(teamPhotos[m.name], { w: 400, ratio: 1.33, sizes: "(max-width: 992px) 50vw, 25vw" }) : m.name.split(" ").map((x) => x[0]).join("")}</div><h3>${m.name}</h3><p class="op small">${m.role}</p></div></div>`;

export const postCard = (p, i) => `
  <div class="col-md-6 col-lg-4"><a class="post-card" href="/post.html?p=${p.slug}"><div class="img" style="background:${["#0E3B43", "#F7A600", "#2E7D74"][i % 3]}">${photo(postPhotos[p.slug], { w: 640, ratio: 0.6, sizes: "(max-width: 992px) 100vw, 33vw" })}</div>
    <p class="small op mt-3 mb-0">${p.date} · ${p.tag}</p><h3>${p.title}</h3></a></div>`;

export { services, projects, team, posts };
