// Four connected ribbons. Only the active arcs move; their endpoints stay joined.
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

  function curve(t, amount, phase) {
    const wave = Math.sin(phase + t * Math.PI * 1.5);
    const radius = 38.5 + 18 * t;
    const length = 80.9 - 28.5 * t + amount * (8 + 3 * wave);
    const bend = 34 - 8 * t + amount * 5 * Math.cos(phase + t * Math.PI);
    const side = 21 + 11 * t + amount * 4 * wave;
    return [
      "M", -radius, 0, "C", -radius, -side, -length-bend, -length+bend, -length, -length,
      "C", -length+bend, -length-bend, -side, -radius, 0, -radius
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
    return {key, group, threads, amount:0};
  });

  let hover = null, keyboard = null, pinned = null, active = null;
  let frame = 0, lastTime = 0, visible = true;
  function animate(time) {
    frame = 0;
    const dt = Math.min(50, time - lastTime);
    lastTime = time;
    let moving = false;
    for (const ribbon of ribbons) {
      const target = ribbon.key === active ? 1 : 0;
      if (!target && !ribbon.amount) continue;
      ribbon.amount += (target - ribbon.amount) * (1 - Math.exp(-dt / 105));
      if (motion.matches || Math.abs(target - ribbon.amount) < .002) ribbon.amount = target;
      const phase = motion.matches ? 0 : time * .00165;
      ribbon.threads.forEach((path, i) => {
        path.setAttribute("d", curve(i / 37, ribbon.amount, phase));
      });
      if (ribbon.amount) moving = true;
    }
    if (visible && moving && !motion.matches) frame = requestAnimationFrame(animate);
  }
  function schedule() {
    if (visible && !frame) frame = requestAnimationFrame(animate);
  }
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
  motion.addEventListener("change", schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else if (frame) { cancelAnimationFrame(frame); frame = 0; }
  }).observe(map);
})();
