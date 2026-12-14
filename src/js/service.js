/** Service detail: renders the service named by ?s=…; unknown slugs redirect to the 404 page. */
import { services, icon } from "./data.js";
import { photo, servicePhotos } from "./images.js";
const s = services.find((x) => x.slug === new URLSearchParams(location.search).get("s"));
if (!s) location.replace(import.meta.env.BASE_URL + "404.html");
else {
  document.title = `${s.name} · Klinwerk`;
  document.querySelector('meta[name="description"]').content = s.text;
  document.getElementById("s-crumb").textContent = s.name;
  document.getElementById("s-title").textContent = s.name;
  document.getElementById("s-text").textContent = s.text;
  document.getElementById("s-photo").innerHTML = photo(servicePhotos[s.slug], { w: 1000, ratio: 0.45, sizes: "(max-width: 992px) 100vw, 760px", eager: true });
  document.getElementById("s-book").href = `/booking.html?service=${encodeURIComponent(s.name)}`;
  document.getElementById("s-points").innerHTML = s.points.map((p) => `<li class="col-sm-6"><div class="info-card d-flex gap-3 align-items-center py-3"><span style="color:var(--sun)">${icon("check", 22)}</span>${p}</div></li>`).join("");
  document.getElementById("s-others").innerHTML = services.map((o) => `<li><a class="d-block py-2 ${o.slug === s.slug ? "fw-bold" : ""}" style="color:var(--teal)" href="/service.html?s=${o.slug}">${o.name} →</a></li>`).join("");
}
