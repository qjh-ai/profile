// Installed before the page content on the home page and illustrated articles.
(() => {
  const cover = document.createElement("div");
  cover.className = "entry-cover";
  const en = document.body.dataset.edition === "en" || new URL(location.href).searchParams.get("lang") === "en";
  cover.setAttribute("role", "status");
  cover.setAttribute("aria-label", en ? "Loading images" : "正在加载图片");
  cover.innerHTML = `<div>
    <svg viewBox="0 0 56 46" fill="none" stroke-width="7" stroke-linecap="round" aria-hidden="true">
      <path stroke="#191653" d="M16 6v20a10 10 0 0 1-12 10M37 6a15 15 0 1 0 .01 0"/>
      <path stroke="#18abe4" d="m37 27 13 13"/>
    </svg><i></i></div>`;
  document.body.prepend(cover);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  root.classList.add("entering");
  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(deadline);
    document.removeEventListener("keydown", skip);
    root.classList.remove("entering");
    cover.classList.add("ready");
    setTimeout(() => cover.remove(), reduced ? 0 : 360);
  }
  function skip(event) {
    if (event.key === "Escape") finish();
  }
  // Avoid trapping visitors if a request stalls. Article covers keep their original timeout.
  const deadline = setTimeout(finish, document.body.dataset.note ? 6000 : 15000);
  document.addEventListener("keydown", skip);
  const minimum = new Promise(resolve => setTimeout(resolve, reduced ? 0 : 480));
  document.addEventListener("DOMContentLoaded", () => {
    // The QR previews live in closed dialogs outside <main>. Wait for their pixels too.
    const images = [...document.querySelectorAll("main img, .brand img, .social-code img")];
    const portrait = document.getElementById("portrait-photo");
    if (portrait) {
      // SVG images are absent from document.images. Share the preloaded URL.
      const photo = new Image();
      photo.src = portrait.href.baseVal;
      images.push(photo);
      portrait.addEventListener("error", () => portrait.remove(), {once:true});
    }
    const waits = images.map(img => {
      img.loading = "eager";
      if (img.decode) return img.decode();
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        img.addEventListener("load", resolve, {once:true});
        img.addEventListener("error", resolve, {once:true});
      });
    });
    Promise.allSettled([minimum, ...waits]).then(finish);
  }, {once:true});
})();
