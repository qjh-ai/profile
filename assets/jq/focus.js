// A travelling wave flows through four ribbons around a fixed centre.
(() => {
  const map = document.querySelector(".focus-map");
  if (!map) return;
  const svg = map.querySelector(".focus-weave");
  const buttons = [...map.querySelectorAll(".focus-field")];
  const order = ["ai", "causal", "io", "software"];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function add(parent, tag, attributes) {
    const el = document.createElementNS(svg.namespaceURI, tag);
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
    parent.append(el);
    return el;
  }

  // All four quadrants use the same end points and tangents at each depth.
  function curve(t, amount, phase, quadrant = 0, flow = 0) {
    const angle = phase - quadrant * Math.PI / 2;
    const wave = Math.sin(angle + t * Math.PI * 1.5);
    const sway = flow * 6 * Math.cos(angle - t * 1.8);
    const radius = 38.5 + 18 * t + flow * 3 * Math.sin(phase * 2 - t * 2);
    const length = 80.9 - 28.5 * t + flow * 5 * wave + amount * (7 + 2 * wave);
    const bend = 34 - 8 * t + (flow * 5 + amount * 3) * Math.cos(angle + t * Math.PI);
    const side = 21 + 11 * t + (flow * 5 + amount * 4) * wave;
    const x = -length + sway, y = -length - sway;
    return [
      "M", -radius, 0, "C", -radius, -side, x-bend, y+bend, x, y,
      "C", x+bend, y-bend, -side, -radius, 0, -radius
    ].join(" ");
  }

  const defs = add(svg, "defs", {});
  const ribbons = order.map((key, index) => {
    const id = "weave-" + key;
    const gradient = add(defs, "linearGradient", {id, x1:0, y1:1, x2:1, y2:0});
    for (const [offset, delta] of [[0, -1], [.43, 0], [1, 1]]) {
      const color = order[(index + delta + 4) % 4];
      add(gradient, "stop", {offset, "stop-color":"var(--" + color + ")"});
    }
    const group = add(svg, "g", {"data-field":key, transform:"rotate(" + index*90 + ")"});
    const threads = Array.from({length:38}, (_, i) => {
      const t = i / 37;
      return add(group, "path", {
        class:"thread", d:curve(t, 0, 0), transform:"rotate(" + (t - .5)*24 + ")",
        stroke:"url(#" + id + ")", "stroke-width":.58,
        "stroke-opacity":.46 + .32 * Math.cos(t * Math.PI) ** 2
      });
    });
    // A continuous target bridges the narrow spaces between individual strokes.
    add(group, "path", {class:"ribbon-hit", d:curve(.5, 0, 0), stroke:"transparent", "stroke-width":43});
    return {key, index, group, threads, amount:0};
  });

  let hover = null, keyboard = null, pinned = null, active = null;
  const toggle = map.querySelector(".focus-playback");
  let paused = motion.matches;
  let frame = 0, lastTime = 0, phase = 0, visible = false;
  function animate(time) {
    frame = 0;
    const dt = lastTime ? Math.min(64, time - lastTime) : 0;
    if (!paused && lastTime && dt < 1000 / 30 - 1) return schedule();
    lastTime = time;
    if (!paused) phase += dt * .00082;
    for (const ribbon of ribbons) {
      const target = ribbon.key === active ? 1 : 0;
      ribbon.amount += (target - ribbon.amount) * (1 - Math.exp(-dt / 115));
      if (paused || Math.abs(target - ribbon.amount) < .002) ribbon.amount = target;
      ribbon.threads.forEach((path, i) => {
        path.setAttribute("d", curve(i / 37, ribbon.amount, phase, ribbon.index, 1));
      });
    }
    if (!paused) schedule();
  }
  function schedule() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(animate);
  }
  function syncVisibility() {
    if (frame) cancelAnimationFrame(frame);
    frame = lastTime = 0;
    schedule();
  }
  function playback() {
    const zh = document.documentElement.lang !== "en";
    toggle.title = paused ? (zh ? "播放曲线动画" : "Play animation")
                          : (zh ? "暂停曲线动画" : "Pause animation");
    toggle.setAttribute("aria-label", toggle.title);
    toggle.classList.toggle("paused", paused);
    syncVisibility();
  }
  toggle.hidden = false;
  toggle.addEventListener("click", () => { paused = !paused; playback(); });
  motion.addEventListener("change", () => { paused = motion.matches; playback(); });
  document.addEventListener("visibilitychange", syncVisibility);
  document.addEventListener("portfolio:language", playback);
  playback();
  function update() {
    active = hover || keyboard || pinned;
    map.classList.toggle("has-focus", !!active);
    for (const button of buttons) {
      button.classList.toggle("is-active", button.dataset.field === active);
      button.setAttribute("aria-pressed", String(button.dataset.field === pinned));
    }
    for (const ribbon of ribbons) ribbon.group.classList.toggle("is-active", ribbon.key === active);
    schedule();
  }
  function reset() {
    hover = keyboard = pinned = null;
    update();
  }
  for (const target of map.querySelectorAll("[data-field]")) {
    const key = target.dataset.field;
    target.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") return;
      hover = key;
      update();
    });
    target.addEventListener("pointerleave", () => {
      if (hover === key) { hover = null; update(); }
    });
    target.addEventListener("click", () => {
      pinned = pinned === key ? null : key;
      keyboard = null;
      update();
    });
    if (target.matches("button")) {
      target.addEventListener("focus", () => {
        if (target.matches(":focus-visible")) { keyboard = key; update(); }
      });
      target.addEventListener("blur", () => { keyboard = null; update(); });
    }
  }
  document.addEventListener("pointerdown", event => {
    if (active && !map.contains(event.target.closest("[data-field]"))) reset();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && active) reset();
  });
  document.addEventListener("portfolio:language", reset);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncVisibility();
  }).observe(svg);
})();
