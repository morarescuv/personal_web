// Shared behaviour: live clock, copy-email, image lightbox, scroll reveal.
const SITE = {
  name: "Vlad Morarescu",
  email: "morarescu.business@gmail.com",
  timeZone: "Europe/Chisinau",
};

(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Clock
  const clock = $("#clock");
  const tick = () => {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat([], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timeZone }).format(new Date());
    } catch { clock.textContent = new Date().toTimeString().slice(0, 5); }
  };
  tick(); setInterval(tick, 15000);
  $$(".yr").forEach(e => (e.textContent = new Date().getFullYear()));

  // Toast + copy email
  const toast = document.createElement("div");
  toast.className = "toast";
  document.body.appendChild(toast);
  const show = msg => { toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1800); };
  $$("[data-email]").forEach(b => b.addEventListener("click", e => {
    e.preventDefault();
    if (navigator.clipboard) navigator.clipboard.writeText(SITE.email).then(() => show("Copied " + SITE.email), () => (location.href = "mailto:" + SITE.email));
    else location.href = "mailto:" + SITE.email;
  }));

  // Lightbox for any image with data-zoom
  const lb = document.createElement("dialog");
  lb.className = "lb";
  lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  lb.addEventListener("click", () => lb.close());
  $$("[data-zoom]").forEach(img => img.addEventListener("click", () => {
    $("img", lb).src = img.currentSrc || img.src;
    $("img", lb).alt = img.alt;
    lb.showModal();
  }));

  // Reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" }) : null;
  $$(".rv").forEach(el => (io ? io.observe(el) : el.classList.add("in")));
})();

// Sticky header: show the frosted bar once the header has stuck
(() => {
  const top = document.querySelector(".top");
  if (!top) return;
  let stickAt = 0, queued = false;
  const measure = () => { stickAt = parseFloat(getComputedStyle(top).top) || 0; };
  const set = () => { queued = false; top.classList.toggle("stuck", scrollY > 4 && top.getBoundingClientRect().top <= stickAt + 0.5); };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(set); } }, { passive: true });
  addEventListener("resize", () => { measure(); set(); });
  measure(); set();
})();

// Rotating role under the name
(() => {
  const rt = document.querySelector(".role .rt");
  if (!rt) return;
  const roles = ["Designer", "Developer", "AI Enthusiast", "Data Analyst"];
  let i = 0;
  const next = () => {
    rt.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % roles.length; rt.textContent = roles[i];
      rt.classList.remove("out"); rt.classList.add("pre"); void rt.offsetWidth; rt.classList.remove("pre");
    }, 450);
  };
  window.nextRole = next;
  // The home page drives it from the glowing-words timer so both change together
  if (!document.querySelector(".intro .g")) setInterval(() => { if (!document.hidden) next(); }, 2000);
})();

// YouTube: load the player only when someone presses play
document.querySelectorAll(".yt[data-yt]").forEach(b => b.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?rel=0&modestbranding=1&playsinline=1&autoplay=1`;
  f.title = b.dataset.title || "Video"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
  b.replaceWith(f);
}));
