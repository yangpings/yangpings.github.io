// Atsuki's product page. Everything here is an extra: without it the page reads whole.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Her, live: the clip plays only while it's in view, never under reduced motion ---------- */
  (() => {
    const clips = [...document.querySelectorAll("video[autoplay]")];
    if (reduce) { clips.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); }); return; }
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.2 });
    clips.forEach((v) => watch.observe(v));
  })();

  /* ---------- How she thinks ----------
     One line comes in and reaches her. Strands branch out to what she reads, to Claude, to
     her memory and to user permission; what they return loops back through Claude; permission writes
     back to the calendar; then everything comes together as her reply and splits to where
     you are. Scroll drives what's drawn; data keeps moving along whatever is lit. */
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

    const TOOLS = [
      { name: "Calendar", step: 1, color: "#ff86ad", reads: true },
      { name: "Tasks", step: 1, color: "#ff7868", reads: true },
      { name: "Gmail", step: 1, color: "#ffd078", reads: true },
      { name: "Drive", step: 1, color: "#ffb3c7", reads: true },
      { name: "Routes", step: 1, color: "#ffd8b0", reads: true },
      { name: "Your screen", step: 1, color: "#ff9fb8", reads: true },
      { name: "Claude", step: 2, color: "#ffe9ef" },
      { name: "Local model", step: 2, color: "#ffc2a8" },
      { name: "Her memory", step: 3, color: "#e8455f" },
      { name: "User permission", step: 4, color: "#ff86ad" },
    ];
    const CLAUDE = 6, MEMORY = 8, YES = 9; // the local model (7) has its own line, and no tools
    const ENDS = [{ name: "Your computer" }, { name: "Out loud" }, { name: "Your phone" }, { name: "A notification" }];
    const N_STEPS = steps.length;
    const count = document.createElement("p");
    count.className = "flow-count";
    if (live) text.append(count);

    const label = (html, cls = "") => {
      const el = document.createElement("span");
      el.className = `flow-label ${cls}`;
      el.innerHTML = html;
      layer.append(el);
      return el;
    };
    const labels = TOOLS.map((t) => label(t.sub ? `${t.name}<small>${t.sub}</small>` : t.name));
    const herLabel = label("Atsuki", "below");
    const outLabel = label("Her reply", "below");
    const endLabels = ENDS.map((e) => label(e.name));
    const loopLabel = label("results go back to Claude", "note");
    const writeLabel = label("then she writes", "note");
    const learnLabel = label("how it went comes back as lessons", "note");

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
        const top = live ? text.getBoundingClientRect().bottom - box.top + 28 : 24;
        const bottom = H - 30;
        const mid = (top + bottom) / 2;
        geo = { phone, start: { x: 0, y: mid }, node: { x: W * 0.17, y: mid },
                toolX: W * 0.56, top, bottom, out: null, bulge: -W * 0.12 };
      } else {
        const textRight = live ? text.getBoundingClientRect().right - box.left : 0;
        const startX = live ? textRight + 32 : 0;
        const node = { x: Math.max(startX + (W - startX) * 0.18, W * 0.43), y: H * 0.5 };
        const right = W - margin;
        geo = { phone, start: { x: startX, y: H * 0.5 }, node,
                toolX: node.x + (right - node.x) * 0.4, top: H * 0.14, bottom: H * 0.86,
                out: { x: right - 270, y: H * 0.5 }, endX: right - 150, bulge: Math.min(90, W * 0.06) };
        ENDS.forEach((e, i) => { e.x = geo.endX; e.y = H * 0.5 + (i - (ENDS.length - 1) / 2) * H * 0.12; });
      }
      TOOLS.forEach((t, i) => {
        t.x = geo.toolX;
        t.y = geo.top + ((geo.bottom - geo.top) * i) / (TOOLS.length - 1);
        const el = labels[i];
        el.style.left = `${t.x}px`;
        el.style.top = `${geo.phone ? t.y : t.y - 26}px`;
        el.style.transform = geo.phone ? "translate(14px, -50%)" : "translate(-50%, -50%)";
        el.style.textAlign = geo.phone ? "left" : "center";
        el.querySelector("small")?.toggleAttribute("hidden", geo.phone);
      });
      const w = geo.phone ? 64 : 88;
      herLabel.style.left = `${geo.node.x}px`; herLabel.style.top = `${geo.node.y + w / 2 + 2}px`;
      if (geo.out) {
        outLabel.style.left = `${geo.out.x}px`; outLabel.style.top = `${geo.out.y + 10}px`;
        ENDS.forEach((e, i) => {
          endLabels[i].style.left = `${e.x}px`; endLabels[i].style.top = `${e.y}px`;
          endLabels[i].style.transform = "translate(14px, -50%)";
        });
        const c = TOOLS[CLAUDE];
        loopLabel.style.left = `${c.x + geo.bulge + 18}px`; loopLabel.style.top = `${(TOOLS[1].y + c.y) / 2}px`;
        loopLabel.style.transform = "translate(0, -50%)";
        writeLabel.style.left = `${c.x + geo.bulge * 1.9 + 18}px`; writeLabel.style.top = `${(TOOLS[1].y + TOOLS[YES].y) / 2 + 40}px`;
        writeLabel.style.transform = "translate(0, -50%)";
      } else {
        outLabel.style.left = `${geo.node.x}px`; outLabel.style.top = `${geo.node.y + w / 2 + 26}px`;
        endLabels.forEach((el) => el.toggleAttribute("hidden", true));
        loopLabel.toggleAttribute("hidden", true); writeLabel.toggleAttribute("hidden", true);
      }
    }

    const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
    // How far a step's lines have grown: each grows over part of its step, from `from`.
    const grown = (step, from = 0, span = 0.6) => live ? ease((progress * N_STEPS - step - from) / span) : 1;

    // A curve from a to b. "level": leaves and arrives level. "loop": bulges sideways by `bulge`,
    // for a line between two points in the same column (a result going back).
    function point(a, b, u, kind, bulge, wave) {
      const v = 1 - u;
      let c1, c2;
      if (kind === "loop") { c1 = { x: a.x + bulge, y: a.y }; c2 = { x: b.x + bulge, y: b.y }; }
      else if (kind === "under") { c1 = { x: a.x, y: a.y + bulge }; c2 = { x: b.x, y: b.y + bulge }; }
      else { c1 = { x: a.x + (b.x - a.x) * 0.45, y: a.y }; c2 = { x: a.x + (b.x - a.x) * 0.55, y: b.y }; }
      return {
        x: v * v * v * a.x + 3 * v * v * u * c1.x + 3 * v * u * u * c2.x + u * u * u * b.x,
        y: v * v * v * a.y + 3 * v * v * u * c1.y + 3 * v * u * u * c2.y + u * u * u * b.y + Math.sin(Math.PI * u) * wave(u),
      };
    }

    // Draws a line up to `upto` (0-1), and returns a way to find points on it for the data.
    function line(a, b, { upto = 1, color, width = 2, alpha = 1, seed = 0, t = 0, kind = "level", bulge = 0 }) {
      const amp = live ? Math.min(8, H / 100) : 0;
      const wave = (u) => amp * Math.sin(t * 0.0011 + seed * 1.7 + u * 5.2);
      const at = (u) => point(a, b, u, kind, bulge, wave);
      if (upto <= 0) return at;
      const n = 56;
      ctx.beginPath();
      for (let k = 0; k <= n * upto; k++) {
        const p = at(k / n);
        if (k === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.lineCap = "round";
      ctx.stroke(); ctx.globalAlpha = 1;
      return at;
    }

    // Data moving along a lit line: a few small squares, in the line's colour.
    function data(at, color, t, seed, speed = 0.00022, n = 2) {
      if (!live) return;
      ctx.fillStyle = color;
      for (let k = 0; k < n; k++) {
        const u = ((t * speed + seed * 0.37 + k / n) % 1);
        const p = at(u);
        ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      }
    }

    function square(p, color, s, alpha = 1) {
      ctx.fillStyle = color; ctx.globalAlpha = alpha;
      ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s); ctx.globalAlpha = 1;
    }

    function draw(t) {
      if (!geo) return;
      ctx.clearRect(0, 0, W, H);
      const step = live ? Math.min(N_STEPS - 1, Math.floor(progress * N_STEPS)) : N_STEPS - 1;
      const done = step >= N_STEPS - 1;

      // The whole map, faint, from the start: what's coming.
      if (live) {
        TOOLS.forEach((tool, i) => line(geo.node, tool, { color: "#ffe9ef", width: 1, alpha: 0.07, seed: i + 1, t }));
        if (geo.out) {
          TOOLS.forEach((tool, i) => line(tool, geo.out, { color: "#ffe9ef", width: 1, alpha: 0.05, seed: i + 20, t }));
          ENDS.forEach((e, i) => line(geo.out, e, { color: "#ffe9ef", width: 1, alpha: 0.06, seed: i + 30, t }));
        }
      }

      // The message coming in.
      const inAt = line(geo.start, geo.node, { upto: grown(0), color: "#ffe9ef", width: step === 0 ? 3 : 2, alpha: step === 0 ? 1 : 0.55, t });
      if (step === 0 && grown(0) >= 1) data(inAt, "#ffe9ef", t, 0, 0.0003, 3);

      // Out to what she uses, each group as its step arrives.
      TOOLS.forEach((tool, i) => {
        const g = grown(tool.step);
        const current = tool.step === step;
        const lit = current || done;
        const at = line(geo.node, tool, { upto: g, color: tool.color, width: current ? (i === CLAUDE ? 3.2 : 2.4) : 1.6,
                                          alpha: lit ? 1 : 0.42, seed: i + 1, t });
        if (current && g >= 1) data(at, tool.color, t, i);
        if (g > 0.98) square(tool, tool.color, i === YES ? 12 : 8, lit ? 1 : 0.5);
        labels[i].classList.toggle("is-on", g > 0.6 && lit);
        labels[i].classList.toggle("is-dim", g > 0.6 && !lit);
      });

      // What the tools return goes back through Claude: loops beside the column.
      const loopG = grown(2, 0.35, 0.5);
      const loopsOn = step === 2 || step === 3;
      TOOLS.forEach((tool, i) => {
        if (!tool.reads && i !== MEMORY) return;
        const g = i === MEMORY ? grown(3, 0.35, 0.5) : loopG;
        if (g <= 0) return;
        const at = line(tool, TOOLS[CLAUDE], { upto: g, color: tool.color, width: 1.4, alpha: loopsOn ? 0.85 : 0.25,
                                               seed: i + 9, t, kind: "loop", bulge: geo.bulge * (1 + Math.abs(i - CLAUDE) * 0.12) });
        if (loopsOn && g >= 1) data(at, tool.color, t, i + 9, 0.00028, 1);
      });
      loopLabel.classList.toggle("is-on", loopG > 0.6 && loopsOn);

      // User permission, then she writes: from the gate back up to the calendar and tasks.
      const writeG = grown(4, 0.35, 0.5);
      [0, 1].forEach((i) => {
        if (writeG <= 0) return;
        const at = line(TOOLS[YES], TOOLS[i], { upto: writeG, color: "#ff86ad", width: 1.6, alpha: step === 4 ? 0.95 : 0.25,
                                                seed: i + 14, t, kind: "loop", bulge: geo.bulge * 1.9 });
        if (step === 4 && writeG >= 1) data(at, "#ff86ad", t, i + 14, 0.00024, 1);
      });
      writeLabel.classList.toggle("is-on", writeG > 0.6 && step === 4);

      // Back together as her reply, then out to where you are.
      if (geo.out) {
        const g = grown(5, 0, 0.45);
        TOOLS.forEach((tool, i) => {
          const at = line(tool, geo.out, { upto: g, color: tool.color, width: 1.8, alpha: 0.9, seed: i + 20, t });
          if (step >= 5 && g >= 1) data(at, tool.color, t, i + 20, 0.0002, 1);
        });
        if (g > 0.98) square(geo.out, "#ff86ad", 14);
        outLabel.classList.toggle("is-on", g > 0.6);
        const e = grown(5, 0.4, 0.4);
        ENDS.forEach((end, i) => {
          const at = line(geo.out, end, { upto: e, color: "#ffe9ef", width: 2, alpha: 1, seed: i + 30, t });
          if (e >= 1) { square(end, "#ffe9ef", 8); data(at, "#ff86ad", t, i + 30, 0.0003, 2); }
          endLabels[i].classList.toggle("is-on", e > 0.6);
        });
      } else {
        outLabel.classList.toggle("is-on", grown(5) > 0.6);
      }

      // How it went comes back to her: a loop under everything, from her reply to her.
      // (Not on a phone: the column is too tight there, and the step says it.)
      const learnG = geo.out ? grown(6, 0, 0.6) : 0;
      const from = geo.out;
      if (learnG > 0) {
        // Both handles this far down puts the lowest point about 3/4 of the way: under the
        // last tool, clear of its label.
        const drop = ((geo.bottom - geo.node.y) + Math.min(56, H * 0.06)) / 0.75;
        const at = line(from, geo.node, { upto: learnG, color: "#ffd078", width: done ? 2.6 : 1.6,
                                          alpha: done ? 1 : 0.35, seed: 41, t, kind: "under", bulge: drop });
        if (done && learnG >= 1) data(at, "#ffd078", t, 41, 0.00026, 3);
        const mid = at(0.5);
        learnLabel.style.left = `${mid.x}px`; learnLabel.style.top = `${mid.y + 10}px`;
        learnLabel.style.transform = "translate(-50%, 0)";
      }
      learnLabel.classList.toggle("is-on", learnG > 0.6 && done);

      // Her, where everything meets.
      if (grown(0) > 0.9 && her.complete && her.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        const w = geo.phone ? 64 : 88;
        ctx.fillStyle = "#0e0307";
        ctx.fillRect(geo.node.x - w / 2, geo.node.y - w / 2, w, w);
        ctx.drawImage(her, 100, 90, 380, 380, geo.node.x - w / 2, geo.node.y - w / 2, w, w);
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
    const loop = (t) => {
      if (!document.hidden) { measure(); draw(t); }
      frame = running ? requestAnimationFrame(loop) : 0;
    };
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
    // Her answer: the chosen line's reply, typed out a few letters a frame (at once for reduced motion).
    const said = document.querySelector(".cmd-said");
    const uses = document.querySelector(".cmd-uses");
    let typing = 0;
    const answer = (row) => {
      if (!said || !row?.dataset.reply) return;
      const text = row.dataset.reply;
      uses.textContent = row.dataset.uses || "";
      cancelAnimationFrame(typing);
      if (reduce) { said.textContent = text; return; }
      let n = 0;
      const step = () => {
        n = Math.min(text.length, n + 2);
        said.textContent = text.slice(0, n);
        if (n < text.length) typing = requestAnimationFrame(step);
      };
      step();
    };
    let current = null;
    const select = (row) => {
      rows.forEach((r) => r.setAttribute("aria-selected", String(r === row)));
      if (row) input.setAttribute("aria-activedescendant", row.id); else input.removeAttribute("aria-activedescendant");
      if (row && row !== current) answer(row);
      current = row;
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
      select(shown[(at + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length]);
    });
    rows.forEach((row) => {
      row.addEventListener("click", () => select(row));
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) row.addEventListener("pointerenter", () => select(row));
    });
    current = rows[0];
    select(rows[0]);
  })();

  /* ---------- Her voice in three languages: one sample at a time, tap again to stop ---------- */
  (() => {
    const buttons = [...document.querySelectorAll(".voice-play")];
    if (!buttons.length) return;
    const audio = new Audio();
    audio.preload = "none";
    let playing = null;
    const stop = () => { audio.pause(); playing?.classList.remove("is-on"); playing?.setAttribute("aria-pressed", "false"); playing = null; };
    audio.addEventListener("ended", stop);
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        if (playing === btn) { stop(); return; }
        stop();
        audio.src = btn.dataset.src;
        audio.play().then(() => { playing = btn; btn.classList.add("is-on"); btn.setAttribute("aria-pressed", "true"); }).catch(() => {});
      });
    });
  })();

  /* ---------- She notices when you leave ---------- */
  (() => {
    const title = document.title;
    document.addEventListener("visibilitychange", () => {
      document.title = document.hidden ? "Come back. I'm waiting." : title;
    });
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

})();
