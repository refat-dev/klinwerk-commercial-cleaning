/**
 * Klinwerk — shared front-end runtime (imported by every page)
 * -------------------------------------------------------------
 * - Bootstrap JS (offcanvas, collapse)
 * - Lenis smooth scroll + GSAP ScrollTrigger
 * - Page-transition curtain (enter + exit on internal links)
 * - SplitType line/word reveals ([data-split]), fade-ups ([data-reveal]),
 *   count-ups ([data-count]), parallax ([data-parallax])
 * - Magnetic buttons, hide-on-scroll header, back-to-top
 * - Generic JSON form handler for every <form class="js-form" data-api="…">
 */
import "../scss/main.scss";
import "bootstrap/js/dist/offcanvas";
import "bootstrap/js/dist/collapse";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
document.querySelectorAll(".js-year").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- smooth scroll ---------- */
if (!reduce) {
  const lenis = new Lenis({ duration: 1.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- header + back-to-top ---------- */
const hdr = document.getElementById("hdr");
const top = document.querySelector(".to-top");
let last = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  hdr?.classList.toggle("scrolled", y > 20);
  hdr?.classList.toggle("hide", y > 400 && y > last);
  top?.classList.toggle("show", y > 700);
  last = y;
}, { passive: true });
top?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- page transition curtain ---------- */
if (!reduce) {
  const curtain = Object.assign(document.createElement("div"), { className: "curtain" });
  document.body.appendChild(curtain);
  gsap.fromTo(curtain, { scaleY: 1 }, { scaleY: 0, duration: 0.8, ease: "expo.inOut", transformOrigin: "top" });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target || e.metaKey || e.ctrlKey || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.hash && url.pathname === location.pathname || a.getAttribute("href").startsWith("#") || url.protocol.startsWith("mailto") || a.href.startsWith("tel")) return;
    e.preventDefault();
    gsap.fromTo(curtain, { scaleY: 0 }, { scaleY: 1, transformOrigin: "bottom", duration: 0.55, ease: "expo.in", onComplete: () => (location.href = url.href) });
  });
  // Restore when coming back via bfcache
  addEventListener("pageshow", (e) => e.persisted && gsap.set(curtain, { scaleY: 0 }));
}

/* ---------- scroll animations ---------- */
export function animate(scope = document) {
  if (reduce) {
    scope.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count + (el.dataset.suffix || "")));
    return;
  }
  scope.querySelectorAll("[data-split]").forEach((el) => {
    const split = new SplitType(el, { types: "lines,words", lineClass: "split-line" });
    gsap.fromTo(split.words, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.03, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  scope.querySelectorAll("[data-reveal]").forEach((el) => {
    const targets = el.dataset.reveal === "stagger" ? el.children : el;
    gsap.fromTo(targets, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  scope.querySelectorAll("[data-count]").forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: +el.dataset.count, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = Math.round(o.v) + (el.dataset.suffix || "")) });
  });
  scope.querySelectorAll("[data-parallax]").forEach((el) =>
    gsap.to(el, { yPercent: -100 * +el.dataset.parallax, ease: "none", scrollTrigger: { trigger: el, scrub: true } }));
  // Highlight bar under ".hl" words grows in
  scope.querySelectorAll(".hl").forEach((el) => { el.style.setProperty("--hl", 0); ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => el.style.setProperty("--hl", 1) }); });
  if (fine) scope.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 }); });
    el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.4)" }));
  });
}

/* ---------- forms ---------- */
document.addEventListener("submit", async (e) => {
  const form = e.target.closest("form.js-form");
  if (!form) return;
  e.preventDefault();
  const msg = form.parentElement.querySelector(".form-msg") || form.querySelector(".form-msg");
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const btn = form.querySelector("button[type=submit], button:not([type])");
  const label = btn.textContent;
  btn.disabled = true; btn.textContent = "Sending…";
  try {
    const res = await fetch(form.dataset.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error);
    msg.className = "form-msg ok"; msg.textContent = json.message; form.reset();
  } catch (err) {
    msg.className = "form-msg err"; msg.textContent = err.message || "Network error — please try again.";
  } finally { btn.disabled = false; btn.textContent = label; }
});

// Run after the page's own module has rendered dynamic content.
addEventListener("load", () => { animate(); setTimeout(() => ScrollTrigger.refresh(), 300); });
