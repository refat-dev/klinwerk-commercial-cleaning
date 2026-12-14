import{b as a,c,d as o,i,e as t,f as e,a as d}from"./images-DiDmo_We.js";const v=(s,l)=>`
  <div class="col-md-6 col-lg-4"><article class="svc-card">
    <div class="svc-photo">${a(o[s.slug],{w:600,ratio:.55,sizes:"(max-width: 992px) 100vw, 33vw"})}</div>
    <span class="num">0${l+1}</span><span class="ico">${i(s.icon,32)}</span>
    <h3 class="h4 mt-4">${s.name}</h3><p class="op">${s.text}</p>
    <a href="/service.html?s=${s.slug}">View more →</a>
  </article></div>`,p=s=>`
  <article class="proj"><div class="art" style="background:linear-gradient(140deg, ${s.color}, #0E3B43)">
    ${a(e[d.indexOf(s)],{w:600,ratio:1.25,sizes:"(max-width: 768px) 90vw, 380px"})}</div>
    <div class="cap"><div><b class="d-block fs-5">${s.title}</b><small class="op">${s.place} · ${s.tag}</small></div><a class="go" href="/projects.html" aria-label="View ${s.title}">→</a></div></article>`,m=s=>`
  <div class="col-6 col-lg-3"><div class="member"><div class="ph" style="background:${s.color}">${a(t[s.name],{w:400,ratio:1.33,sizes:"(max-width: 992px) 50vw, 25vw"})}</div><h3>${s.name}</h3><p class="op small">${s.role}</p></div></div>`,h=(s,l)=>`
  <div class="col-md-6 col-lg-4"><a class="post-card" href="/post.html?p=${s.slug}"><div class="img" style="background:${["#0E3B43","#F7A600","#2E7D74"][l%3]}">${a(c[s.slug],{w:640,ratio:.6,sizes:"(max-width: 992px) 100vw, 33vw"})}</div>
    <p class="small op mt-3 mb-0">${s.date} · ${s.tag}</p><h3>${s.title}</h3></a></div>`;export{p as a,m,h as p,v as s};
