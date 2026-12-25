// The page's motion, in the same hand as Eric's own site (src/useGsapMotion.ts there): GSAP with
// ScrollTrigger and SplitText, the same eases and timings. "How she thinks" keeps its own canvas.
// Nothing runs for reduced motion or if GSAP didn't load, and elements are only hidden by this
// script, so the page reads whole without it.
(() => {
  const { gsap, ScrollTrigger, SplitText } = window;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const figures = document.querySelector(".figures");
  if (!gsap || !ScrollTrigger || reduce) {
    figures?.querySelectorAll("div").forEach((row) => { row.dataset.lit = "true"; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const root = document.documentElement;
  root.classList.add("has-motion");

  // Scroll progress bar, over the page's whole scroll. It's measured after every other trigger
  // (refreshPriority -1): measured first, it missed the length the pinned day adds, and filled early.
  gsap.fromTo(".scroll-progress", { scaleX: 0 }, {
    scaleX: 1, ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: true, refreshPriority: -1, invalidateOnRefresh: true },
  });

  // Opening: her film opens like a curtain, the giant name rises, the rest follows beneath it.
  const heroBits = ".hero-line, .hero-row > *";
  gsap.set(heroBits, { opacity: 0 });
  gsap.set(".wordmark", { opacity: 0 });
  document.fonts.ready.then(() => {
    gsap.fromTo(".hero-film", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" });
    gsap.fromTo(".wordmark", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: "expo.out", delay: 0.15 });
    gsap.to(heroBits, { opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.4 });
    gsap.fromTo(heroBits, { y: 20 }, { y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.4, clearProps: "transform" });
  });

  // Signature move: as the opening scrolls away the name sinks a little and her film dims.
  const heroExit = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
  gsap.to(".wordmark", { scale: 0.93, yPercent: 12, transformOrigin: "left bottom", ease: "none", scrollTrigger: heroExit });
  gsap.to(".hero-film video", { yPercent: 6, scale: 1.05, ease: "none", scrollTrigger: heroExit });
  gsap.fromTo(".hero-film", { "--dim": 0 }, { "--dim": 0.4, ease: "none", scrollTrigger: heroExit });

  // A day with her: on wide screens the row holds still and slides sideways with the scroll. The field
  // turns from dawn to night, and a sun rises over the moments, sets, and comes back pale as the moon.
  const day = document.querySelector(".day");
  const track = day?.querySelector(".day-track");
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    if (!day || !track) return;
    day.classList.add("is-live");
    const pin = day.querySelector(".day-pin");
    const sun = day.querySelector(".day-sun");
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    const sky = gsap.timeline({ defaults: { ease: "none" } })
      .to(track, { x: () => -distance(), duration: 1 }, 0)
      .fromTo(day, { backgroundColor: "#3a0f1c" }, { backgroundColor: "#4a1622", duration: 0.35 }, 0)
      .to(day, { backgroundColor: "#24091a", duration: 0.35 }, 0.35)
      .to(day, { backgroundColor: "#07020a", duration: 0.3 }, 0.7);
    const place = (p) => {
      const w = innerWidth, h = pin.offsetHeight;
      const x = w * (0.08 + 0.84 * p);
      const y = h * (0.42 - 0.34 * Math.sin(Math.PI * p));
      gsap.set(sun, { x, y, backgroundColor: p > 0.86 ? "#e9e4ff" : "#ffd078", boxShadow: p > 0.86 ? "0 0 40px 10px #c9c3ff55" : "0 0 40px 10px #ffd07866" });
    };
    ScrollTrigger.create({
      trigger: day, start: "top top", end: () => `+=${distance()}`, pin, scrub: 0.6, animation: sky, invalidateOnRefresh: true,
      onUpdate: (self) => place(self.progress), onRefresh: (self) => place(self.progress),
    });
    // Each moment's words rise as it slides into view.
    gsap.utils.toArray(".moment").forEach((moment) => {
      gsap.from(moment.querySelectorAll(".moment-text > *"), {
        y: 30, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08,
        scrollTrigger: { trigger: moment, containerAnimation: sky, start: "left 75%", once: true },
      });
    });
    return () => day.classList.remove("is-live");
  });
  mm.add("(max-width: 900px)", () => {
    gsap.utils.toArray(".moment").forEach((moment) => {
      // Rise only, without fading: on a phone the moments are never hidden, even before they're reached.
      gsap.from(moment.querySelectorAll(".moment-text > *, .moment-pic"), {
        y: 36, duration: 0.9, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity",
        scrollTrigger: { trigger: moment, start: "top 82%", once: true },
      });
    });
  });

  // Blocks rise in, batched so neighbours arriving together stagger.
  const risers = gsap.utils.toArray(".day-title, .cmd-h, .cmd-reply, .measured > h2, .cmd-q, .screen-head, .scene-pic, .scene-text, .frag-game, .also h2, .bento > .b, .plans h2, .plans-lead, .plan");
  gsap.set(risers, { opacity: 0, y: 28 });
  ScrollTrigger.batch(risers, {
    start: "top 90%", once: true,
    onEnter: (targets) => gsap.to(targets, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true, clearProps: "transform" }),
  });
  // Keyboard users who tab into a block before it has risen see it at once.
  document.addEventListener("focusin", (event) => {
    if (!event.target.matches?.(":focus-visible")) return;
    const block = risers.find((el) => el.contains(event.target));
    if (block) gsap.set(block, { opacity: 1, y: 0, clearProps: "transform" });
  });

  // Her commands: each row rises into place one after another, like type being set.
  gsap.from(".cmd-list li", {
    yPercent: 60, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.05, clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".cmd-list", start: "top 80%", once: true },
  });

  // Measured: a shooting star runs down the line between the figures and their sentences as it
  // scrolls past (--line, 0 to 1). Each figure it passes lights up, solid gold, with a short pop.
  if (figures) {
    const rows = [...figures.querySelectorAll(":scope > div")];
    const light = (progress) => {
      const head = progress * figures.offsetHeight;
      rows.forEach((row) => {
        const lit = row.offsetTop + 24 <= head;
        if (lit === (row.dataset.lit === "true")) return;
        row.dataset.lit = String(lit);
        if (lit) gsap.fromTo(row.querySelector("dt"), { scale: 1.08 }, { scale: 1, duration: 0.6, ease: "back.out(3)", transformOrigin: "right center" });
      });
    };
    gsap.fromTo(figures, { "--line": 0 }, {
      "--line": 1, ease: "none",
      scrollTrigger: { trigger: figures, start: "top 75%", end: "bottom 65%", scrub: 0.6, onUpdate: (self) => light(self.progress), onRefresh: (self) => light(self.progress) },
    });
  }

  // Cards: a soft spotlight follows the pointer.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".qa, .calc, .cmd-bubble").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      });
    });
  }

  // Late fonts and images change the page's height: re-measure every trigger when that happens.
  let refreshTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.querySelector("main"));
})();
