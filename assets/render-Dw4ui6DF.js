import{b as l,c as o,d as i,i as t,e as c,f as e,a as d}from"./images-BjWMfoVO.js";const v=(s,a)=>`
  <div class="col-md-6 col-lg-4"><article class="svc-card">
    <div class="svc-photo">${l(i[s.slug],{w:600,ratio:.55,sizes:"(max-width: 992px) 100vw, 33vw"})}</div>
    <span class="num">0${a+1}</span><span class="ico">${t(s.icon,32)}</span>
    <h3 class="h4 mt-4">${s.name}</h3><p class="op">${s.text}</p>
    <a href="/service.html?s=${s.slug}">View more →</a>
  </article></div>`,p=s=>`
  <article class="proj"><div class="art" style="background:linear-gradient(140deg, ${s.color}, #0E3B43)">
    ${l(e[d.indexOf(s)],{w:600,ratio:1.25,sizes:"(max-width: 768px) 90vw, 380px"})}</div>
    <div class="cap"><div><b class="d-block fs-5">${s.title}</b><small class="op">${s.place} · ${s.tag}</small></div><a class="go" href="/projects.html" aria-label="View ${s.title}">→</a></div></article>`,m=s=>`
  <div class="col-6 col-lg-3"><div class="member"><div class="ph" style="background:${s.color}">${c[s.name]?l(c[s.name],{w:400,ratio:1.33,sizes:"(max-width: 992px) 50vw, 25vw"}):s.name.split(" ").map(a=>a[0]).join("")}</div><h3>${s.name}</h3><p class="op small">${s.role}</p></div></div>`,h=(s,a)=>`
  <div class="col-md-6 col-lg-4"><a class="post-card" href="/post.html?p=${s.slug}"><div class="img" style="background:${["#0E3B43","#F7A600","#2E7D74"][a%3]}">${l(o[s.slug],{w:640,ratio:.6,sizes:"(max-width: 992px) 100vw, 33vw"})}</div>
    <p class="small op mt-3 mb-0">${s.date} · ${s.tag}</p><h3>${s.title}</h3></a></div>`;export{p as a,m,h as p,v as s};
