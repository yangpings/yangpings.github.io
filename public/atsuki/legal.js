// The contents beside the policy mark the section being read: the last heading that has passed
// the upper third of the screen. Without script the contents are plain links.
(() => {
  const links = [...document.querySelectorAll(".toc ol a")];
  const heads = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (!heads.length) return;
  let frame = 0;
  const mark = () => {
    frame = 0;
    const line = innerHeight / 3;
    let at = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= line) at = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) at = heads.length - 1;
    links.forEach((a, i) => { if (i === at) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  };
  addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(mark); }, { passive: true });
  mark();
})();
