/* Stellas landing: motion and small interactions. GSAP drives transform and opacity only. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---------- content that works without animation ---------- */
  const url = window.STELLAS && window.STELLAS.buyUrl;
  if (url) $$("[data-buy]").forEach((a) => { a.href = url; });

  const burger = $(".burger"), nav = $("#nav");
  const menu = (open) => {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Меню");
    nav.classList.toggle("is-open", open);
    if (lenis) open ? lenis.stop() : lenis.start();
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => menu(burger.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { menu(false); burger.focus(); } });
  matchMedia("(min-width: 768px)").addEventListener("change", () => nav.classList.contains("is-open") && menu(false));

  const box = $(".box"), boxImg = $("img", box);
  $$(".rev__shot").forEach((b) => b.addEventListener("click", () => { boxImg.src = b.dataset.full; box.showModal(); }));
  box.addEventListener("click", (e) => { if (e.target !== boxImg) box.close(); });

  const track = $(".reviews__track"), prev = $(".arrow--l"), next = $(".arrow--r");
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const slide = (d) => track.scrollBy({ left: d * step(), behavior: calm ? "auto" : "smooth" });
  prev.addEventListener("click", () => slide(-1));
  next.addEventListener("click", () => slide(1));
  const ends = () => {
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
  };
  track.addEventListener("scroll", ends, { passive: true });
  ends();

  let lenis = null;
  const goTo = (hash) => {
    const el = hash === "#top" ? 0 : $(hash);
    if (el === null) return false;
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.2, force: true });
    else el === 0 ? scrollTo(0, 0) : el.scrollIntoView();
    return true;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip")) return;
    if (nav.classList.contains("is-open")) menu(false);
    if (goTo(a.getAttribute("href"))) { e.preventDefault(); history.replaceState(null, "", a.getAttribute("href")); }
  });

  if (!window.gsap || calm) { root.className = ""; window.__ready = true; return; }

  /* ---------- motion ---------- */
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const mm = gsap.matchMedia();

  if (fine && window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, anchors: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* an icon or a ball that travels along the outline of a pill */
  const orbit = (el, holder, inset, start) => {
    const make = () => {
      const w = holder.offsetWidth - inset * 2, h = holder.offsetHeight - inset * 2, r = h / 2;
      const s = el.offsetWidth / 2, ox = el.offsetLeft + s - inset, oy = el.offsetTop + s - inset;
      const p = (x, y) => `${(x - ox).toFixed(1)},${(y - oy).toFixed(1)}`;
      return `M${p(r, 0)} L${p(w - r, 0)} A${r},${r} 0 0 1 ${p(w - r, h)} L${p(r, h)} A${r},${r} 0 0 1 ${p(r, 0)}`;
    };
    let tw;
    const build = () => {
      tw && tw.kill();
      tw = gsap.to(el, { duration: 16, ease: "none", repeat: -1, paused: true, motionPath: { path: make(), start, end: start + 1 } });
      ScrollTrigger.isInViewport(holder) && tw.play();
    };
    build();
    ScrollTrigger.create({ trigger: holder, start: "top bottom", end: "bottom top", onToggle: (s) => s.isActive ? tw.play() : tw.pause() });
    ScrollTrigger.addEventListener("refresh", build);
  };

  const splitIn = (el, opts = {}) => {
    const s = new SplitText(el, { type: "lines", mask: "lines", linesClass: "ln" });
    s.masks.forEach((m) => { m.style.padding = ".12em .05em .16em"; m.style.margin = "-.12em -.05em -.16em"; });
    return gsap.from(s.lines, { yPercent: 118, rotate: 2.5, transformOrigin: "0 100%", duration: 1.05, stagger: 0.1, ease: "power4.out", ...opts });
  };

  /* hero: lines, then devices rising out of the dark */
  const hero = () => {
    const kids = $$(".hero__text > *:not(.h1)");
    const [l, r] = $$(".hero__dev");
    root.classList.remove("js");
    const tl = gsap.timeline({ onComplete: () => window.__ready = true });
    window.__ready = true;
    tl.add(splitIn(".hero .h1", { duration: 1.1 }), 0)
      .from(l, { yPercent: 46, xPercent: -14, rotate: -16, scale: 0.9, duration: 1.5, ease: "expo.out" }, 0.28)
      .from(r, { yPercent: 58, xPercent: 14, rotate: 16, scale: 0.9, duration: 1.5, ease: "expo.out" }, 0.38)
      .from([l, r], { opacity: 0, duration: 0.5, ease: "none" }, 0.28)
      .from(kids, { y: 34, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.42)
      .from(".blur", { opacity: 0, scale: 0.7, duration: 1.6, stagger: 0.15 }, 0.3);
  };

  const decorate = () => {
    $$("[data-orbit]").forEach((el) => {
      const pill = el.closest(".pill");
      if (pill) orbit(el, pill, 1, parseFloat(pill.dataset.pill || 0) + 0.28);
      else orbit(el, el.parentElement, 0, 0.8);
    });

    /* headings */
    $$("[data-split]").forEach((h) => splitIn(h, { scrollTrigger: { trigger: h, start: "top 86%", end: "bottom top", toggleActions: "play none none none" } }));

    /* sheets push the scene behind them down, as stacked pages do */
    gsap.to(".hero__stage", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".blur--1", { yPercent: 60, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".blur--2", { yPercent: 95, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    $$("[data-par]").forEach((el) => gsap.fromTo(el, { yPercent: -el.dataset.par }, { yPercent: +el.dataset.par, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
    $$("[data-ghost]").forEach((el, i) => gsap.fromTo(el, { yPercent: 34 }, { yPercent: -34 - i * 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } }));

    /* coins flip once when their card arrives */
    $$("[data-coin]").forEach((c) => gsap.from(c, { rotationY: -300, scale: 0.4, opacity: 0, duration: 1.3, ease: "back.out(1.3)", scrollTrigger: { trigger: c.closest(".card, .stitch"), start: "top 78%", end: "bottom top", toggleActions: "play none none none" } }));
    ScrollTrigger.batch(".card", { start: "top 90%", once: true, onEnter: (b) => gsap.from(b.map((c) => $("img", c)), { yPercent: 38, duration: 1.1, stagger: 0.1 }) });

    /* glass plates tilt in and catch the light */
    gsap.from("[data-plate]", { rotationX: -38, y: 70, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: ".plates", start: "top 82%", end: "bottom top" } });
    $$(".plate__glare").forEach((g, i) => gsap.to(g, { x: () => g.parentElement.offsetWidth * 2.6, duration: 1.5, delay: 0.5 + i * 0.14, ease: "power2.inOut", scrollTrigger: { trigger: g.parentElement, start: "top 70%", end: "bottom top" } }));
    gsap.fromTo("[data-mac]", { yPercent: 16, scale: 0.88 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".exams__mac", start: "top bottom", end: "center 58%", scrub: 0.6 } });

    /* counters */
    $$("[data-count]").forEach((n) => {
      const end = +n.dataset.count, o = { v: 0 };
      n.style.display = "inline-block"; 
      ScrollTrigger.create({ trigger: n, start: "top 88%", once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { n.textContent = Math.round(o.v); } }) });
    });

    /* reviews fan out like a dealt hand */
    gsap.from(".rev:nth-child(-n+3)", { xPercent: (i) => [52, -52, -90][i], rotate: (i) => [6, -6, -10][i], scale: 0.9, opacity: 0, duration: 1.2, stagger: 0.07, scrollTrigger: { trigger: ".reviews__track", start: "top 78%", end: "bottom top" } });

    gsap.from(".plan", { y: 80, rotationX: -14, transformPerspective: 1200, opacity: 0, duration: 1, stagger: 0.12, clearProps: "transform", scrollTrigger: { trigger: ".plans", start: "top 80%", end: "bottom top" } });
    const fin = { trigger: ".final__in", start: "top 72%", end: "bottom top" };
    gsap.from(".final .l", { yPercent: 60, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: fin });
    gsap.to(".final .plate__glare", { x: () => $(".final__plate").offsetWidth * 2.6, duration: 1.6, delay: 0.9, ease: "power2.inOut", repeat: -1, repeatDelay: 5, scrollTrigger: { ...fin, toggleActions: "play pause resume pause" } });
  };

  /* path: the scene is held while the phone goes through seven stages */
  const steps = $$(".step"), shots = $$(".path .phone__screen"), coinIcons = $$(".coin--path span");
  let at = 0;
  const setStage = (i, flip) => {
    if (i === at) return;
    const dir = i > at ? 1 : -1; at = i;
    steps.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.classList.toggle("is-done", k < i); });
    shots.forEach((s, k) => s.classList.toggle("is-on", k === i));
    gsap.fromTo(shots[i], { yPercent: 7 * dir }, { yPercent: 0, duration: 0.6, overwrite: true });
    if (flip) gsap.fromTo(flip, { rotationY: -26 - 180 * dir }, { rotationY: -26, duration: 0.7, ease: "back.out(1.5)", overwrite: true });
    coinIcons.forEach((s, k) => s.classList.toggle("is-on", k === i));
  };
  const coin = $(".coin--path");
  mm.add("(min-width: 1024px) and (min-height: 660px)", () => {
    const sec = $(".path");
    sec.classList.add("is-pinned");
    const st = ScrollTrigger.create({
      trigger: ".path__pin", start: "center center", end: () => "+=" + innerHeight * 2.6, pin: true, anticipatePin: 1,
      onUpdate: (s) => setStage(Math.min(6, Math.floor(s.progress * 7)), coin)
    });
    gsap.fromTo(".path__dev", { rotate: -3 }, { rotate: 3, ease: "none", scrollTrigger: { trigger: ".path__pin", start: "center center", end: () => "+=" + innerHeight * 2.6, scrub: 0.8 } });
    /* a click on a stage scrolls to it */
    const jump = steps.map((s, i) => { const f = () => { const y = st.start + (st.end - st.start) * ((i + 0.5) / 7); lenis ? lenis.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" }); }; s.addEventListener("click", f); s.style.cursor = "pointer"; return f; });
    return () => { sec.classList.remove("is-pinned"); steps.forEach((s, i) => { s.removeEventListener("click", jump[i]); s.style.cursor = ""; }); };
  });
  mm.add("(max-width: 1023px), (max-height: 659px)", () => {
    ScrollTrigger.create({ trigger: ".path__dev", start: "top 75%", end: "bottom 35%", onUpdate: (s) => setStage(Math.min(6, Math.floor(s.progress * 7)), coin) });
  });

  /* pointer: depth in the hero, magnetic buttons */
  mm.add("(min-width: 1024px) and (hover: hover) and (pointer: fine)", () => {
    const heroEl = $(".hero"), devs = $$(".hero__dev .phone").map((d, i) => ({ s: i ? -1 : 1, x: gsap.quickTo(d, "x", { duration: 0.9 }), y: gsap.quickTo(d, "y", { duration: 0.9 }) }));
    const move = (e) => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; devs.forEach((d) => { d.x(x * -26 * (d.s + 1.6)); d.y(y * -18 * (d.s + 1.6)); }); };
    heroEl.addEventListener("pointermove", move, { passive: true });
    return () => heroEl.removeEventListener("pointermove", move);
  });
  if (fine) $$("[data-magnetic]").forEach((b) => {
    const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.2); y((e.clientY - r.top - r.height / 2) * 0.3); }, { passive: true });
    b.addEventListener("pointerleave", () => { x(0); y(0); });
  });
  $$(".faq__i").forEach((d) => d.addEventListener("toggle", () => { if (d.open) gsap.from($("p", d), { y: -10, opacity: 0, duration: 0.4 }); ScrollTrigger.refresh(); }));

  const fonts = Promise.race([Promise.all([document.fonts.load('300 40px "Raleway S"', "Ап"), document.fonts.load('400 16px "Inter S"', "Ап")]), new Promise((r) => setTimeout(r, 1200))]);
  fonts.then(() => { hero(); (window.requestIdleCallback || setTimeout)(() => { decorate(); ScrollTrigger.refresh(); }); });
  addEventListener("load", () => ScrollTrigger.refresh());
})();
