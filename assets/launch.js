// e-Tasbeeh beads: count to 33 once when they come into view, then let the visitor tap to count.
document.querySelectorAll("[data-tasbeeh]").forEach(function (el) {
  var beads = el.querySelectorAll(".b"), out = el.querySelector(".count b"), total = beads.length, n = total, timer = 0;
  function show(v) {
    n = v;
    beads.forEach(function (b, i) { b.classList.toggle("on", i < v); b.classList.toggle("now", i === v - 1 && v < total); });
    out.textContent = v;
    el.classList.toggle("done", v === total);
  }
  function stop() { clearInterval(timer); timer = 0; }
  el.addEventListener("click", function () {
    if (timer) { stop(); show(0); }
    el.classList.add("live");
    show(n % total + 1);
  });
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.classList.add("live"); show(0);
  new IntersectionObserver(function (e, o) {
    if (!e[0].isIntersecting) return;
    o.disconnect();
    if (n || timer) return;
    timer = setInterval(function () { show(n + 1); if (n === total) stop(); }, 130);
  }, { threshold: 0.45 }).observe(el);
});
