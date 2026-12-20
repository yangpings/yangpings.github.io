// Atsuki's product page. Everything here is an extra: without it the page reads whole.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Her face on the counter: her moods, crossfading like light in a room ---------- */
  (() => {
    const faces = [...document.querySelectorAll(".hero-face img")];
    if (reduce || faces.length < 2) return;
    let at = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      faces[at].classList.remove("is-on");
      at = (at + 1) % faces.length;
      faces[at].classList.add("is-on");
    }, 5600);
  })();

  /* ---------- How she thinks: one line in, strands out to what she uses, back as a reply ---------- */
  (() => {
    const flow = document.querySelector(".flow");
    const canvas = flow?.querySelector(".flow-canvas");
    if (!flow || !canvas?.getContext) return;
    const live = !reduce;
    if (live) flow.classList.add("is-live");
    const ctx = canvas.getContext("2d");
    const stage = flow.querySelector(".flow-stage");
    const steps = [...flow.querySelectorAll(".flow-steps li")];
    const text = flow.querySelector(".flow-text");
    const layer = flow.querySelector(".flow-labels");
    const her = new Image();
    her.src = "portrait.png"; // her pixel portrait, from one of Eric's illustrations
    her.onload = () => draw(performance.now());

    // What she reaches for, by step. Colours are her app's: pink, coral, gold, blood, ink.
    const TOOLS = [
      { name: "Calendar", step: 1, color: "#ff86ad" },
      { name: "Tasks", step: 1, color: "#ff7868" },
      { name: "Gmail", step: 1, color: "#ffd078" },
      { name: "Drive", step: 1, color: "#ffb3c7" },
      { name: "Claude", sub: "Haiku, Sonnet or Opus", step: 2, color: "#ffe9ef" },
      { name: "Her memory", sub: "past chats, her files", step: 3, color: "#e8455f" },
      { name: "Your yes", sub: "or nothing changes", step: 4, color: "#ff86ad" },
    ];
    const N_STEPS = steps.length;
    const count = document.createElement("p");
    count.className = "flow-count";
    if (live) text.append(count);

    const labels = TOOLS.map((t) => {
      const el = document.createElement("span");
      el.className = "flow-label";
      el.innerHTML = t.sub ? `${t.name}<small>${t.sub}</small>` : t.name;
      layer.append(el);
      return el;
    });
    const herLabel = document.createElement("span");
    herLabel.className = "flow-label below";
    herLabel.textContent = "Atsuki";
    layer.append(herLabel);
    const outLabel = document.createElement("span");
    outLabel.className = "flow-label below";
    outLabel.innerHTML = "Her reply<small>computer, iPhone, notification</small>";
    layer.append(outLabel);

    let W = 0, H = 0, geo = null, progress = live ? 0 : 1, shown = -1;

    function layout() {
      const box = canvas.getBoundingClientRect();
      W = box.width; H = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const phone = W < 900;
      const margin = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--margin")) || 32;
      if (phone) {
        const top = live ? text.getBoundingClientRect().bottom - box.top + 24 : 24;
        const bottom = H - 28;
        const mid = (top + bottom) / 2;
        geo = { phone, start: { x: 0, y: mid }, node: { x: W * 0.2, y: mid },
                toolX: W * 0.56, top, bottom, out: null };
      } else {
        const textRight = live ? text.getBoundingClientRect().right - box.left : 0;
        const startX = live ? textRight + 32 : 0;
        const node = { x: Math.max(startX + (W - startX) * 0.2, W * 0.44), y: H * 0.5 };
        geo = { phone, start: { x: startX, y: H * 0.5 }, node,
                toolX: node.x + (W - margin - node.x) * 0.48, top: H * 0.15, bottom: H * 0.85,
                out: { x: W - margin - 130, y: H * 0.5 } };
      }
      TOOLS.forEach((t, i) => {
        t.x = geo.toolX;
        t.y = geo.top + ((geo.bottom - geo.top) * i) / (TOOLS.length - 1);
        const el = labels[i];
        el.classList.toggle("above", !geo.phone);
        el.style.left = `${t.x}px`;
        el.style.top = `${geo.phone ? t.y : t.y - 34}px`;
        el.style.transform = geo.phone ? "translate(14px, -50%)" : "translate(-50%, -50%)";
        el.style.textAlign = geo.phone ? "left" : "center";
        el.querySelector("small")?.toggleAttribute("hidden", geo.phone);
      });
      herLabel.style.left = `${geo.node.x}px`; herLabel.style.top = `${geo.node.y + (geo.phone ? 46 : 56)}px`;
      if (geo.out) { outLabel.style.left = `${geo.out.x}px`; outLabel.style.top = `${geo.out.y + 8}px`; }
      else { outLabel.style.left = `${geo.node.x}px`; outLabel.style.top = `${geo.node.y + 78}px`; }
      outLabel.querySelector("small").toggleAttribute("hidden", geo.phone);
    }

    const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
    // How far a step's strands have grown: each grows over the first 60% of its step.
    const grown = (step) => live ? ease((progress * N_STEPS - step) / 0.6) : 1;

    // A strand from a to b, waving gently in the middle, drawn up to `upto` (0-1).
    function strand(a, b, upto, color, width, alpha, seed, t) {
      if (upto <= 0) return;
      const amp = live ? Math.min(9, H / 90) : 0;
      const n = 48;
      ctx.beginPath();
      for (let k = 0; k <= n * upto; k++) {
        const u = k / n;
        const v = 1 - u;
        // a cubic from a to b that leaves and arrives level
        const c1x = a.x + (b.x - a.x) * 0.45, c2x = a.x + (b.x - a.x) * 0.55;
        const x = v * v * v * a.x + 3 * v * v * u * c1x + 3 * v * u * u * c2x + u * u * u * b.x;
        const y = v * v * v * a.y + 3 * v * v * u * a.y + 3 * v * u * u * b.y + u * u * u * b.y
          + Math.sin(Math.PI * u) * amp * Math.sin(t * 0.0011 + seed * 1.7 + u * 5.2);
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    function draw(t) {
      if (!geo) return;
      ctx.clearRect(0, 0, W, H);
      const step = live ? Math.min(N_STEPS - 1, Math.floor(progress * N_STEPS)) : N_STEPS - 1;

      // The message coming in, then her.
      strand(geo.start, geo.node, grown(0), "#ffe9ef", step === 0 ? 3 : 2, step === 0 ? 1 : 0.55, 0, t);
      // Out to what she uses, each group as its step arrives.
      TOOLS.forEach((tool, i) => {
        const g = grown(tool.step);
        const current = tool.step === step || (step === 2 && tool.step === 1);
        const width = tool.name === "Claude" ? 3 : 2.2;
        strand(geo.node, tool, g, tool.color, current ? width : 1.6, current ? 1 : (step >= 5 ? 0.85 : 0.42), i + 1, t);
        if (g > 0.98) {
          ctx.fillStyle = tool.color;
          ctx.globalAlpha = current || step >= 5 ? 1 : 0.5;
          const s = tool.name === "Your yes" ? 12 : 8; // the gate is a bigger square
          ctx.fillRect(tool.x - s / 2, tool.y - s / 2, s, s);
          ctx.globalAlpha = 1;
        }
        labels[i].classList.toggle("is-on", g > 0.6 && (current || step >= 5));
        labels[i].classList.toggle("is-dim", g > 0.6 && !current && step < 5);
      });
      // Back together as her reply.
      if (geo.out) {
        const g = grown(5);
        TOOLS.forEach((tool, i) => strand(tool, geo.out, g, tool.color, 1.8, 0.9, i + 20, t));
        if (g > 0.98) { ctx.fillStyle = "#ff86ad"; ctx.fillRect(geo.out.x - 7, geo.out.y - 7, 14, 14); }
        outLabel.classList.toggle("is-on", g > 0.6);
      } else {
        outLabel.classList.toggle("is-on", grown(5) > 0.6);
      }
      // Her, where everything meets.
      if (grown(0) > 0.9 && her.complete && her.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        const w = geo.phone ? 64 : 84, h = w;
        ctx.fillStyle = "#0e0307";
        ctx.fillRect(geo.node.x - w / 2, geo.node.y - h / 2, w, h);
        ctx.drawImage(her, 100, 90, 380, 380, geo.node.x - w / 2, geo.node.y - h / 2, w, h);
      }
      herLabel.classList.toggle("is-on", grown(0) > 0.9);

      if (live && step !== shown) {
        shown = step;
        steps.forEach((li, i) => li.classList.toggle("is-on", i === step));
        count.textContent = `${step + 1} of ${N_STEPS}`;
      }
    }

    function measure() {
      const r = flow.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      progress = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    }

    layout();
    if (!live) { draw(0); new ResizeObserver(() => { layout(); draw(0); }).observe(canvas); return; }
    measure();
    let running = false, frame = 0;
    const loop = (t) => { measure(); draw(t); frame = running ? requestAnimationFrame(loop) : 0; };
    new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running && !frame) frame = requestAnimationFrame(loop);
    }).observe(flow);
    new ResizeObserver(() => { layout(); draw(performance.now()); }).observe(stage);
  })();

  /* ---------- Her command menu: type to filter, arrows or hover to choose ---------- */
  (() => {
    const input = document.getElementById("cmd-q");
    const list = document.getElementById("cmd-list");
    if (!input || !list) return;
    const rows = [...list.querySelectorAll("li")];
    const none = document.querySelector(".cmd-none");
    const select = (row) => {
      rows.forEach((r) => r.setAttribute("aria-selected", String(r === row)));
      if (row) input.setAttribute("aria-activedescendant", row.id); else input.removeAttribute("aria-activedescendant");
    };
    const visible = () => rows.filter((r) => !r.hidden);
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      rows.forEach((r) => { r.hidden = !!q && !r.textContent.toLowerCase().includes(q); });
      const shown = visible();
      none.hidden = shown.length > 0;
      if (!shown.some((r) => r.getAttribute("aria-selected") === "true")) select(shown[0] ?? null);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const shown = visible();
      const at = shown.findIndex((r) => r.getAttribute("aria-selected") === "true");
      const next = shown[(at + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length];
      select(next);
    });
    rows.forEach((row) => {
      row.addEventListener("click", () => select(row));
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) row.addEventListener("pointerenter", () => select(row));
    });
    select(rows[0]);
  })();

  /* ---------- What a month costs, at the measured price per reply ---------- */
  (() => {
    const range = document.getElementById("calc-n");
    if (!range) return;
    const out = document.getElementById("calc-out");
    const costs = [...document.querySelectorAll(".calc-cost")];
    const money = (n) => (n >= 100 ? `$${Math.round(n)}` : `$${n.toFixed(2)}`);
    const show = () => {
      const n = Number(range.value);
      out.textContent = n;
      costs.forEach((el) => { el.textContent = money(n * 30 * Number(el.dataset.per)); });
    };
    range.addEventListener("input", () => {
      show();
      if (reduce) return;
      costs.forEach((el) => { el.classList.add("bump"); window.setTimeout(() => el.classList.remove("bump"), 140); });
    });
    show();
  })();

  /* ---------- Entrances: each section's parts rise in turn, once ---------- */
  (() => {
    const parts = document.querySelectorAll(".exhibit, .exhibit-text, .figures, .calc, .faq dl, .built, .cmd-list");
    parts.forEach((el) => el.classList.add("rise"));
    if (reduce || !("IntersectionObserver" in window)) { parts.forEach((el) => el.classList.add("in")); return; }
    const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); seen.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    parts.forEach((el) => seen.observe(el));
  })();
})();
