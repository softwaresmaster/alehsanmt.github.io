// Mobile menu
(function () {
  var b = document.querySelector(".burger"), n = document.querySelector(".nav");
  if (b && n) {
    b.addEventListener("click", function () {
      b.setAttribute("aria-expanded", n.classList.toggle("open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && n.classList.contains("open")) { n.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.focus(); }
    });
    n.addEventListener("click", function (e) {
      if (e.target.closest("a")) { n.classList.remove("open"); b.setAttribute("aria-expanded", "false"); }
    });
  }
  // Phone numbers: the visitor's time zone decides which number leads (India or Gulf).
  // Anywhere else, the page's own default applies. No server or tracking is needed.
  var NUM = { in: ["918125823926", "+91 81258 23926"], gulf: ["966505187982", "+966 50 518 7982"] };
  var region = document.body.dataset.region || "in", tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  if (document.body.dataset.region) {
    if (/^Asia\/(Kolkata|Calcutta)$/.test(tz)) region = "in";
    else if (/^Asia\/(Riyadh|Dubai|Qatar|Kuwait|Bahrain|Muscat)$/.test(tz)) region = "gulf";
  }
  var num = NUM[region];
  document.querySelectorAll("a[data-wa]").forEach(function (a) {
    a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + num[0]);
  });
  document.querySelectorAll("a[data-phone]").forEach(function (a) {
    a.href = "tel:+" + num[0]; a.textContent = num[1];
  });
  document.querySelectorAll("a[data-tel]").forEach(function (a) { a.href = "tel:+" + num[0]; });
  document.querySelectorAll(".lines").forEach(function (ul) {
    var first = ul.querySelector("li[data-for]");
    ul.querySelectorAll('li[data-for="' + region + '"]').forEach(function (li) { if (first.dataset.for !== region) ul.insertBefore(li, first); });
  });
  // The site is static (GitHub Pages), so the form opens WhatsApp or email with the enquiry already written.
  document.querySelectorAll("form[data-enquiry]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [];
      f.querySelectorAll("input,select,textarea").forEach(function (i) {
        if (i.value.trim()) lines.push(i.dataset.label + ": " + i.value.trim());
      });
      var text = encodeURIComponent(lines.join("\n"));
      if (e.submitter && e.submitter.value === "email") {
        location.href = "mailto:contact@alehsanmt.com?subject=" + encodeURIComponent(f.dataset.subject) + "&body=" + text;
      } else {
        window.open("https://wa.me/" + num[0] + "?text=" + text, "_blank", "noopener");
      }
    });
  });
  // Supporting partner: reveal the text once, when the section scrolls into view.
  var p = document.querySelector(".partner");
  if (p && "IntersectionObserver" in window) {
    p.classList.add("wait");
    new IntersectionObserver(function (e, o) {
      if (e[0].isIntersecting) { p.classList.remove("wait"); o.disconnect(); }
    }, { threshold: 0.3 }).observe(p);
  }
})();
